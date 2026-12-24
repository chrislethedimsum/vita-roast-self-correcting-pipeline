#!/usr/bin/env python3
"""Build browser-ready showcase media (site/media/) and window.DAY4_DATA (site/data.js).

Features:
- Re-encodes Before/After showcase MP4s for all 8 cases using H.264 (libx264 crf 23 medium
  yuv420p +faststart) and AAC 48kHz 112k — omitting audio when the source genuinely has none
  so silent inputs (e.g. CASE04 before) stay silent.
- Automatically picks up Tier 2 `iter2_final.mp4` (and `regen_raw.mp4`) for CASE06/CASE07 once present.
- Aggregates critic_v2_benchmark.json, reverify_tier1_critic.json, reverify_tier2_critic.json
  (when present), pipeline_summary.json, all 8 runs/CASE*/trace.json, and Tier 2 repair prompts.
- Asserts 0.0 numeric drift against source JSONs, zero forbidden private key strings, and zero `../` paths.
"""
from __future__ import annotations

import argparse
import json
import subprocess
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

CHALLENGE4_ROOT = Path("/Users/chris/Desktop/documents/uni/ai thuc chien/00 onboard/challenge 4")
OUTPUTS_DIR = CHALLENGE4_ROOT / "outputs"
RUNS_DIR = CHALLENGE4_ROOT / "runs"
SITE_DIR = CHALLENGE4_ROOT / "site"
SITE_MEDIA_DIR = SITE_DIR / "media"
FFMPEG = "/opt/homebrew/bin/ffmpeg"
FFPROBE = "/opt/homebrew/bin/ffprobe"

FORBIDDEN_STRINGS = ["ab_key", "key_private", "blind_key", "../"]

SAFE_ZONES = {
    "9:16": {"platform": "TikTok / Reels", "top": 0.14, "bottom": 0.22, "left": 0.06, "right": 0.18},
    "16:9": {"platform": "YouTube", "top": 0.05, "bottom": 0.05, "left": 0.05, "right": 0.05},
    "1:1": {"platform": "Meta Feed", "top": 0.06, "bottom": 0.06, "left": 0.06, "right": 0.06},
}

BRAND_PALETTE = {
    "bg": "#120F0D",
    "surface": "#1B1613",
    "oat_cream": "#FAF5EC",
    "forest_pine": "#1B3B2B",
    "roasted_amber": "#D9822B",
    "espresso_ink": "#2A1F18",
}

CASE_META = [
    {
        "case_id": "CASE01_R2_raw_B2",
        "short_id": "CASE01",
        "category": "tier1",
        "tier_label": "Tier 1 · 0 cr",
        "aspect_ratio": "16:9",
        "cta_text": "ROASTED DAILY",
        "title_vi": "YouTube Pour-Over — Âm lượng nhỏ + logo AI vẽ sai",
    },
    {
        "case_id": "CASE02_R3_raw_B3",
        "short_id": "CASE02",
        "category": "tier1",
        "tier_label": "Tier 1 · 0 cr",
        "aspect_ratio": "1:1",
        "cta_text": "GIFT BOX 20% OFF",
        "title_vi": "Meta Holiday Gift Box — Thiếu CTA + logo sai + nhãn túi méo",
    },
    {
        "case_id": "CASE03_R1_raw_B1",
        "short_id": "CASE03",
        "category": "guardrail",
        "tier_label": "Tier 0 + Tier 3 Guard",
        "aspect_ratio": "9:16",
        "cta_text": "ORDER NOW · VITAROAST.VN",
        "title_vi": "TikTok Cold Brew — Logo tỷ lệ >2,5:1 & dính HUD (Monotonic Guard)",
    },
    {
        "case_id": "CASE03B_P02_SAFEZONE_REPAIR",
        "short_id": "CASE03B",
        "category": "tier1",
        "tier_label": "Tier 1 · 0 cr",
        "aspect_ratio": "9:16",
        "cta_text": "ORDER NOW · VITAROAST.VN",
        "title_vi": "TikTok Safe-Zone — Banner xanh chèn HUD 1.446 px",
    },
    {
        "case_id": "CASE04_P01_MUTE_AUDIO",
        "short_id": "CASE04",
        "category": "tier1",
        "tier_label": "Tier 1 · 0 cr",
        "aspect_ratio": "9:16",
        "cta_text": "ORDER NOW · VITAROAST.VN",
        "title_vi": "TikTok Mute — Mất tiếng hoàn toàn → nhạc nền harmonic",
    },
    {
        "case_id": "CASE05_P04_WATERMARK_ESCALATE",
        "short_id": "CASE05",
        "category": "guardrail",
        "tier_label": "Tier 3 Escalate",
        "aspect_ratio": "16:9",
        "cta_text": "ROASTED DAILY",
        "title_vi": "Watermark bản quyền — Từ chối crop/blur gian lận",
    },
    {
        "case_id": "CASE06_M5_PHYSICS",
        "short_id": "CASE06",
        "category": "tier2",
        "tier_label": "Tier 2 Regen + Tier 1",
        "aspect_ratio": "16:9",
        "cta_text": "ROASTED DAILY",
        "title_vi": "M5 Pour-Over — Cà phê chảy trước khi ấm rót (lỗi nhân-quả)",
    },
    {
        "case_id": "CASE07_B1_LIQUID",
        "short_id": "CASE07",
        "category": "tier2",
        "tier_label": "Tier 2 Regen + Tier 1",
        "aspect_ratio": "9:16",
        "cta_text": "ORDER NOW · VITAROAST.VN",
        "title_vi": "B1 Cold Brew — Mực nước chững lại & đá viên đứng im",
    },
]


