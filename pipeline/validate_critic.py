#!/usr/bin/env python3
"""Validate Day 4 Blind 8-FPS Video-Native L2 Critic against Day 3 real human labels.

Combines:
- Day 3 deterministic L0/L1 hard gates (eval_l0_l1_all.json)
- Day 4 blind 8-FPS Video-Native L2 verdicts (outputs/critic_v2_raw_vid_*.json)
And compares against phuc's real blind human labels (challenge 3/eval_harness/outputs/human_labels.json)
side-by-side with Day 3's static 8-frame L2 baseline (validation_report.json).
"""
from __future__ import annotations

import argparse
import json
import math
import random
from pathlib import Path
from typing import Any

CHALLENGE3_ROOT = Path("/Users/chris/Desktop/documents/uni/ai thuc chien/00 onboard/challenge 3")
CHALLENGE4_ROOT = Path("/Users/chris/Desktop/documents/uni/ai thuc chien/00 onboard/challenge 4")


def wilson_ci(k: int, n: int, z: float = 1.959963984540054) -> list[float | None]:
    if n <= 0:
        return [None, None]
    p = k / n
    denom = 1.0 + (z * z) / n
    center = (p + (z * z) / (2.0 * n)) / denom
    half = (z * math.sqrt((p * (1.0 - p) + (z * z) / (4.0 * n)) / n)) / denom
    return [round(max(0.0, center - half), 4), round(min(1.0, center + half), 4)]


def rate_obj(k: int, n: int) -> dict[str, Any]:
    return {
        "k": k,
        "n": n,
        "rate": round(k / n, 4) if n > 0 else None,
        "ci95": wilson_ci(k, n),
    }


def cohen_kappa(y_true: list[str], y_pred: list[str], classes: list[str], weighted: bool = False) -> float | None:
    n = len(y_true)
    if n == 0:
        return None
    k = len(classes)
    idx = {c: i for i, c in enumerate(classes)}
    mat = [[0] * k for _ in range(k)]
    for t, p in zip(y_true, y_pred):
        mat[idx[t]][idx[p]] += 1
    row_sums = [sum(mat[i]) for i in range(k)]
    col_sums = [sum(mat[i][j] for i in range(k)) for j in range(k)]

    if weighted and k > 2:
        w = [[abs(i - j) / (k - 1) for j in range(k)] for i in range(k)]
        obs = sum(w[i][j] * mat[i][j] for i in range(k) for j in range(k)) / n
        exp = sum(w[i][j] * (row_sums[i] * col_sums[j]) / (n * n) for i in range(k) for j in range(k))
        if exp == 0.0:
            return None if obs == 0.0 else 0.0
        return 1.0 - obs / exp
    else:
        po = sum(mat[i][i] for i in range(k)) / n
        pe = sum((row_sums[i] * col_sums[i]) / (n * n) for i in range(k))
        if pe == 1.0:
            return None if po == 1.0 else 0.0
        return (po - pe) / (1.0 - pe)


def bootstrap_kappa(
    y_true: list[str],
    y_pred: list[str],
    classes: list[str],
    weighted: bool = False,
    n_boot: int = 2000,
    seed: int = 20261224,
) -> dict[str, Any]:
    val = cohen_kappa(y_true, y_pred, classes, weighted=weighted)
    n = len(y_true)
    rng = random.Random(seed)
    boots = []
    dropped = 0
    for _ in range(n_boot):
        idxs = [rng.randrange(n) for _ in range(n)]
        bt = [y_true[i] for i in idxs]
        bp = [y_pred[i] for i in idxs]
        kv = cohen_kappa(bt, bp, classes, weighted=weighted)
        if kv is None:
            dropped += 1
        else:
            boots.append(kv)
    boots.sort()
    ci = None
    if len(boots) >= 20:
        lo = boots[int(0.025 * (len(boots) - 1))]
        hi = boots[int(0.975 * (len(boots) - 1))]
        ci = [round(lo, 4), round(hi, 4)]
    return {
        "value": round(val, 4) if val is not None else None,
        "ci95_bootstrap": ci,
        "valid_bootstraps": len(boots),
        "boots_dropped": dropped,
    }


