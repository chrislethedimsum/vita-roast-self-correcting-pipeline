#!/usr/bin/env python3
"""Build blind A/B test sheet (outputs/ab_test_sheet.html) & pipeline_summary.json (0.0 drift).

Strictly blinds Clip A vs Clip B for the 4 Tier 1 repaired pairs:
- Randomized left/right assignment (seed=20261224)
- Metadata-stripped copies in outputs/ab_media/PAIR-XX-{A|B}.mp4
- Zero forbidden tokens leaked into ab_test_sheet.html
- Private key stored in outputs/ab_key_private.json (chmod 0600)
"""
from __future__ import annotations

import hashlib
import json
import os
import random
import re
import subprocess
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

CHALLENGE4_ROOT = Path("/Users/chris/Desktop/documents/uni/ai thuc chien/00 onboard/challenge 4")
OUTPUTS_DIR = CHALLENGE4_ROOT / "outputs"
AB_MEDIA_DIR = OUTPUTS_DIR / "ab_media"
FFMPEG = "/opt/homebrew/bin/ffmpeg"
SEED = 20261224

ALL_CASES = [
    "CASE01_R2_raw_B2",
    "CASE02_R3_raw_B3",
    "CASE03_R1_raw_B1",
    "CASE03B_P02_SAFEZONE_REPAIR",
    "CASE04_P01_MUTE_AUDIO",
    "CASE05_P04_WATERMARK_ESCALATE",
    "CASE06_M5_PHYSICS",
    "CASE07_B1_LIQUID",
]

AB_PAIRS = [
    ("CASE01_R2_raw_B2", "16:9", "YouTube Pour-Over · ROASTED DAILY"),
    ("CASE02_R3_raw_B3", "1:1", "Meta Holiday Gift Box · GIFT BOX 20% OFF"),
    ("CASE03B_P02_SAFEZONE_REPAIR", "9:16", "TikTok Cold Brew · ORDER NOW · VITAROAST.VN"),
    ("CASE04_P01_MUTE_AUDIO", "9:16", "TikTok Cold Brew · ORDER NOW · VITAROAST.VN"),
]

SAFE_ZONES = {
    "9:16": {"platform": "TikTok / Reels", "top": 0.14, "bottom": 0.22, "left": 0.06, "right": 0.18},
    "16:9": {"platform": "YouTube", "top": 0.05, "bottom": 0.05, "left": 0.05, "right": 0.05},
    "1:1": {"platform": "Meta Feed", "top": 0.06, "bottom": 0.06, "left": 0.06, "right": 0.06},
}

FORBIDDEN_TOKENS = [
    "iter0",
    "iter1",
    "repaired",
    "original",
    "r2_raw",
    "r3_raw",
    "r1_raw",
    "p01_mute",
    "p02_safezone",
    "case01",
    "case02",
    "case03",
    "case04",
    "ab_key",
    "key_private",
    "auto_repaired",
    "before",
    "after",
]