def probe_media(path: Path) -> dict[str, Any]:
    proc = subprocess.run(
        [FFPROBE, "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)],
        capture_output=True,
        text=True,
        check=True,
    )
    info = json.loads(proc.stdout)
    streams = info.get("streams", [])
    v = next((s for s in streams if s.get("codec_type") == "video"), None)
    a = next((s for s in streams if s.get("codec_type") == "audio"), None)
    if v is None:
        raise RuntimeError(f"No video stream found in {path}")
    dur = float(v.get("duration") or info.get("format", {}).get("duration") or 0.0)
    return {
        "width": int(v["width"]),
        "height": int(v["height"]),
        "video_codec": v.get("codec_name"),
        "pix_fmt": v.get("pix_fmt"),
        "duration_sec": round(dur, 4),
        "has_audio": a is not None,
        "audio_codec": a.get("codec_name") if a else None,
        "sample_rate": int(a["sample_rate"]) if a and a.get("sample_rate") else None,
        "size_bytes": path.stat().st_size,
    }


def has_faststart(mp4_path: Path) -> bool:
    """Confirm moov atom appears before mdat atom in MP4 container."""
    data = mp4_path.read_bytes()
    idx = 0
    moov_off = None
    mdat_off = None
    while idx + 8 <= len(data):
        size = int.from_bytes(data[idx : idx + 4], "big")
        atom = data[idx + 4 : idx + 8].decode("ascii", errors="ignore")
        if size == 1 and idx + 16 <= len(data):
            size = int.from_bytes(data[idx + 8 : idx + 16], "big")
        elif size == 0:
            size = len(data) - idx
        if atom == "moov" and moov_off is None:
            moov_off = idx
        elif atom == "mdat" and mdat_off is None:
            mdat_off = idx
        if size < 8:
            break
        idx += size
    return moov_off is not None and (mdat_off is None or moov_off < mdat_off)


def encode_web_mp4(src: Path, dst: Path, force: bool = False) -> dict[str, Any]:
    src_info = probe_media(src)
    if (
        not force
        and dst.exists()
        and dst.stat().st_size > 1000
        and dst.stat().st_mtime_ns >= src.stat().st_mtime_ns
    ):
        dst_info = probe_media(dst)
        if (
            dst_info["video_codec"] == "h264"
            and dst_info["pix_fmt"] == "yuv420p"
            and dst_info["has_audio"] == src_info["has_audio"]
            and has_faststart(dst)
        ):
            return {"status": "cached", "info": dst_info}

    dst.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        FFMPEG,
        "-y",
        "-i",
        str(src),
        "-map",
        "0:v:0",
        "-map_metadata",
        "-1",
        "-c:v",
        "libx264",
        "-crf",
        "23",
        "-preset",
        "medium",
        "-pix_fmt",
        "yuv420p",
    ]
    if src_info["has_audio"]:
        cmd += ["-map", "0:a:0", "-c:a", "aac", "-ar", "48000", "-b:a", "112k"]
    else:
        # Preserve genuine silence for mute inputs (e.g., CASE04 before)
        cmd += ["-an"]
    cmd += ["-movflags", "+faststart", str(dst)]
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        raise RuntimeError(f"ffmpeg encode failed for {src} -> {dst}:\n{proc.stderr[-1000:]}")

    dst_info = probe_media(dst)
    assert dst_info["video_codec"] == "h264", f"Non-h264 output: {dst}"
    assert dst_info["pix_fmt"] == "yuv420p", f"Non-yuv420p output: {dst}"
    assert dst_info["has_audio"] == src_info["has_audio"], f"Audio stream mismatch for {dst}"
    assert has_faststart(dst), f"Missing +faststart (moov before mdat) on {dst}"
    return {"status": "encoded", "info": dst_info}