def compute_metrics(rows: list[dict[str, Any]], pred_key: str) -> dict[str, Any]:
    ht = [r["human_verdict"] for r in rows]
    mp = [r[pred_key] for r in rows]
    hb = ["Ship" if x == "Ship" else "NotShip" for x in ht]
    mb = ["Ship" if x == "Ship" else "NotShip" for x in mp]

    tp = sum(1 for t, p in zip(hb, mb) if t == "Ship" and p == "Ship")
    fp = sum(1 for t, p in zip(hb, mb) if t == "NotShip" and p == "Ship")
    tn = sum(1 for t, p in zip(hb, mb) if t == "NotShip" and p == "NotShip")
    fn = sum(1 for t, p in zip(hb, mb) if t == "Ship" and p == "NotShip")
    f1 = round((2 * tp) / (2 * tp + fp + fn), 4) if (2 * tp + fp + fn) > 0 else 0.0
    exact3 = sum(1 for t, p in zip(ht, mp) if t == p)

    cm3 = {hc: {mc: 0 for mc in ["Ship", "Fix", "Reject"]} for hc in ["Ship", "Fix", "Reject"]}
    for t, p in zip(ht, mp):
        cm3[t][p] += 1

    return {
        "n": len(rows),
        "binary_confusion_matrix": {"tp": tp, "fp": fp, "tn": tn, "fn": fn, "positive_class": "Ship"},
        "confusion_matrix_3x3_rows_human_cols_machine": cm3,
        "ship_precision": rate_obj(tp, tp + fp),
        "ship_recall": rate_obj(tp, tp + fn),
        "specificity": rate_obj(tn, tn + fp),
        "false_positive_rate": rate_obj(fp, fp + tn),
        "npv": rate_obj(tn, tn + fn),
        "binary_accuracy": rate_obj(tp + tn, len(rows)),
        "f1_ship": f1,
        "exact_3way_agreement": rate_obj(exact3, len(rows)),
        "cohen_kappa_binary_ship": bootstrap_kappa(hb, mb, ["NotShip", "Ship"], weighted=False),
        "cohen_kappa_3way_unweighted": bootstrap_kappa(ht, mp, ["Reject", "Fix", "Ship"], weighted=False),
        "cohen_kappa_3way_linear_weighted": bootstrap_kappa(ht, mp, ["Reject", "Fix", "Ship"], weighted=True),
    }


