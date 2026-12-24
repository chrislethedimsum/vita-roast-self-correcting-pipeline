#!/usr/bin/env python3
"""Closed-Loop Self-Correcting Video Creative Pipeline Orchestrator (Day 4 Option A).

Executes:
  Iter 0 Detect (Tier 0 preflight + L0/L1 + optional L2 Critic)
  -> Route (Tier 0 / Tier 1 / Tier 2 / Tier 3)
  -> Repair (auto-apply Tier 0/1; emit targeted prompt or ingest Tier 2 regen)
  -> Independent Re-Detect (verify improvement + Monotonic Regression Guard)
  -> Trace JSON persisted to runs/<case_id>/trace.json
"""
from __future__ import annotations

import argparse
import json
import shutil
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

# Ensure sibling imports work when run as script
sys.path.insert(0, str(Path(__file__).resolve().parent))

from detect import (  # noqa: E402
    DEFAULT_LOGO_PATH,
    build_detection_report,
    check_asset_ratio,
    get_brief,
    load_brief_suite,
    run_l0_l1_detection,
)
from repair_ops import (  # noqa: E402
    pad_logo_to_safe_ratio,
    probe_video,
    repair_add_musical_audio_bed,
    repair_canonical_endcard,
    repair_loudnorm_2pass,
    repair_warm_color_grade,
)
from router import route_repairs  # noqa: E402


def _now_iso() -> str:
    return datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds")


