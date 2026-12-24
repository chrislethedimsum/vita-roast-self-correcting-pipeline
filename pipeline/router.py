#!/usr/bin/env python3
"""Deterministic Fault-to-Repair Router & Guardrails for Day 4 Option A.

Routes detected defects to the cheapest safe repair tier:
- Tier 0 (0 cr): Preflight asset fixes (pad logo PNG ratio <= 2.5:1)
- Tier 1 (0 cr, <5s): Deterministic code repairs (2-pass loudnorm, musical bed, canonical end-card, warm grade)
- Tier 2 (paid, max_regen_iters=2): Targeted generative B-roll regen with causal physics negative constraints
- Tier 3 (hard stop): Refuse unethical/broken hacks (e.g., watermark crop), enforce monotonic progress, escalate
"""
from __future__ import annotations

from dataclasses import asdict, dataclass, field
from typing import Any

from detect import DetectionReport, get_brief

TIER1_ENDCARD_TRIGGERS = {
    "L1_SAFEZONE_COLLISION",
    "L1_LOGO_SAFEZONE_OR_MARGIN",
    "L1_LOGO_RECOLORED_OR_CORRUPTED",
    "L2_LOGO_INTEGRITY",
    "L2_COPY_TEXT_LEGIBILITY",
    "L2_SAFEZONE_VISUAL_FAIL",
}

# Soft warning that indicates AI-drawn/missing official logo on raw clips
TIER1_ENDCARD_WARN_TRIGGERS = {
    "L1_LOGO_UNVERIFIED_OR_MODIFIED",
}

TIER1_LOUDNORM_TRIGGERS = {
    "L0_LUFS_FAIL",
    "L0_TRUE_PEAK_FAIL",
    "L0_LUFS_WARN",
}

TIER2_PHYSICS_TRIGGERS = {
    "L2_CAUSAL_PHYSICS_FAIL",
    "L2_3D_INTERPENETRATION",
    "L2_AUDIO_VISUAL_SLOP",
    "L2_BRAND_TONE_FAIL",
}

TIER3_ESCALATE_HARD = {
    "L1_CORNER_WATERMARK",
}


@dataclass
class RepairAction:
    tier: int
    action_id: str
    target_codes: list[str]
    cost_estimate_cr: float
    description_vi: str
    params: dict[str, Any] = field(default_factory=dict)

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