def combine_l0_l1_l2_v2(
    eval_clip: dict[str, Any],
    l2_rec: dict[str, Any],
    exclude_l2_codes: set[str] | None = None,
) -> tuple[str, list[str]]:
    exclude_l2_codes = exclude_l2_codes or set()
    l0 = eval_clip.get("l0") or {}
    l1 = eval_clip.get("l1") or {}
    fails = []
    for grp in (l0, l1):
        for chk in grp.get("checks", []):
            if chk.get("status") == "FAIL":
                fails.append(chk["code"])
    l2_codes = [c for c in (l2_rec.get("defect_codes") or []) if c not in exclude_l2_codes]
    all_fails = list(dict.fromkeys(fails + l2_codes))

    reject_codes = {
        "L1_CORNER_WATERMARK",
        "L1_TEMPORAL_FREEZE",
        "L2_CAUSAL_PHYSICS_FAIL",
        "L2_3D_INTERPENETRATION",
        "L2_AUDIO_VISUAL_SLOP",
    }
    if any(c in reject_codes for c in all_fails):
        return ("Reject", all_fails)
    if not exclude_l2_codes and l2_rec.get("verdict") == "Reject":
        return ("Reject", all_fails)
    if all_fails:
        return ("Fix", all_fails)
    if not exclude_l2_codes and l2_rec.get("verdict") == "Fix":
        return ("Fix", all_fails)
    return ("Ship", all_fails)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--critic-files", nargs="+", required=True, type=Path)
    ap.add_argument("--out", type=Path, default=CHALLENGE4_ROOT / "outputs/critic_v2_benchmark.json")
    args = ap.parse_args()

    # Load private mapping (vid_id -> clip_id)
    vkey = json.loads((CHALLENGE4_ROOT / "critic_blind/key_private.json").read_text(encoding="utf-8"))
    vid_to_clip = {r["vid_id"]: r for r in vkey["clips"]}

    # Load Day 3 blind human labels (blind_id -> clip_id -> label)
    bkey = json.loads((CHALLENGE3_ROOT / "eval_harness/outputs/blind_key.json").read_text(encoding="utf-8"))
    blind_to_clip = {r["blind_id"]: r["clip_id"] for r in bkey["clips"]}
    hlabels_raw = json.loads((CHALLENGE3_ROOT / "eval_harness/outputs/human_labels.json").read_text(encoding="utf-8"))
    human_by_clip = {}
    for lab in hlabels_raw["labels"]:
        cid = blind_to_clip[lab["blind_id"]]
        human_by_clip[cid] = lab

    # Load Day 3 L0/L1 and Day 3 scorecard
    l01_all = json.loads((CHALLENGE3_ROOT / "eval_harness/outputs/eval_l0_l1_all.json").read_text(encoding="utf-8"))
    l01_by_clip = {c["clip_id"]: c for c in l01_all["clips"]}
    sc3 = json.loads((CHALLENGE3_ROOT / "eval_harness/outputs/eval_scorecard_all.json").read_text(encoding="utf-8"))
    sc3_by_clip = {c["clip_id"]: c for c in sc3["clips"]}
    val3 = json.loads((CHALLENGE3_ROOT / "eval_harness/outputs/validation_report.json").read_text(encoding="utf-8"))

    # Load manifest for credits/version
    man = json.loads((CHALLENGE3_ROOT / "corpus/manifest.json").read_text(encoding="utf-8"))
    man_by_clip = {c["clip_id"]: c for c in man["clips"]}

    # Collect blind 8-FPS critic outputs
    critic_by_vid: dict[str, dict[str, Any]] = {}
    for fp in args.critic_files:
        data = json.loads(fp.read_text(encoding="utf-8"))
        items = data["results"] if isinstance(data, dict) and "results" in data else (data if isinstance(data, list) else list(data.values()))
        for item in items:
            vid = item["vid_id"]
            if vid in critic_by_vid:
                raise ValueError(f"Duplicate vid_id: {vid}")
            critic_by_vid[vid] = item

    missing = set(vid_to_clip.keys()) - set(critic_by_vid.keys())
    if missing:
        raise ValueError(f"Missing critic verdicts for: {sorted(missing)}")

    rows = []
    for vid_id in sorted(vid_to_clip.keys()):
        meta = vid_to_clip[vid_id]
        cid = meta["clip_id"]
        h = human_by_clip[cid]
        c3 = sc3_by_clip[cid]
        e01 = l01_by_clip[cid]
        crit = critic_by_vid[vid_id]
        d4_raw_verdict, d4_raw_fails = combine_l0_l1_l2_v2(e01, crit)
        d4_clean_verdict, d4_clean_fails = combine_l0_l1_l2_v2(
            e01, crit, exclude_l2_codes={"L2_SAFEZONE_VISUAL_FAIL"}
        )
        rows.append(
            {
                "vid_id": vid_id,
                "clip_id": cid,
                "brief_id": meta["brief_id"],
                "version": meta["version"],
                "credits_cr": man_by_clip[cid].get("credits_spent_cr", 0.0),
                "human_verdict": h["verdict"],
                "human_note": h.get("note", ""),
                "day3_static_l2_verdict": c3["final_decision"],
                "day4_l2_only_verdict": crit["verdict"],
                "day4_raw_vlm_verdict": d4_raw_verdict,
                "day4_clean_l1_l2_verdict": d4_clean_verdict,
                "day4_gated_verdict": d4_clean_verdict,
                "day4_raw_blocking_codes": d4_raw_fails,
                "day4_clean_blocking_codes": d4_clean_fails,
                "day4_blocking_codes": d4_clean_fails,
                "day4_l2_defect_codes": list(crit.get("defect_codes") or []),
                "day4_timestamped_evidence": crit.get("timestamped_evidence") or [],
                "day4_summary_vi": crit.get("summary_vi", ""),
            }
        )

    day3_metrics = compute_metrics(rows, "day3_static_l2_verdict")
    day4_raw_metrics = compute_metrics(rows, "day4_raw_vlm_verdict")
    day4_clean_metrics = compute_metrics(rows, "day4_clean_l1_l2_verdict")
    day4_l2_only = compute_metrics(rows, "day4_l2_only_verdict")

    # Specifically check the 7 Day 3 temporal/3D physics FPs + 1 audio/slop FP
    d3_fp_ids = [fp["clip_id"] for fp in val3["real_clips_alignment"]["false_positives"]]
    d3_fp_check = []
    caught_fp = 0
    physics_7 = [cid for cid in d3_fp_ids if cid != "B2_v1"]
    caught_physics_7 = 0
    for cid in d3_fp_ids:
        r = next(x for x in rows if x["clip_id"] == cid)
        caught = r["day4_clean_l1_l2_verdict"] != "Ship"
        if caught:
            caught_fp += 1
        if cid in physics_7 and caught:
            caught_physics_7 += 1
        d3_fp_check.append(
            {
                "clip_id": cid,
                "human_verdict": r["human_verdict"],
                "day3_verdict": r["day3_static_l2_verdict"],
                "day4_raw_verdict": r["day4_raw_vlm_verdict"],
                "day4_clean_verdict": r["day4_clean_l1_l2_verdict"],
                "caught_by_day4": caught,
                "day4_defect_codes": r["day4_l2_defect_codes"],
                "human_note": r["human_note"],
                "day4_summary_vi": r["day4_summary_vi"],
            }
        )

    # CPPRV comparison by version under Day 3, Day 4 Raw, Day 4 Clean L1/L2, and Human
    cpprv_by_ver: dict[str, dict[str, Any]] = {}
    for ver in sorted({r["version"] for r in rows}):
        sub = [r for r in rows if r["version"] == ver]
        tot_cr = round(sum(float(r["credits_cr"] or 0.0) for r in sub), 1)
        m3_ship = sum(1 for r in sub if r["day3_static_l2_verdict"] == "Ship")
        m4r_ship = sum(1 for r in sub if r["day4_raw_vlm_verdict"] == "Ship")
        m4c_ship = sum(1 for r in sub if r["day4_clean_l1_l2_verdict"] == "Ship")
        h_ship = sum(1 for r in sub if r["human_verdict"] == "Ship")
        cpprv_by_ver[ver] = {
            "clips": len(sub),
            "total_credits_cr": tot_cr,
            "day3_ship": m3_ship,
            "day3_cpprv_cr": round(tot_cr / m3_ship, 1) if m3_ship else None,
            "day4_raw_ship": m4r_ship,
            "day4_raw_cpprv_cr": round(tot_cr / m4r_ship, 1) if m4r_ship else None,
            "day4_clean_ship": m4c_ship,
            "day4_clean_cpprv_cr": round(tot_cr / m4c_ship, 1) if m4c_ship else None,
            "human_ship": h_ship,
            "human_cpprv_cr": round(tot_cr / h_ship, 1) if h_ship else None,
        }

    out = {
        "schema_version": "1.1.0",
        "critic_mode": "blind_8fps_video_native_with_audio (subagent, zero access to challenge 3/)",
        "n_real_clips": len(rows),
        "human_rater_id": hlabels_raw.get("rater_id"),
        "l1_l2_separation_note": (
            "day4_8fps_raw_vlm_metrics keeps redundant L2_SAFEZONE_VISUAL_FAIL. "
            "day4_8fps_clean_l1_l2_metrics delegates exact pixel safe-zone geometry to deterministic L1 CV "
            "(L1_SAFEZONE_COLLISION, L1_LOGO_SAFEZONE_OR_MARGIN) while L2 owns temporal physics, 3D coherence, "
            "audio-visual naturalness, and logo/copy semantics (zero re-prompting, pure routing separation)."
        ),
        "day3_static_8frame_metrics": day3_metrics,
        "day4_8fps_raw_vlm_metrics": day4_raw_metrics,
        "day4_8fps_clean_l1_l2_metrics": day4_clean_metrics,
        "day4_8fps_l2_only_metrics": day4_l2_only,
        "day3_8_false_positives_audit": {
            "caught_total": caught_fp,
            "of_total": len(d3_fp_ids),
            "caught_temporal_physics_7": caught_physics_7,
            "of_temporal_physics_7": len(physics_7),
            "details": d3_fp_check,
        },
        "cpprv_by_version": cpprv_by_ver,
        "per_clip": sorted(rows, key=lambda x: x["clip_id"]),
    }
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(out, indent=2, ensure_ascii=False), encoding="utf-8")

    # Print concise 3-way comparison table
    print("=== BLIND CRITIC BENCHMARK (n=15 real clips vs phuc) ===")
    for label, m in [
        ("Day 3 (8 static frames)", day3_metrics),
        ("Day 4 (8 FPS Raw VLM)", day4_raw_metrics),
        ("Day 4 (8 FPS Clean L1/L2)", day4_clean_metrics),
    ]:
        cm = m["binary_confusion_matrix"]
        k = m["cohen_kappa_binary_ship"]
        print(
            f"  {label:28s} | TP={cm['tp']} FP={cm['fp']} TN={cm['tn']} FN={cm['fn']} | "
            f"Prec={m['ship_precision']['rate']} Rec={m['ship_recall']['rate']} FPR={m['false_positive_rate']['rate']} NPV={m['npv']['rate']} | "
            f"kappa={k['value']} CI={k['ci95_bootstrap']}"
        )
    print(f"Day 3 8 FPs caught by Day 4 Clean: {caught_fp}/{len(d3_fp_ids)} (temporal/3D 7 FPs: {caught_physics_7}/{len(physics_7)})")
    print(f"Saved: {args.out}")


if __name__ == "__main__":
    main()