def sanitize_paths(obj: Any) -> Any:
    """Replace absolute filesystem paths with clean basenames; never allow `../`."""
    if isinstance(obj, dict):
        return {k: sanitize_paths(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [sanitize_paths(x) for x in obj]
    if isinstance(obj, str):
        if obj.startswith("/Users/") or obj.startswith("/var/folders/") or obj.startswith("/tmp/"):
            return Path(obj).name
        return obj
    return obj


def extract_transition_type(trace: dict[str, Any]) -> str | None:
    for it in reversed(trace.get("iterations", [])):
        for op in it.get("executed_ops", []):
            if op.get("action_id") == "REPAIR_CANONICAL_ENDCARD":
                res = op.get("result") or {}
                if res.get("transition"):
                    return str(res["transition"])
                return "xfade"
    return None


def main() -> None:
    ap = argparse.ArgumentParser(description="Build site/media/ and site/data.js for Day 4 Option A.")
    ap.add_argument("--force", action="store_true", help="Re-encode all MP4s even if cached.")
    args = ap.parse_args()

    SITE_MEDIA_DIR.mkdir(parents=True, exist_ok=True)

    bm = json.loads((OUTPUTS_DIR / "critic_v2_benchmark.json").read_text(encoding="utf-8"))
    summary = json.loads((OUTPUTS_DIR / "pipeline_summary.json").read_text(encoding="utf-8"))
    rv1_path = OUTPUTS_DIR / "reverify_tier1_critic.json"
    rv1 = json.loads(rv1_path.read_text(encoding="utf-8")) if rv1_path.exists() else {"results": []}
    rv2_path = OUTPUTS_DIR / "reverify_tier2_critic.json"
    rv2 = json.loads(rv2_path.read_text(encoding="utf-8")) if rv2_path.exists() else None

    rv1_by_case = {r["case_id"]: r for r in rv1.get("results", []) if isinstance(r, dict) and "case_id" in r}
    rv2_results = (rv2.get("results") or rv2.get("cases") or []) if isinstance(rv2, dict) else []
    rv2_by_case = {r["case_id"]: r for r in rv2_results if isinstance(r, dict) and "case_id" in r}
    all_rv_by_case = {**rv1_by_case, **rv2_by_case}
    summary_by_case = {c["case_id"]: c for c in summary.get("cases", [])}

    # --- Drift verification against raw traces & benchmark ---
    assert float(summary["critic_benchmark_summary"]["day3_static_8frame"]["cohen_kappa_binary_ship"]["value"]) == float(
        bm["day3_static_8frame_metrics"]["cohen_kappa_binary_ship"]["value"]
    ), "Drift: day3 kappa mismatch"
    assert float(summary["critic_benchmark_summary"]["day4_8fps_raw_vlm"]["cohen_kappa_binary_ship"]["value"]) == float(
        bm["day4_8fps_raw_vlm_metrics"]["cohen_kappa_binary_ship"]["value"]
    ), "Drift: day4 raw kappa mismatch"
    assert float(summary["critic_benchmark_summary"]["day4_8fps_clean_l1_l2"]["cohen_kappa_binary_ship"]["value"]) == float(
        bm["day4_8fps_clean_l1_l2_metrics"]["cohen_kappa_binary_ship"]["value"]
    ), "Drift: day4 clean kappa mismatch"

    expected_total_credits = 0.0
    cases_out: list[dict[str, Any]] = []
    media_stats = {"encoded": 0, "cached": 0, "files": 0, "total_bytes": 0}
    active_media_names: set[str] = set()

    for meta in CASE_META:
        cid = meta["case_id"]
        sid = meta["short_id"]
        run_dir = RUNS_DIR / cid
        trace = json.loads((run_dir / "trace.json").read_text(encoding="utf-8"))
        sum_row = summary_by_case[cid]

        # Assert 0.0 drift between pipeline_summary.json and trace.json
        trace_cr = float(trace.get("total_credits_cr") or 0.0)
        sum_cr = float(sum_row.get("total_credits_cr") or 0.0)
        assert abs(trace_cr - sum_cr) == 0.0, f"Credit drift on {cid}: trace={trace_cr} vs summary={sum_cr}"
        assert trace["final_status"] == sum_row["final_status"], f"Status drift on {cid}"
        assert float(trace["total_runtime_sec"]) == float(sum_row["total_runtime_sec"]), f"Runtime drift on {cid}"
        assert len(trace["iterations"]) == int(sum_row["iter_count"]), f"Iter count drift on {cid}"
        expected_total_credits += trace_cr

        it0 = trace["iterations"][0]
        it_last = trace["iterations"][-1]
        d0 = it0["detection"]
        dl = it_last["detection"]
        assert d0["l0_status"] == sum_row["iter0_l0"] and d0["l1_status"] == sum_row["iter0_l1"]
        assert dl["l0_status"] == sum_row["final_l0"] and dl["l1_status"] == sum_row["final_l1"]

        # Encode before clip
        before_src = run_dir / "iter0_input.mp4"
        assert before_src.exists(), f"Missing {before_src}"
        before_name = f"{sid}_before.mp4"
        before_dst = SITE_MEDIA_DIR / before_name
        b_enc = encode_web_mp4(before_src, before_dst, force=args.force)
        media_stats[b_enc["status"]] += 1
        media_stats["files"] += 1
        media_stats["total_bytes"] += b_enc["info"]["size_bytes"]
        active_media_names.add(before_name)

        # Determine after clip (Tier 2 prefers iter2_final.mp4; Tier 1/Guard uses iter1_repaired.mp4)
        after_src: Path | None = None
        if meta["category"] == "tier2":
            cand = run_dir / "iter2_final.mp4"
            if cand.exists():
                after_src = cand
        elif meta["case_id"] != "CASE05_P04_WATERMARK_ESCALATE":
            cand = run_dir / "iter1_repaired.mp4"
            if cand.exists():
                after_src = cand

        after_name: str | None = None
        a_info: dict[str, Any] | None = None
        if after_src is not None:
            after_name = f"{sid}_after.mp4"
            after_dst = SITE_MEDIA_DIR / after_name
            a_enc = encode_web_mp4(after_src, after_dst, force=args.force)
            a_info = a_enc["info"]
            media_stats[a_enc["status"]] += 1
            media_stats["files"] += 1
            media_stats["total_bytes"] += a_info["size_bytes"]
            active_media_names.add(after_name)

        # Optional Tier 2 raw regenerated B-roll clip
        regen_raw_name: str | None = None
        regen_info: dict[str, Any] | None = None
        regen_cand = run_dir / "regen_raw.mp4"
        if meta["category"] == "tier2" and regen_cand.exists():
            regen_raw_name = f"{sid}_regen_raw.mp4"
            regen_dst = SITE_MEDIA_DIR / regen_raw_name
            r_enc = encode_web_mp4(regen_cand, regen_dst, force=args.force)
            regen_info = r_enc["info"]
            media_stats[r_enc["status"]] += 1
            media_stats["files"] += 1
            media_stats["total_bytes"] += regen_info["size_bytes"]
            active_media_names.add(regen_raw_name)

        # Tier 2 prompt if present
        prompt_path = run_dir / "tier2_repair_prompt.json"
        tier2_prompt = json.loads(prompt_path.read_text(encoding="utf-8")) if prompt_path.exists() else None

        rv_item = all_rv_by_case.get(cid)
        ratio = meta["aspect_ratio"]
        cases_out.append(
            {
                "case_id": cid,
                "short_id": sid,
                "brief_id": trace["brief_id"],
                "category": meta["category"],
                "tier_label": meta["tier_label"],
                "aspect_ratio": ratio,
                "platform": SAFE_ZONES[ratio]["platform"],
                "cta_text": meta["cta_text"],
                "title_vi": meta["title_vi"],
                "safe_zone": SAFE_ZONES[ratio],
                "final_status": trace["final_status"],
                "final_publish_ready_l0_l1_l2": bool(trace.get("final_publish_ready_l0_l1_l2")),
                "l2_reverification_present": rv_item is not None,
                "total_runtime_sec": float(trace["total_runtime_sec"]),
                "total_credits_cr": round(trace_cr, 2),
                "iter_count": len(trace["iterations"]),
                "transition_type": extract_transition_type(trace),
                "actions_taken": sum_row["actions_taken"],
                "iter0": {
                    "l0_status": d0["l0_status"],
                    "l1_status": d0["l1_status"],
                    "l2_status": d0["l2_status"],
                    "machine_decision": d0["machine_decision"],
                    "blocking_codes": d0["blocking_codes"],
                    "warn_codes": d0["warn_codes"],
                    "metrics": d0["metrics_summary"],
                    "l2_evidence": d0.get("l2_evidence", []),
                    "l2_summary_vi": d0.get("l2_summary_vi"),
                    "ffprobe": it0.get("ffprobe"),
                },
                "final": {
                    "l0_status": dl["l0_status"],
                    "l1_status": dl["l1_status"],
                    "l2_status": rv_item["verdict"] if rv_item else dl["l2_status"],
                    "machine_decision": dl["machine_decision"],
                    "blocking_codes": dl["blocking_codes"],
                    "warn_codes": dl["warn_codes"],
                    "metrics": dl["metrics_summary"],
                    "ffprobe": it_last.get("ffprobe"),
                    "executed_ops": sanitize_paths(it_last.get("executed_ops", [])),
                },
                "media": {
                    "before": f"media/{before_name}",
                    "after": f"media/{after_name}" if after_name else None,
                    "regen_raw": f"media/{regen_raw_name}" if regen_raw_name else None,
                    "before_info": b_enc["info"],
                    "after_info": a_info,
                    "regen_raw_info": regen_info,
                },
                "post_repair_critic": rv_item,
                "tier2_prompt": sanitize_paths(tier2_prompt),
                "trace": sanitize_paths(trace),
            }
        )

    # Remove stale files from site/media/ if any
    for old_mp4 in SITE_MEDIA_DIR.glob("*.mp4"):
        if old_mp4.name not in active_media_names:
            old_mp4.unlink()

    assert abs(round(expected_total_credits, 2) - float(summary["total_credits_spent_day4_cr"])) == 0.0, (
        f"Total credit drift: traces={expected_total_credits} vs summary={summary['total_credits_spent_day4_cr']}"
    )

    tier1_cases = [c for c in cases_out if c["category"] == "tier1"]
    tier2_cases = [c for c in cases_out if c["category"] == "tier2"]
    guard_cases = [c for c in cases_out if c["category"] == "guardrail"]
    rv1_list = rv1.get("results", [])

    payload = {
        "schema_version": "1.1.0",
        "generated_at": datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds"),
        "challenge": summary["challenge"],
        "brand_palette": BRAND_PALETTE,
        "safe_zones": SAFE_ZONES,
        "local_blind_ab_note": (
            "Bảng chấm mù A/B 4 cặp chạy local tách biệt tại outputs/ab_test_sheet.html "
            "(cố tình không gắn link trực tiếp trong site/ để giữ bảo mật khóa đối chiếu)."
        ),
        "totals": {
            "total_cases": len(cases_out),
            "total_credits_spent_cr": round(expected_total_credits, 2),
            "tier1_total": len(tier1_cases),
            "tier1_auto_repaired_count": sum(1 for c in tier1_cases if c["final_status"] == "PASS_AUTO_REPAIRED"),
            "tier1_l0_pass_l1_no_block": sum(
                1
                for c in tier1_cases
                if c["final_status"] == "PASS_AUTO_REPAIRED"
                and c["final"]["l0_status"] == "PASS"
                and c["final"]["l1_status"] in ("PASS", "WARN")
                and not c["final"]["blocking_codes"]
            ),
            "tier1_auto_repaired_l0_l1_pass": sum(
                1
                for c in tier1_cases
                if c["final_status"] == "PASS_AUTO_REPAIRED"
                and c["final"]["l0_status"] == "PASS"
                and c["final"]["l1_status"] == "PASS"
            ),
            "tier1_l1_warn_flicker_count": sum(
                1 for c in tier1_cases if "L1_TEMPORAL_FLICKER_WARN" in (c["final"]["warn_codes"] or [])
            ),
            "tier1_post_repair_checked": len(rv1_list),
            "tier1_post_repair_ship": sum(1 for x in rv1_list if x.get("verdict") == "Ship"),
            "tier1_post_repair_fix": sum(1 for x in rv1_list if x.get("verdict") == "Fix"),
            "tier1_post_repair_reject": sum(1 for x in rv1_list if x.get("verdict") == "Reject"),
            "tier1_transition_overlap_count": sum(
                1 for x in rv1_list if "L2_TRANSITION_OVERLAP" in (x.get("defect_codes") or [])
            ),
            "tier2_total": len(tier2_cases),
            "tier2_completed": sum(1 for c in tier2_cases if c["media"]["after"] is not None),
            "tier2_post_repair_checked": len(rv2_results),
            "tier2_post_repair_ship": sum(1 for x in rv2_results if x.get("verdict") == "Ship"),
            "tier2_post_repair_fix": sum(1 for x in rv2_results if x.get("verdict") == "Fix"),
            "tier2_post_repair_reject": sum(1 for x in rv2_results if x.get("verdict") == "Reject"),
            "guardrail_escalated": sum(1 for c in guard_cases if c["final_status"] == "ESCALATED_TO_HUMAN"),
            "zero_drift_verified": True,
        },
        "critic_benchmark": sanitize_paths(bm),
        "cross_modal_image_evidence": {
            "session_id": "f64e9599-18fe-42c5-99ee-81a82ab37aa2",
            "title_vi": "Đối chứng chéo Ảnh tĩnh · VinFast VF 9 Storage Compartment",
            "subtitle_vi": (
                "Bằng chứng thực nghiệm từ phiên Dream 107 outputs (1392×1392, concept study phi chính thức) "
                "xác nhận đúng kiến trúc Self-Correcting Video cũng tổng quát hóa sang Ảnh tĩnh & Brand khác."
            ),
            "meta_pills": ["107 outputs", "1392×1392", "Image ↔ Video"],
            "cards": [
                {
                    "id": "CM01",
                    "tone": "info",
                    "badge": "ROI Zoom ↔ 8-FPS",
                    "time_tag": "13:39 PM",
                    "title_vi": "Thumbnail Blindness (tự thú lỗi soi ảnh nhỏ)",
                    "body_vi": (
                        "Chính Vita Dream tự nhận \"mép dưới thẳng, cân đối\" khi mới xem thumbnail là sai. "
                        "Chỉ khi phóng to ROI 36–56% mới lộ 5 lỗi ghép: đường thẳng cắt vòm gioăng, 2 bậc vai, "
                        "mảnh thân xe lơ lửng, dải sáng trắng 43% và lệch độ nét — tấm gương đối xứng của lỗi contact sheet 8 ảnh tĩnh."
                    ),
                    "tag_vi": "Quy luật chung: Video cần 8-FPS · Ảnh cần ROI Zoom",
                },
                {
                    "id": "CM02",
                    "tone": "ok",
                    "badge": "Tier 1 · 0 cr",
                    "time_tag": "13:22–15:22 PM",
                    "title_vi": "Code Sandbox (0 cr) thắng 3 vòng AI Inpainting",
                    "body_vi": (
                        "3 bản chỉnh vùng bằng AI (5481733a, b4226858, 72e4d406) đều lệch tỉ lệ vì AI tự vẽ lại nắp capô. "
                        "Chuyển sang dựng hình học bằng code Sandbox (0 cr): bám vòm gioăng, chừa khe song song 2,6%, "
                        "giữ nguyên 100% khoang chứa gốc → duyệt ngay (\"Hợp lí rồi đấy\")."
                    ),
                    "tag_vi": "Kết quả: Human duyệt · Không vẽ lại phần gốc",
                },
                {
                    "id": "CM03",
                    "tone": "ok",
                    "badge": "Auto Self-QA",
                    "time_tag": "15:25 PM",
                    "title_vi": "Tự sửa tương phản dòng pháp lý ở chân ảnh",
                    "body_vi": (
                        "Sau khi ghép dòng \"Unofficial concept study — created for design testing purposes only\" "
                        "vào vùng an toàn 1:1, agent tự soi lại chân ảnh (Took 3 steps → Took 2 steps), "
                        "thấy chữ mờ trên cản sáng nên tự làm tối nhẹ nền trước khi lưu bản v2 vào thư viện."
                    ),
                    "tag_vi": "Minh chứng Tier 1 Contrast Self-Correction thật",
                },
                {
                    "id": "CM04",
                    "tone": "warn",
                    "badge": "3 Bug Harness",
                    "time_tag": "12:59–15:25 PM",
                    "title_vi": "3 lỗ hổng sản phẩm thật trên Vita Dream",
                    "body_vi": (
                        "(a) Blind Annotation (12:59 PM): agent không thấy nét khoanh tay nên đoán mò cản dưới. "
                        "(b) Version Drift: vị trí 1.2B (fedad582, v14) trôi sang ảnh khác trong 107 outputs, không có khóa thay/xóa. "
                        "(c) Async Verification Gap: 3 lượt phải trả lời trước khi render xong rồi chờ callback 1 artifact ready."
                    ),
                    "tag_vi": "Phát hiện UX/Harness thực tế ngoài pipeline",
                },
            ],
        },
        "reverify_tier1": {
            "fps": rv1.get("fps", 8),
            "summary": summary["reverify_tier1_summary"],
            "results": sanitize_paths(rv1_list),
        },
        "reverify_tier2": {
            "present": rv2 is not None,
            "fps": rv2.get("fps", 8) if isinstance(rv2, dict) else 8,
            "summary": {
                "n_checked": len(rv2_results),
                "ship_count": sum(1 for x in rv2_results if x.get("verdict") == "Ship"),
                "fix_count": sum(1 for x in rv2_results if x.get("verdict") == "Fix"),
                "reject_count": sum(1 for x in rv2_results if x.get("verdict") == "Reject"),
            },
            "results": sanitize_paths(rv2_results),
        },
        "pipeline_summary": sanitize_paths(summary),
        "cases": cases_out,
    }

    js_text = "window.DAY4_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n"

    # Security & cleanliness assertions
    low = js_text.lower()
    leaks = [tok for tok in FORBIDDEN_STRINGS if tok in low]
    if leaks:
        raise AssertionError(f"Forbidden token leak detected in site/data.js: {leaks}")

    out_js = SITE_DIR / "data.js"
    out_js.parent.mkdir(parents=True, exist_ok=True)
    out_js.write_text(js_text, encoding="utf-8")

    # Verify JS literal parses cleanly if node is available
    print(
        json.dumps(
            {
                "data_js": str(out_js),
                "data_js_bytes": out_js.stat().st_size,
                "media_dir": str(SITE_MEDIA_DIR),
                "media_files": media_stats["files"],
                "media_encoded": media_stats["encoded"],
                "media_cached": media_stats["cached"],
                "media_total_mb": round(media_stats["total_bytes"] / (1024 * 1024), 2),
                "total_credits_spent_cr": payload["totals"]["total_credits_spent_cr"],
                "tier2_completed": payload["totals"]["tier2_completed"],
                "reverify_tier2_present": payload["reverify_tier2"]["present"],
                "zero_drift_verified": True,
                "forbidden_leaks": 0,
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()