def sha256_file(p: Path) -> str:
    h = hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def strip_copy(src: Path, dst: Path) -> None:
    dst.parent.mkdir(parents=True, exist_ok=True)
    proc = subprocess.run(
        [
            FFMPEG,
            "-y",
            "-i",
            str(src),
            "-map_metadata",
            "-1",
            "-fflags",
            "+bitexact",
            "-c",
            "copy",
            "-movflags",
            "+faststart",
            str(dst),
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"ffmpeg copy failed for {src}: {proc.stderr[-600:]}")


def build_pipeline_summary() -> dict[str, Any]:
    bm = json.loads((OUTPUTS_DIR / "critic_v2_benchmark.json").read_text(encoding="utf-8"))
    rv_path = OUTPUTS_DIR / "reverify_tier1_critic.json"
    rv = json.loads(rv_path.read_text(encoding="utf-8")) if rv_path.exists() else {"results": []}
    rv2_path = OUTPUTS_DIR / "reverify_tier2_critic.json"
    rv2 = json.loads(rv2_path.read_text(encoding="utf-8")) if rv2_path.exists() else None
    rv2_results = (rv2.get("results") or rv2.get("cases") or []) if isinstance(rv2, dict) else []
    rv_by_case = {r["case_id"]: r for r in rv.get("results", [])}
    rv2_by_case = {r["case_id"]: r for r in rv2_results if isinstance(r, dict) and "case_id" in r}
    all_rv_by_case = {**rv_by_case, **rv2_by_case}

    cases_summary = []
    total_cr = 0.0
    for cid in ALL_CASES:
        tp = CHALLENGE4_ROOT / "runs" / cid / "trace.json"
        tr = json.loads(tp.read_text(encoding="utf-8"))
        total_cr += float(tr.get("total_credits_cr") or 0.0)
        it0 = tr["iterations"][0]
        it_last = tr["iterations"][-1]
        d0 = it0["detection"]
        dl = it_last["detection"]
        rv_item = all_rv_by_case.get(cid)
        cases_summary.append(
            {
                "case_id": cid,
                "brief_id": tr["brief_id"],
                "final_status": tr["final_status"],
                "total_runtime_sec": tr["total_runtime_sec"],
                "total_credits_cr": tr["total_credits_cr"],
                "iter_count": len(tr["iterations"]),
                "iter0_l0": d0["l0_status"],
                "iter0_l1": d0["l1_status"],
                "iter0_l2": d0["l2_status"],
                "iter0_blocking_codes": d0["blocking_codes"],
                "iter0_warn_codes": d0["warn_codes"],
                "iter0_metrics": d0["metrics_summary"],
                "actions_taken": [op["action_id"] for op in it_last.get("executed_ops", [])]
                or [a["action_id"] for a in it0.get("planned_actions", [])],
                "final_l0": dl["l0_status"],
                "final_l1": dl["l1_status"],
                "final_blocking_codes": dl["blocking_codes"],
                "final_metrics": dl["metrics_summary"],
                "final_clip_path": tr["final_clip_path"],
                "post_repair_8fps_critic": rv_item,
            }
        )

    summary = {
        "schema_version": "1.1.0",
        "generated_at": datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds"),
        "challenge": "Day 4 — Option A: Self-Correcting Branded Video Pipeline (Vita Roast)",
        "total_credits_spent_day4_cr": round(total_cr, 2),
        "critic_benchmark_summary": {
            "n_real_clips": bm["n_real_clips"],
            "human_rater_id": bm["human_rater_id"],
            "day3_static_8frame": bm["day3_static_8frame_metrics"],
            "day4_8fps_raw_vlm": bm["day4_8fps_raw_vlm_metrics"],
            "day4_8fps_clean_l1_l2": bm["day4_8fps_clean_l1_l2_metrics"],
            "day3_8_false_positives_audit": {
                "caught_total": bm["day3_8_false_positives_audit"]["caught_total"],
                "of_total": bm["day3_8_false_positives_audit"]["of_total"],
                "caught_temporal_physics_7": bm["day3_8_false_positives_audit"]["caught_temporal_physics_7"],
                "of_temporal_physics_7": bm["day3_8_false_positives_audit"]["of_temporal_physics_7"],
            },
            "cpprv_by_version": bm["cpprv_by_version"],
        },
        "reverify_tier1_summary": {
            "n_checked": len(rv.get("results", [])),
            "ship_count": sum(1 for x in rv.get("results", []) if x["verdict"] == "Ship"),
            "fix_count": sum(1 for x in rv.get("results", []) if x["verdict"] == "Fix"),
            "reject_count": sum(1 for x in rv.get("results", []) if x["verdict"] == "Reject"),
        },
        "reverify_tier2_summary": {
            "present": rv2 is not None,
            "n_checked": len(rv2_results),
            "ship_count": sum(1 for x in rv2_results if x.get("verdict") == "Ship"),
            "fix_count": sum(1 for x in rv2_results if x.get("verdict") == "Fix"),
            "reject_count": sum(1 for x in rv2_results if x.get("verdict") == "Reject"),
        },
        "cases": cases_summary,
    }
    outp = OUTPUTS_DIR / "pipeline_summary.json"
    outp.write_text(json.dumps(summary, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Saved summary: {outp} ({len(cases_summary)} cases, {total_cr} cr)")
    return summary


def build_ab_sheet() -> None:
    if AB_MEDIA_DIR.exists():
        for old in AB_MEDIA_DIR.glob("PAIR-*.mp4"):
            old.unlink()
    AB_MEDIA_DIR.mkdir(parents=True, exist_ok=True)

    rng = random.Random(SEED)
    order = list(AB_PAIRS)
    rng.shuffle(order)

    public_pairs = []
    private_key_rows = []
    for idx, (case_id, ratio, label_vi) in enumerate(order, start=1):
        pid = f"PAIR-{idx:02d}"
        run_dir = CHALLENGE4_ROOT / "runs" / case_id
        src_orig = run_dir / "iter0_input.mp4"
        src_rep = run_dir / "iter1_repaired.mp4"
        assert src_orig.exists() and src_rep.exists(), f"Missing MP4 for {case_id}"

        flip = rng.choice([True, False])
        if flip:
            a_role, a_src = "rep", src_rep
            b_role, b_src = "orig", src_orig
        else:
            a_role, a_src = "orig", src_orig
            b_role, b_src = "rep", src_rep

        dst_a = AB_MEDIA_DIR / f"{pid}-A.mp4"
        dst_b = AB_MEDIA_DIR / f"{pid}-B.mp4"
        strip_copy(a_src, dst_a)
        strip_copy(b_src, dst_b)

        public_pairs.append(
            {
                "pair_id": pid,
                "aspect_ratio": ratio,
                "context_vi": label_vi,
                "safe_zone": SAFE_ZONES[ratio],
                "src_a": f"ab_media/{pid}-A.mp4",
                "src_b": f"ab_media/{pid}-B.mp4",
            }
        )
        private_key_rows.append(
            {
                "pair_id": pid,
                "case_id": case_id,
                "A_is": "auto_repaired" if a_role == "rep" else "baseline_input",
                "B_is": "auto_repaired" if b_role == "rep" else "baseline_input",
                "sha256_a": sha256_file(dst_a),
                "sha256_b": sha256_file(dst_b),
            }
        )

    pair_set_sha = hashlib.sha256(
        json.dumps([p["pair_id"] for p in public_pairs]).encode("utf-8")
    ).hexdigest()

    key_path = OUTPUTS_DIR / "ab_key_private.json"
    key_path.write_text(
        json.dumps(
            {
                "schema_version": "1.0.0",
                "seed": SEED,
                "pair_set_sha256": pair_set_sha,
                "warning": "PRIVATE — mở sau khi user hoàn tất chấm mù A/B.",
                "pairs": private_key_rows,
            },
            indent=2,
            ensure_ascii=False,
        ),
        encoding="utf-8",
    )
    os.chmod(key_path, 0o600)

    data_json = json.dumps({"pair_set_sha256": pair_set_sha, "pairs": public_pairs}, ensure_ascii=False)
    html = f"""<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>Chấm mù A/B — Vita Roast Video (Day 4)</title>
<style>
  :root {{
    color-scheme: dark;
    --bg: #120F0D;
    --surface: #1B1613;
    --surface-2: #241D18;
    --border: #332922;
    --cream: #FAF5EC;
    --muted: #B8ABA0;
    --pine: #1B3B2B;
    --pine-light: #2E6A4C;
    --amber: #D9822B;
    --danger: #D9534F;
  }}
  * {{ box-sizing: border-box; }}
  body {{
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: var(--bg);
    color: var(--cream);
    line-height: 1.5;
  }}
  header {{
    position: sticky;
    top: 0;
    z-index: 20;
    background: rgba(18,15,13,0.92);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--border);
    padding: 12px 20px;
  }}
  .wrap {{ max-width: 1120px; margin: 0 auto; }}
  .head-row {{ display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; }}
  h1 {{ margin: 0; font-size: 18px; letter-spacing: -0.01em; }}
  .sub {{ margin: 2px 0 0; font-size: 13px; color: var(--muted); }}
  .controls {{ display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }}
  input[type=text], textarea {{
    background: var(--surface-2);
    border: 1px solid var(--border);
    color: var(--cream);
    border-radius: 8px;
    padding: 7px 10px;
    font-size: 13px;
  }}
  button {{
    background: var(--surface-2);
    color: var(--cream);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 7px 12px;
    font-size: 13px;
    cursor: pointer;
    font-weight: 600;
  }}
  button:hover:not(:disabled) {{ border-color: var(--amber); }}
  button.primary {{ background: var(--pine-light); border-color: var(--pine-light); }}
  button:disabled {{ opacity: 0.45; cursor: not-allowed; }}
  main {{ padding: 20px; }}
  .guide {{
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 14px 16px;
    margin-bottom: 20px;
    font-size: 13px;
    color: var(--muted);
  }}
  .guide strong {{ color: var(--cream); }}
  .pair {{
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 18px;
    margin-bottom: 22px;
  }}
  .pair-head {{ display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; margin-bottom: 12px; }}
  .badge {{
    display: inline-block;
    font-size: 12px;
    padding: 2px 9px;
    border-radius: 99px;
    background: var(--surface-2);
    border: 1px solid var(--border);
    color: var(--amber);
    font-weight: 600;
  }}
  .videos {{ display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }}
  @media (max-width: 760px) {{ .videos {{ grid-template-columns: 1fr; }} }}
  .vcard {{ background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 10px; }}
  .vlabel {{ font-size: 13px; font-weight: 700; margin-bottom: 6px; display: flex; justify-content: space-between; }}
  .vstage {{ position: relative; width: 100%; background: #000; border-radius: 8px; overflow: hidden; display: flex; align-items: center; justify-content: center; }}
  .vstage video {{ width: 100%; max-height: 420px; display: block; }}
  .hud {{
    display: none;
    position: absolute;
    inset: 0;
    pointer-events: none;
  }}
  .hud.on {{ display: block; }}
  .hud-zone {{ position: absolute; background: rgba(217, 83, 79, 0.28); border: 1px dashed rgba(255,140,130,0.85); }}
  .hud-top {{ top: 0; left: 0; right: 0; }}
  .hud-bot {{ bottom: 0; left: 0; right: 0; }}
  .hud-left {{ top: 0; bottom: 0; left: 0; }}
  .hud-right {{ top: 0; bottom: 0; right: 0; }}
  .pair-bar {{ display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; align-items: center; }}
  .choices {{ display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }}
  .choice-btn.active {{ background: var(--amber); color: #14100E; border-color: var(--amber); }}
  .tags {{ display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; font-size: 12px; color: var(--muted); }}
  .tags label {{ display: flex; gap: 4px; align-items: center; cursor: pointer; }}
  textarea {{ width: 100%; margin-top: 10px; min-height: 48px; resize: vertical; }}
  .status {{ font-size: 12px; color: var(--muted); }}
  .status.ok {{ color: #67C587; }}
</style>
</head>
<body>
<header>
  <div class="wrap head-row">
    <div>
      <h1>Chấm mù A/B — Vita Roast (4 cặp)</h1>
      <p class="sub">Thứ tự A/B đã xáo ngẫu nhiên · Bật loa khi xem · <span id="prog">0/4</span> cặp đã chọn</p>
    </div>
    <div class="controls">
      <input id="rater" type="text" placeholder="Tên người chấm (vd: phuc)" value="phuc" style="width:170px">
      <button id="hudToggle">Safe-Zone HUD: Tắt</button>
      <button id="dlBtn" class="primary" disabled>Tải JSON kết quả</button>
      <button id="cpBtn" disabled>Copy JSON</button>
    </div>
  </div>
</header>
<main class="wrap">
  <div class="guide">
    <strong>Hướng dẫn nhanh (~3 phút):</strong> Bấm <strong>Phát cả 2</strong> ở từng cặp, nhớ <strong>bật âm thanh</strong>, và bấm bật/tắt <strong>Safe-Zone HUD</strong> để xem chữ/logo có lọt vào vùng nút của TikTok / YouTube / Meta không. Chọn bản bạn sẵn sàng đăng hơn (hoặc Hòa), tích lý do và ghi chú nếu thấy đoạn chuyển cảnh gượng hoặc chi tiết cũ còn sót.
  </div>
  <div id="root"></div>
</main>
<script>
const SHEET = {data_json};
const REASONS = [
  ["audio", "Âm thanh / LUFS"],
  ["logo", "Logo chính thức"],
  ["copy", "Đủ & rõ chữ CTA"],
  ["safezone", "Safe-Zone HUD"],
  ["transition", "Chuyển cảnh mượt"],
  ["physics", "Vật lý / Tự nhiên"],
];
const state = {{ hud: false, votes: {{}} }};

function buildHud(sz) {{
  const top = (sz.top * 100).toFixed(1) + "%";
  const bot = (sz.bottom * 100).toFixed(1) + "%";
  const left = (sz.left * 100).toFixed(1) + "%";
  const right = (sz.right * 100).toFixed(1) + "%";
  return `<div class="hud">
    <div class="hud-zone hud-top" style="height:${{top}}"></div>
    <div class="hud-zone hud-bot" style="height:${{bot}}"></div>
    <div class="hud-zone hud-left" style="width:${{left}}"></div>
    <div class="hud-zone hud-right" style="width:${{right}}"></div>
  </div>`;
}}

function render() {{
  const root = document.getElementById("root");
  root.innerHTML = SHEET.pairs.map((p) => {{
    state.votes[p.pair_id] = {{ winner: "", tags: [], note: "" }};
    return `<section class="pair" data-pid="${{p.pair_id}}">
      <div class="pair-head">
        <div><strong>${{p.pair_id}}</strong> · <span class="badge">${{p.aspect_ratio}} · ${{p.safe_zone.platform}}</span> <span style="color:var(--muted);font-size:13px">${{p.context_vi}}</span></div>
        <span class="status" id="st-${{p.pair_id}}">Chưa chấm</span>
      </div>
      <div class="videos">
        <div class="vcard">
          <div class="vlabel"><span>Clip A</span><span style="color:var(--muted);font-weight:400">${{p.aspect_ratio}}</span></div>
          <div class="vstage">
            <video id="${{p.pair_id}}-A" src="${{p.src_a}}" controls playsinline preload="metadata"></video>
            ${{buildHud(p.safe_zone)}}
          </div>
        </div>
        <div class="vcard">
          <div class="vlabel"><span>Clip B</span><span style="color:var(--muted);font-weight:400">${{p.aspect_ratio}}</span></div>
          <div class="vstage">
            <video id="${{p.pair_id}}-B" src="${{p.src_b}}" controls playsinline preload="metadata"></video>
            ${{buildHud(p.safe_zone)}}
          </div>
        </div>
      </div>
      <div class="pair-bar">
        <button onclick="syncPlay('${{p.pair_id}}')">▶ Phát cả 2</button>
        <button onclick="syncPause('${{p.pair_id}}')">⏸ Dừng</button>
        <button onclick="syncReset('${{p.pair_id}}')">↺ Về 0s</button>
      </div>
      <div class="choices">
        <button class="choice-btn" data-pid="${{p.pair_id}}" data-val="A" onclick="pick('${{p.pair_id}}','A')">Clip A tốt hơn</button>
        <button class="choice-btn" data-pid="${{p.pair_id}}" data-val="B" onclick="pick('${{p.pair_id}}','B')">Clip B tốt hơn</button>
        <button class="choice-btn" data-pid="${{p.pair_id}}" data-val="TIE" onclick="pick('${{p.pair_id}}','TIE')">Hòa / Không chắc</button>
      </div>
      <div class="tags">
        ${{REASONS.map(([k, lbl]) => `<label><input type="checkbox" onchange="toggleTag('${{p.pair_id}}','${{k}}',this.checked)"> ${{lbl}}</label>`).join("")}}
      </div>
      <textarea placeholder="Ghi chú ngắn (vd: A nghe hay hơn nhưng đoạn đầu vẫn còn logo cũ...)" oninput="setNote('${{p.pair_id}}',this.value)"></textarea>
    </section>`;
  }}).join("");
}}

function syncPlay(pid) {{
  const a = document.getElementById(pid + "-A");
  const b = document.getElementById(pid + "-B");
  a.currentTime = 0; b.currentTime = 0;
  a.play(); b.play();
}}
function syncPause(pid) {{
  document.getElementById(pid + "-A").pause();
  document.getElementById(pid + "-B").pause();
}}
function syncReset(pid) {{
  const a = document.getElementById(pid + "-A");
  const b = document.getElementById(pid + "-B");
  a.pause(); b.pause(); a.currentTime = 0; b.currentTime = 0;
}}
function pick(pid, val) {{
  state.votes[pid].winner = val;
  document.querySelectorAll(`.choice-btn[data-pid="${{pid}}"]`).forEach(btn => {{
    btn.classList.toggle("active", btn.dataset.val === val);
  }});
  const st = document.getElementById("st-" + pid);
  st.textContent = "Đã chọn: " + (val === "TIE" ? "Hòa" : "Clip " + val);
  st.classList.add("ok");
  updateProgress();
}}
function toggleTag(pid, tag, on) {{
  const arr = state.votes[pid].tags;
  const i = arr.indexOf(tag);
  if (on && i === -1) arr.push(tag);
  if (!on && i !== -1) arr.splice(i, 1);
}}
function setNote(pid, txt) {{ state.votes[pid].note = txt; }}

function updateProgress() {{
  const total = SHEET.pairs.length;
  const done = Object.values(state.votes).filter(v => v.winner).length;
  document.getElementById("prog").textContent = `${{done}}/${{total}}`;
  const ready = done === total;
  document.getElementById("dlBtn").disabled = !ready;
  document.getElementById("cpBtn").disabled = !ready;
}}

function payload() {{
  return {{
    schema_version: "1.0.0",
    created_at: new Date().toISOString(),
    pair_set_sha256: SHEET.pair_set_sha256,
    rater_id: (document.getElementById("rater").value || "anonymous").trim(),
    is_human_ground_truth: true,
    votes: SHEET.pairs.map(p => ({{
      pair_id: p.pair_id,
      winner: state.votes[p.pair_id].winner,
      reason_tags: state.votes[p.pair_id].tags,
      note: state.votes[p.pair_id].note.trim(),
    }})),
  }};
}}

document.getElementById("hudToggle").onclick = () => {{
  state.hud = !state.hud;
  document.querySelectorAll(".hud").forEach(el => el.classList.toggle("on", state.hud));
  document.getElementById("hudToggle").textContent = "Safe-Zone HUD: " + (state.hud ? "Bật" : "Tắt");
}};
document.getElementById("dlBtn").onclick = () => {{
  const blob = new Blob([JSON.stringify(payload(), null, 2)], {{ type: "application/json" }});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "human_ab_labels.json";
  a.click();
}};
document.getElementById("cpBtn").onclick = async () => {{
  await navigator.clipboard.writeText(JSON.stringify(payload(), null, 2));
  const btn = document.getElementById("cpBtn");
  const old = btn.textContent;
  btn.textContent = "Đã copy!";
  setTimeout(() => btn.textContent = old, 1500);
}};
render();
</script>
</body>
</html>
"""
    html_path = OUTPUTS_DIR / "ab_test_sheet.html"
    html_path.write_text(html, encoding="utf-8")

    # Zero-leak assertion
    low = html.lower()
    leaks = [tok for tok in FORBIDDEN_TOKENS if tok in low]
    if leaks:
        raise AssertionError(f"Leak detected in ab_test_sheet.html: {leaks}")

    print(f"Saved blind A/B sheet: {html_path} ({len(public_pairs)} pairs, 0 leaks)")
    print(f"Saved private key (0600): {key_path}")


def main() -> None:
    build_pipeline_summary()
    build_ab_sheet()


if __name__ == "__main__":
    main()