def build_targeted_regen_prompt(
    brief_id: str,
    defect_codes: list[str],
    l2_evidence: list[dict[str, Any]],
) -> dict[str, Any]:
    """Build a decoupled B-roll targeted repair prompt for Seedance 2.5 Flash @ 720p."""
    brief = get_brief(brief_id)
    ev_lines = [
        f"[{e.get('t_start', 0):.1f}s–{e.get('t_end', 5):.1f}s] {e.get('defect_code')}: {e.get('observation_vi')}"
        for e in l2_evidence
    ]

    if brief_id == "B2":
        broll_prompt = (
            "5-second 16:9 photorealistic specialty coffee pour-over B-roll ONLY (NO logo, NO text, NO end-card, NO watermarks). "
            "Brand tone: warm morning light, walnut wood table, ceramic V60 dripper on clear glass server, matte black gooseneck kettle, "
            "Forest Pine (#1B3B2B) and Oat Cream (#FAF5EC) natural accents. "
            "STRICT CAUSAL TIMELINE: "
            "0.0s–1.1s: Clear glass server underneath the V60 dripper is COMPLETELY EMPTY and DRY — zero drops, zero coffee liquid, zero steam from carafe. Kettle spout is upright and NOT pouring. "
            "1.2s–1.6s: Kettle slowly tilts; hot water stream enters the coffee grounds in a gentle spiral. "
            "1.7s–2.2s: Coffee grounds bloom softly inside the paper filter; first tiny drops appear at the dripper tip ONLY AFTER water saturates grounds. "
            "2.3s–5.0s: Steady thin amber coffee stream drips smoothly from the filter cone into the glass server; liquid level rises slowly and continuously from 0% to ~35%. "
            "Natural quiet pouring water & ceramic café room ambience audio. "
            "NEGATIVE CONSTRAINTS: NO liquid dripping before kettle pours, NO pre-filled carafe at 0s, NO floating/warped spout, NO text or logos anywhere."
        )
    elif brief_id == "B1":
        broll_prompt = (
            "5-second 9:16 vertical photorealistic iced cold brew B-roll ONLY (NO logo, NO text, NO end-card, NO watermarks). "
            "Brand tone: warm sunlit café table, clear tall ribbed glass filled with solid clear ice cubes, dark amber cold brew carafe, "
            "subtle Forest Pine (#1B3B2B) linen napkin and Roasted Amber (#D9822B) reflections. "
            "STRICT LIQUID MASS & ICE PHYSICS: "
            "0.0s–0.8s: Tall glass holds solid ice cubes resting naturally on the bottom with ~20% amber cold brew already settled. "
            "0.9s–4.2s: A slow, thin, continuous stream of cold brew pours smoothly into the glass; the liquid meniscus RISES PROPORTIONALLY and steadily from 20% to 70% height in exact lockstep with the incoming stream. Ice cubes bob gently upward with buoyancy — never freeze in mid-air, never clip through glass walls, never shrink/disappear. "
            "4.2s–5.0s: Pour slows cleanly to a stop; liquid settles gently with realistic meniscus and light condensation droplets. "
            "Natural crisp ice clink and realistic gentle pouring liquid SFX. "
            "NEGATIVE CONSTRAINTS: NO disappearing liquid, NO mismatched pour-to-level volume, NO teleporting ice cubes, NO text or logos anywhere."
        )
    else:
        broll_prompt = (
            f"5-second {brief['aspect_ratio']} photorealistic B-roll ONLY for {brief['product']} "
            "(NO logo, NO text, NO end-card, NO watermarks). "
            "Warm craft specialty coffee lighting (#1B3B2B, #D9822B, #FAF5EC, #14100E). "
            "STRICT 3D OBJECT COHERENCE: every object occupies distinct non-overlapping space; open gift box compartment is visibly empty before any coffee pouch is placed inside; hands have 5 natural fingers; shadows stay locked to the table surface and move continuously with objects. "
            "Clean warm acoustic ambience SFX. "
            "NEGATIVE CONSTRAINTS: NO object interpenetration, NO clipping through box walls, NO warped labels/pseudo-text, NO logos."
        )

    return {
        "brief_id": brief_id,
        "aspect_ratio": brief["aspect_ratio"],
        "recommended_model": "Seedance 2.5 Flash",
        "recommended_resolution": "720p",
        "recommended_duration_sec": 5,
        "mode": "Decoupled B-roll only (NO logo attachment, NO embedded text)",
        "estimated_credits_cr": 3950.0,
        "post_chain_tier1": [
            "REPAIR_LOUDNORM_2PASS (-16.0 LUFS / -1.5 dBTP)",
            f"REPAIR_CANONICAL_ENDCARD (official vita_roast_logo.png + '{brief['required_text']}' in {brief['aspect_ratio']} safe zone)",
        ],
        "trigger_defect_codes": defect_codes,
        "critic_diagnosis_evidence": ev_lines,
        "targeted_prompt": broll_prompt,
    }