def run_case(
    case_id: str,
    input_clip: Path,
    brief_id: str,
    out_dir: Path,
    preflight_logo: Path | None = None,
    l2_iter0_json: Path | None = None,
    tier2_regen_clip: Path | None = None,
    l2_after_json: Path | None = None,
    max_regen_iters: int = 2,
    credits_spent_regen_cr: float = 0.0,
) -> dict[str, Any]:
    t0 = time.monotonic()
    out_dir.mkdir(parents=True, exist_ok=True)
    frames_dir = out_dir / "frames"
    frames_dir.mkdir(parents=True, exist_ok=True)

    suite = load_brief_suite()
    brief = get_brief(brief_id)
    brand = suite["brand"]
    safe_zone = suite["safe_zones"][brief["aspect_ratio"]]

    # Snapshot iter0 input
    iter0_clip = out_dir / "iter0_input.mp4"
    if input_clip.resolve() != iter0_clip.resolve():
        shutil.copy2(input_clip, iter0_clip)

    active_logo = preflight_logo or DEFAULT_LOGO_PATH
    preflight_checks = [check_asset_ratio(active_logo, max_ratio=2.5)] if preflight_logo is not None else []

    l2_iter0 = json.loads(l2_iter0_json.read_text(encoding="utf-8")) if l2_iter0_json else None
    l2_after = json.loads(l2_after_json.read_text(encoding="utf-8")) if l2_after_json else None

    iterations: list[dict[str, Any]] = []
    total_credits = 0.0

    # --- Iteration 0: Detect ---
    eval0_json = out_dir / "eval_iter0.json"
    ev0 = run_l0_l1_detection(iter0_clip, f"{case_id}_iter0", brief_id, eval0_json, frames_dir)
    rep0 = build_detection_report(ev0, l2_result=l2_iter0, preflight_checks=preflight_checks)
    actions0, route_status0 = route_repairs(rep0, iteration=0, max_regen_iters=max_regen_iters)

    iter0_rec: dict[str, Any] = {
        "iteration": 0,
        "timestamp": _now_iso(),
        "clip_path": str(iter0_clip),
        "ffprobe": probe_video(iter0_clip),
        "detection": rep0.to_dict(),
        "route_status": route_status0,
        "planned_actions": [a.to_dict() for a in actions0],
        "executed_ops": [],
        "credits_cr": 0.0,
    }
    iterations.append(iter0_rec)

    final_clip = iter0_clip
    final_status = route_status0
    final_report = rep0

    # --- Execute Tier 0 / Tier 1 repairs ---
    if route_status0 == "APPLY_REPAIRS":
        curr_clip = iter0_clip
        exec_ops: list[dict[str, Any]] = []
        t_rep0 = time.monotonic()

        # Run Tier 0 first
        for act in actions0:
            if act.action_id == "PREFLIGHT_PAD_LOGO":
                padded_logo = out_dir / "vita_roast_logo_padded_2_3.png"
                res = pad_logo_to_safe_ratio(active_logo, padded_logo, target_ratio=act.params.get("target_ratio", 2.29))
                exec_ops.append({"action_id": act.action_id, "tier": 0, "result": res})
                active_logo = padded_logo

        # Then Tier 1 video/audio ops in deterministic order: grade -> endcard -> audio
        order = ["REPAIR_WARM_COLOR_GRADE", "REPAIR_CANONICAL_ENDCARD", "REPAIR_SYNTH_MUSIC_BED", "REPAIR_LOUDNORM_2PASS"]
        act_map = {a.action_id: a for a in actions0 if a.tier == 1}
        step_idx = 0
        for aid in order:
            if aid not in act_map:
                continue
            act = act_map[aid]
            step_idx += 1
            nxt_clip = out_dir / f"_tmp_step{step_idx}_{aid.lower()}.mp4"
            if aid == "REPAIR_WARM_COLOR_GRADE":
                res = repair_warm_color_grade(curr_clip, nxt_clip)
            elif aid == "REPAIR_CANONICAL_ENDCARD":
                res = repair_canonical_endcard(
                    curr_clip,
                    nxt_clip,
                    brief=brief,
                    brand=brand,
                    safe_zone=safe_zone,
                    logo_path=active_logo,
                    broll_end_sec=act.params.get("broll_end_sec", 3.55),
                    fade_sec=act.params.get("fade_sec", 0.30),
                )
            elif aid == "REPAIR_SYNTH_MUSIC_BED":
                res = repair_add_musical_audio_bed(
                    curr_clip,
                    nxt_clip,
                    target_lufs=act.params.get("target_lufs", -16.0),
                    target_tp=act.params.get("target_tp", -1.5),
                )
            elif aid == "REPAIR_LOUDNORM_2PASS":
                res = repair_loudnorm_2pass(
                    curr_clip,
                    nxt_clip,
                    target_lufs=act.params.get("target_lufs", -16.0),
                    target_tp=act.params.get("target_tp", -1.5),
                    target_lra=act.params.get("target_lra", 7.0),
                )
            else:
                continue
            exec_ops.append({"action_id": aid, "tier": 1, "result": res})
            curr_clip = nxt_clip

        iter1_clip = out_dir / "iter1_repaired.mp4"
        if curr_clip != iter0_clip:
            shutil.move(str(curr_clip), str(iter1_clip))
            # clean leftover temp files
            for p in out_dir.glob("_tmp_step*.mp4"):
                p.unlink(missing_ok=True)
            final_clip = iter1_clip

        repair_sec = round(time.monotonic() - t_rep0, 3)

        # Re-check Tier 0 asset ratio post-padding
        post_pf = [check_asset_ratio(active_logo, max_ratio=2.5)] if preflight_logo is not None else []
        eval1_json = out_dir / "eval_iter1.json"
        ev1 = run_l0_l1_detection(final_clip, f"{case_id}_iter1", brief_id, eval1_json, frames_dir)
        rep1 = build_detection_report(ev1, l2_result=l2_after, preflight_checks=post_pf)

        prior_video_defects = len([c for c in rep0.blocking_codes if not c.startswith("ASSET_")])
        next_actions, next_status = route_repairs(
            rep1,
            iteration=1,
            max_regen_iters=max_regen_iters,
            prior_defect_count=prior_video_defects,
        )
        iterations.append(
            {
                "iteration": 1,
                "timestamp": _now_iso(),
                "clip_path": str(final_clip),
                "ffprobe": probe_video(final_clip),
                "executed_ops": exec_ops,
                "repair_runtime_sec": repair_sec,
                "detection": rep1.to_dict(),
                "route_status": next_status,
                "planned_actions": [a.to_dict() for a in next_actions],
                "credits_cr": 0.0,
            }
        )
        final_report = rep1
        if next_status == "PASS_CLEAN":
            final_status = "PASS_AUTO_REPAIRED"
        else:
            final_status = next_status

    elif route_status0 == "TIER2_REGEN_REQUIRED":
        prompt_pkg = actions0[0].params
        prompt_file = out_dir / "tier2_repair_prompt.json"
        prompt_file.write_text(json.dumps(prompt_pkg, indent=2, ensure_ascii=False), encoding="utf-8")

        if tier2_regen_clip and tier2_regen_clip.exists():
            # Ingest regenerated B-roll and chain Tier 1 Sandbox (end-card + loudnorm)
            iter1_raw = out_dir / "iter1_regen_raw.mp4"
            if tier2_regen_clip.resolve() != iter1_raw.resolve():
                shutil.copy2(tier2_regen_clip, iter1_raw)
            total_credits += credits_spent_regen_cr

            # First evaluate raw regen
            ev1_raw = run_l0_l1_detection(iter1_raw, f"{case_id}_iter1raw", brief_id, out_dir / "eval_iter1raw.json", frames_dir)
            rep1_raw = build_detection_report(ev1_raw, l2_result=None, preflight_checks=[])

            # Chain Tier 1 canonical end-card + audio mastering onto decoupled B-roll
            t_post = time.monotonic()
            tmp_card = out_dir / "_tmp_t2_card.mp4"
            padded_logo = out_dir / "vita_roast_logo_padded_2_3.png"
            pad_res = pad_logo_to_safe_ratio(DEFAULT_LOGO_PATH, padded_logo, target_ratio=2.29)
            ec_res = repair_canonical_endcard(
                iter1_raw,
                tmp_card,
                brief=brief,
                brand=brand,
                safe_zone=safe_zone,
                logo_path=padded_logo,
                broll_end_sec=3.55,
                fade_sec=0.30,
            )
            iter2_final = out_dir / "iter2_final.mp4"
            if probe_video(tmp_card)["has_audio"]:
                aud_res = repair_loudnorm_2pass(tmp_card, iter2_final, target_lufs=-16.0, target_tp=-1.5)
            else:
                aud_res = repair_add_musical_audio_bed(tmp_card, iter2_final, target_lufs=-16.0, target_tp=-1.5)
            tmp_card.unlink(missing_ok=True)
            post_sec = round(time.monotonic() - t_post, 3)

            ev2 = run_l0_l1_detection(iter2_final, f"{case_id}_iter2", brief_id, out_dir / "eval_iter2.json", frames_dir)
            rep2 = build_detection_report(ev2, l2_result=l2_after, preflight_checks=[check_asset_ratio(padded_logo, 2.5)])
            prior_vdef = len([c for c in rep0.blocking_codes if not c.startswith("ASSET_")])
            nxt_acts, nxt_status = route_repairs(rep2, iteration=2, max_regen_iters=max_regen_iters, prior_defect_count=prior_vdef)

            iterations.append(
                {
                    "iteration": 1,
                    "timestamp": _now_iso(),
                    "clip_path": str(iter1_raw),
                    "ffprobe": probe_video(iter1_raw),
                    "executed_ops": [{"action_id": "TARGETED_REGEN", "tier": 2, "model": prompt_pkg["recommended_model"]}],
                    "detection": rep1_raw.to_dict(),
                    "credits_cr": credits_spent_regen_cr,
                }
            )
            iterations.append(
                {
                    "iteration": 2,
                    "timestamp": _now_iso(),
                    "clip_path": str(iter2_final),
                    "ffprobe": probe_video(iter2_final),
                    "executed_ops": [
                        {"action_id": "PREFLIGHT_PAD_LOGO", "tier": 0, "result": pad_res},
                        {"action_id": "REPAIR_CANONICAL_ENDCARD", "tier": 1, "result": ec_res},
                        {"action_id": aud_res["op"], "tier": 1, "result": aud_res},
                    ],
                    "repair_runtime_sec": post_sec,
                    "detection": rep2.to_dict(),
                    "route_status": nxt_status,
                    "planned_actions": [a.to_dict() for a in nxt_acts],
                    "credits_cr": 0.0,
                }
            )
            final_clip = iter2_final
            final_report = rep2
            final_status = "PASS_AUTO_REPAIRED" if nxt_status == "PASS_CLEAN" else nxt_status
        else:
            final_status = "TIER2_PROMPT_READY_AWAITING_DREAM"

    elif route_status0 == "PASS_CLEAN":
        final_status = "PASS_NO_REPAIR_NEEDED"
    else:
        final_status = "ESCALATED_TO_HUMAN"

    trace = {
        "schema_version": "1.0.0",
        "case_id": case_id,
        "brief_id": brief_id,
        "generated_at": _now_iso(),
        "total_runtime_sec": round(time.monotonic() - t0, 3),
        "total_credits_cr": round(total_credits, 2),
        "final_status": final_status,
        "final_clip_path": str(final_clip),
        "final_publish_ready_l0_l1_l2": final_report.publish_ready,
        "l2_reverification_present": l2_after is not None,
        "iterations": iterations,
    }
    trace_path = out_dir / "trace.json"
    trace_path.write_text(json.dumps(trace, indent=2, ensure_ascii=False), encoding="utf-8")
    return trace