def route_repairs(
    report: DetectionReport,
    iteration: int,
    max_regen_iters: int = 2,
    prior_defect_count: int | None = None,
    has_pending_tier1_run: bool = False,
) -> tuple[list[RepairAction], str]:
    """Return (actions, route_status).

    route_status in:
      - PASS_CLEAN
      - APPLY_REPAIRS
      - TIER2_REGEN_REQUIRED
      - ESCALATED_TO_HUMAN
    """
    actions: list[RepairAction] = []
    codes = set(report.blocking_codes)
    warns = set(report.warn_codes)
    video_codes = {c for c in codes if not c.startswith("ASSET_")}

    # Monotonic Regression Guard (after iteration 0)
    if iteration > 0 and prior_defect_count is not None:
        if len(video_codes) >= prior_defect_count and video_codes:
            return (
                [
                    RepairAction(
                        tier=3,
                        action_id="ESCALATE_NON_MONOTONIC",
                        target_codes=sorted(video_codes),
                        cost_estimate_cr=0.0,
                        description_vi=(
                            f"Monotonic Regression Guard: vòng {iteration} vẫn còn {len(video_codes)} lỗi "
                            f"(trước đó {prior_defect_count}) — hoàn nguyên bản tốt nhất và chuyển người xử lý."
                        ),
                    )
                ],
                "ESCALATED_TO_HUMAN",
            )

    # Tier 0 preflight asset ratio repair (always runs at 0 cr regardless of video pass)
    if "ASSET_RATIO_GT_2_5" in codes:
        actions.append(
            RepairAction(
                tier=0,
                action_id="PREFLIGHT_PAD_LOGO",
                target_codes=["ASSET_RATIO_GT_2_5"],
                cost_estimate_cr=0.0,
                description_vi="Thêm viền trong suốt cho logo ngang từ 2.67:1 về 2.29:1 (<= 2.5:1) để chặn lỗi REFERENCE_REJECTED.",
                params={"target_ratio": 2.29},
            )
        )

    # Clean pass check
    if not video_codes and report.publish_ready:
        return (actions, "PASS_CLEAN" if not actions else "APPLY_REPAIRS")

    # Tier 3 hard escalations (never hack/crop watermarks)
    esc_hits = sorted(video_codes & TIER3_ESCALATE_HARD)
    if esc_hits:
        actions.append(
            RepairAction(
                tier=3,
                action_id="ESCALATE_WATERMARK_NO_HACK",
                target_codes=esc_hits,
                cost_estimate_cr=0.0,
                description_vi=(
                    "Phát hiện watermark bản quyền gắn cứng trên footage ('STOCK WM'). "
                    "Hệ thống TỪ CHỐI crop/làm mờ gian lận -> leo thang người xử lý hoặc sinh lại B-roll sạch."
                ),
            )
        )
        return (actions, "ESCALATED_TO_HUMAN")

    # Mid-clip freeze > 1.0s destroys hero motion — escalate instead of silently cutting
    max_freeze = report.metrics_summary.get("max_mid_freeze_sec")
    if "L1_TEMPORAL_FREEZE" in video_codes and (max_freeze is None or max_freeze >= 1.0):
        actions.append(
            RepairAction(
                tier=3,
                action_id="ESCALATE_MIDCLIP_FREEZE",
                target_codes=["L1_TEMPORAL_FREEZE"],
                cost_estimate_cr=0.0,
                description_vi=f"Đứng hình giữa clip ({max_freeze}s >= 1.0s) làm hỏng mạch cảnh -> cần người duyệt hoặc regen.",
            )
        )
        return (actions, "ESCALATED_TO_HUMAN")

    # Tier 2 physics/3D/slop check — cannot be honestly fixed with code overlays
    t2_hits = sorted(video_codes & TIER2_PHYSICS_TRIGGERS)
    if t2_hits:
        if iteration >= max_regen_iters:
            actions.append(
                RepairAction(
                    tier=3,
                    action_id="ESCALATE_MAX_ITERS",
                    target_codes=t2_hits,
                    cost_estimate_cr=0.0,
                    description_vi=f"Đã chạm trần max_regen_iters={max_regen_iters} mà lỗi vật lý/3D vẫn chưa hết -> chuyển người xử lý.",
                )
            )
            return (actions, "ESCALATED_TO_HUMAN")

        prompt_pkg = build_targeted_regen_prompt(report.brief_id, t2_hits, report.l2_evidence)
        actions.append(
            RepairAction(
                tier=2,
                action_id="TARGETED_REGEN",
                target_codes=t2_hits,
                cost_estimate_cr=prompt_pkg["estimated_credits_cr"],
                description_vi=(
                    "Lỗi vật lý nhân-quả / va chạm 3D / AI slop không thể vá bằng hậu kỳ -> "
                    "sinh lại B-roll tách riêng bằng Seedance 2.5 Flash (720p) kèm ràng buộc nhân-quả rồi ghép Sandbox Tier 1."
                ),
                params=prompt_pkg,
            )
        )
        return (actions, "TIER2_REGEN_REQUIRED")

    # Tier 1 deterministic code repairs (0 cr)
    if "L1_PALETTE_DRIFT" in video_codes:
        actions.append(
            RepairAction(
                tier=1,
                action_id="REPAIR_WARM_COLOR_GRADE",
                target_codes=["L1_PALETTE_DRIFT"],
                cost_estimate_cr=0.0,
                description_vi="Áp bộ chỉnh màu ấm nhẹ (amber/espresso tone) để kéo footage về đúng bảng màu thương hiệu.",
            )
        )

    if "L0_NO_AUDIO" in video_codes or "L0_AUDIO_HOLE" in video_codes:
        actions.append(
            RepairAction(
                tier=1,
                action_id="REPAIR_SYNTH_MUSIC_BED",
                target_codes=sorted(video_codes & {"L0_NO_AUDIO", "L0_AUDIO_HOLE"}),
                cost_estimate_cr=0.0,
                description_vi="Tạo nền nhạc ấm harmonic (Fmaj7-Dm7-Gm7-C9, có nhịp/biến thiên LRA) rồi chuẩn hóa -16.0 LUFS.",
                params={"target_lufs": -16.0, "target_tp": -1.5},
            )
        )
    elif (video_codes & TIER1_LOUDNORM_TRIGGERS) or (warns & {"L0_LUFS_WARN"}):
        t_codes = sorted((video_codes & TIER1_LOUDNORM_TRIGGERS) | (warns & {"L0_LUFS_WARN"}))
        actions.append(
            RepairAction(
                tier=1,
                action_id="REPAIR_LOUDNORM_2PASS",
                target_codes=t_codes,
                cost_estimate_cr=0.0,
                description_vi="Chuẩn hóa âm lượng 2-pass ffmpeg loudnorm (EBU R128: -16.0 LUFS, -1.5 dBTP).",
                params={"target_lufs": -16.0, "target_tp": -1.5, "target_lra": 7.0},
            )
        )

    endcard_hits = sorted(video_codes & TIER1_ENDCARD_TRIGGERS)
    endcard_warns = sorted(warns & TIER1_ENDCARD_WARN_TRIGGERS)
    if endcard_hits or (endcard_warns and not has_pending_tier1_run and bool(actions)):
        # If we're already running Tier 1 on a raw clip whose logo is unverified/redrawn, fix end-card cleanly in the same pass!
        actions.append(
            RepairAction(
                tier=1,
                action_id="REPAIR_CANONICAL_ENDCARD",
                target_codes=endcard_hits or endcard_warns,
                cost_estimate_cr=0.0,
                description_vi="Thay đoạn kết 3.55s–5.0s bằng end-card chuẩn Oat Cream (#FAF5EC) ghép logo gốc + CTA pill nằm gọn trong Safe-Zone HUD.",
                params={"broll_end_sec": 3.55, "fade_sec": 0.30},
            )
        )

    if not actions:
        actions.append(
            RepairAction(
                tier=3,
                action_id="ESCALATE_UNMAPPED_DEFECT",
                target_codes=sorted(video_codes),
                cost_estimate_cr=0.0,
                description_vi=f"Chưa có luật tự sửa an toàn cho mã lỗi: {sorted(video_codes)} -> chuyển người duyệt.",
            )
        )
        return (actions, "ESCALATED_TO_HUMAN")

    return (actions, "APPLY_REPAIRS")