def main() -> None:
    ap = argparse.ArgumentParser(description="Run closed-loop self-correcting video pipeline.")
    ap.add_argument("--case-id", required=True)
    ap.add_argument("--input-clip", required=True, type=Path)
    ap.add_argument("--brief-id", required=True)
    ap.add_argument("--out-dir", required=True, type=Path)
    ap.add_argument("--preflight-logo", type=Path, default=None)
    ap.add_argument("--l2-iter0-json", type=Path, default=None)
    ap.add_argument("--tier2-regen-clip", type=Path, default=None)
    ap.add_argument("--l2-after-json", type=Path, default=None)
    ap.add_argument("--max-regen-iters", type=int, default=2)
    ap.add_argument("--credits-spent-regen-cr", type=float, default=0.0)
    args = ap.parse_args()

    trace = run_case(
        case_id=args.case_id,
        input_clip=args.input_clip,
        brief_id=args.brief_id,
        out_dir=args.out_dir,
        preflight_logo=args.preflight_logo,
        l2_iter0_json=args.l2_iter0_json,
        tier2_regen_clip=args.tier2_regen_clip,
        l2_after_json=args.l2_after_json,
        max_regen_iters=args.max_regen_iters,
        credits_spent_regen_cr=args.credits_spent_regen_cr,
    )
    print(json.dumps({
        "case_id": trace["case_id"],
        "final_status": trace["final_status"],
        "total_runtime_sec": trace["total_runtime_sec"],
        "total_credits_cr": trace["total_credits_cr"],
        "final_clip": trace["final_clip_path"],
        "iter_count": len(trace["iterations"]),
    }, ensure_ascii=False))


if __name__ == "__main__":
    main()
