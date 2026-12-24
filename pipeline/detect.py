#!/usr/bin/env python3
"""Unified Defect Detector for Day 4 Option A Self-Correcting Video Pipeline.

Wraps Day 3's deterministic L0/L1 evaluator (read-only) with:
- Tier 0 preflight asset checks (e.g., logo aspect ratio <= 2.5:1)
- Standardized L2 Video-Native Critic schema (8 FPS + audio)
- Combined machine gating (Ship / Fix / Reject) with explicit defect codes
"""
from __future__ import annotations

import json
import subprocess
from dataclasses import asdict, dataclass, field
from pathlib import Path
from typing import Any

from PIL import Image

CHALLENGE3_ROOT = Path("/Users/chris/Desktop/documents/uni/ai thuc chien/00 onboard/challenge 3")
CHALLENGE4_ROOT = Path("/Users/chris/Desktop/documents/uni/ai thuc chien/00 onboard/challenge 4")
VENV_PYTHON = CHALLENGE3_ROOT / ".venv/bin/python"
RUN_EVAL_PY = CHALLENGE3_ROOT / "eval_harness/run_eval.py"
BRIEF_SUITE_JSON = CHALLENGE3_ROOT / "brand_kit/brief_suite.json"
EVAL_CONFIG_JSON = CHALLENGE3_ROOT / "eval_harness/eval_config.json"
DEFAULT_LOGO_PATH = CHALLENGE3_ROOT / "brand_kit/vita_roast_logo.png"

L2_DEFECT_CODES = {
    "L2_CAUSAL_PHYSICS_FAIL": {
        "check": "causal_fluid_physics",
        "severity": "FAIL",
        "tier_hint": 2,
        "label_vi": "Lỗi vật lý chất lỏng / nhân-quả theo thời gian",
    },
    "L2_3D_INTERPENETRATION": {
        "check": "object_3d_coherence",
        "severity": "FAIL",
        "tier_hint": 2,
        "label_vi": "Vật thể xuyên nhau / biến dạng 3D",
    },
    "L2_AUDIO_VISUAL_SLOP": {
        "check": "audio_visual_naturalness",
        "severity": "FAIL",
        "tier_hint": 2,
        "label_vi": "Audio / motion giả tạo (AI slop)",
    },
    "L2_LOGO_INTEGRITY": {
        "check": "logo_integrity",
        "severity": "FAIL",
        "tier_hint": 1,
        "label_vi": "Logo bị AI vẽ lại / sai nhận diện",
    },
    "L2_COPY_TEXT_LEGIBILITY": {
        "check": "copy_cta_legibility",
        "severity": "FAIL",
        "tier_hint": 1,
        "label_vi": "Thiếu/sai/méo chữ CTA bắt buộc hoặc lặp dòng",
    },
    "L2_SAFEZONE_VISUAL_FAIL": {
        "check": "safezone_visual_fit",
        "severity": "FAIL",
        "tier_hint": 1,
        "label_vi": "Chữ/logo nhìn thấy chạm vùng nút nền tảng",
    },
    "L2_BRAND_TONE_FAIL": {
        "check": "brand_tone_brief_fit",
        "severity": "FAIL",
        "tier_hint": 2,
        "label_vi": "Lệch sản phẩm / tinh thần thương hiệu trong brief",
    },
}

L2_CRITIC_SCHEMA = {
    "type": "object",
    "required": ["verdict", "checks", "defect_codes", "summary_vi"],
    "properties": {
        "verdict": {"type": "string", "enum": ["Ship", "Fix", "Reject"]},
        "defect_codes": {
            "type": "array",
            "items": {"type": "string", "enum": sorted(L2_DEFECT_CODES.keys())},
        },
        "checks": {
            "type": "object",
            "required": [v["check"] for v in L2_DEFECT_CODES.values()],
        },
        "timestamped_evidence": {
            "type": "array",
            "items": {
                "type": "object",
                "required": ["t_start", "t_end", "defect_code", "observation_vi"],
                "properties": {
                    "t_start": {"type": "number"},
                    "t_end": {"type": "number"},
                    "defect_code": {"type": "string"},
                    "observation_vi": {"type": "string"},
                },
            },
        },
        "summary_vi": {"type": "string"},
    },
}


def load_brief_suite() -> dict[str, Any]:
    return json.loads(BRIEF_SUITE_JSON.read_text(encoding="utf-8"))


def get_brief(brief_id: str) -> dict[str, Any]:
    suite = load_brief_suite()
    for b in suite["briefs"]:
        if b["id"] == brief_id:
            return b
    if brief_id == "LEGACY_16_9":
        return {
            "id": "LEGACY_16_9",
            "channel": "YouTube",
            "aspect_ratio": "16:9",
            "duration_sec_target": [5, 8],
            "product": "Legacy Tet 2027 clip",
            "required_text": "VITA ROAST",
            "audio_required": True,
            "logo_required": True,
            "baseline_v1_prompt": "Legacy clip baseline.",
        }
    raise ValueError(f"Unknown brief_id: {brief_id}")


def check_asset_ratio(asset_path: Path, max_ratio: float = 2.5) -> dict[str, Any]:
    """Tier 0 preflight check preventing Vita Dream REFERENCE_REJECTED (>2.5:1)."""
    p = Path(asset_path)
    if not p.exists():
        return {
            "asset_path": str(p),
            "exists": False,
            "ok": False,
            "defect_code": "ASSET_MISSING",
            "detail_vi": f"Không tìm thấy asset: {p.name}",
        }
    with Image.open(p) as im:
        w, h = im.size
    ratio = max(w / h, h / w)
    ok = ratio <= max_ratio
    return {
        "asset_path": str(p),
        "exists": True,
        "width": w,
        "height": h,
        "aspect_ratio": round(ratio, 4),
        "max_ratio": max_ratio,
        "ok": ok,
        "defect_code": None if ok else "ASSET_RATIO_GT_2_5",
        "detail_vi": (
            f"{p.name}: {w}×{h} (tỷ lệ {ratio:.2f}:1 <= {max_ratio:.1f}:1, hợp lệ)"
            if ok
            else f"{p.name}: {w}×{h} (tỷ lệ {ratio:.2f}:1 > {max_ratio:.1f}:1 -> dễ dính REFERENCE_REJECTED)"
        ),
    }


def run_l0_l1_detection(
    clip_path: Path,
    clip_id: str,
    brief_id: str,
    out_json: Path,
    frames_dir: Path,
) -> dict[str, Any]:
    """Invoke Day 3 run_eval.py in single-clip mode without modifying challenge 3/."""
    out_json.parent.mkdir(parents=True, exist_ok=True)
    frames_dir.mkdir(parents=True, exist_ok=True)
    cmd = [
        str(VENV_PYTHON),
        "-B",
        str(RUN_EVAL_PY),
        "--brief-suite",
        str(BRIEF_SUITE_JSON),
        "--eval-config",
        str(EVAL_CONFIG_JSON),
        "--clip",
        str(clip_path),
        "--clip-id",
        clip_id,
        "--brief-id",
        brief_id,
        "--out-json",
        str(out_json),
        "--frames-dir",
        str(frames_dir),
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        raise RuntimeError(
            f"run_eval.py failed (rc={proc.returncode}): {proc.stderr[-800:] or proc.stdout[-800:]}"
        )
    data = json.loads(out_json.read_text(encoding="utf-8"))
    if "clips" in data and data["clips"]:
        return data["clips"][0]
    return data


@dataclass
class DetectionReport:
    clip_id: str
    brief_id: str
    clip_path: str
    l0_status: str
    l1_status: str
    l2_status: str
    machine_decision: str
    publish_ready: bool
    blocking_codes: list[str] = field(default_factory=list)
    warn_codes: list[str] = field(default_factory=list)
    preflight_checks: list[dict[str, Any]] = field(default_factory=list)
    metrics_summary: dict[str, Any] = field(default_factory=dict)
    l2_evidence: list[dict[str, Any]] = field(default_factory=list)
    l2_summary_vi: str | None = None

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


def extract_metrics_summary(eval_clip: dict[str, Any]) -> dict[str, Any]:
    l0m = (eval_clip.get("l0") or {}).get("metrics") or {}
    l1m = (eval_clip.get("l1") or {}).get("metrics") or {}
    sz = l1m.get("safe_zone") or {}
    logo = l1m.get("logo") or {}
    pal = l1m.get("palette") or {}
    temp = l1m.get("temporal") or {}
    wm = l1m.get("watermark") or {}
    ac = l0m.get("audio_content") or {}
    return {
        "width": l0m.get("width"),
        "height": l0m.get("height"),
        "fps": l0m.get("fps"),
        "duration_sec": l0m.get("duration_sec"),
        "aspect_ratio": l0m.get("target_aspect_ratio"),
        "video_codec": l0m.get("video_codec"),
        "has_audio_stream": l0m.get("has_audio_stream"),
        "integrated_lufs": l0m.get("integrated_lufs"),
        "true_peak_dbtp": l0m.get("true_peak_dbtp"),
        "loudness_range_lu": l0m.get("loudness_range_lu"),
        "audio_noise_bed_flag": ac.get("is_noise_bed") if isinstance(ac, dict) else None,
        "hud_overlay_px": sz.get("hud_overlay_px"),
        "hud_overlay_ratio": sz.get("hud_overlay_ratio"),
        "logo_in_hud": sz.get("detected_logo_in_hud"),
        "logo_detected": logo.get("logo_detected"),
        "logo_ncc_max": logo.get("logo_ncc_max"),
        "logo_color_de2000": logo.get("logo_color_de2000"),
        "material_aware_de2000": pal.get("material_aware_median_delta_e2000"),
        "off_brand_chroma_ratio": pal.get("off_brand_chroma_ratio"),
        "watermark_detected": wm.get("watermark_detected") if isinstance(wm, dict) else None,
        "max_mid_freeze_sec": temp.get("max_mid_clip_freeze_sec") if isinstance(temp, dict) else None,
    }


def build_detection_report(
    eval_clip: dict[str, Any],
    l2_result: dict[str, Any] | None = None,
    preflight_checks: list[dict[str, Any]] | None = None,
) -> DetectionReport:
    preflight_checks = preflight_checks or []
    l0 = eval_clip.get("l0") or {}
    l1 = eval_clip.get("l1") or {}
    l0_status = l0.get("status", "UNKNOWN")
    l1_status = l1.get("status", "UNKNOWN")

    blocking: list[str] = []
    warns: list[str] = []

    for pf in preflight_checks:
        if not pf.get("ok") and pf.get("defect_code"):
            blocking.append(pf["defect_code"])

    for grp in (l0, l1):
        for chk in grp.get("checks", []):
            code = chk.get("code")
            st = chk.get("status")
            if not code:
                continue
            if st == "FAIL":
                blocking.append(code)
            elif st == "WARN":
                warns.append(code)

    l2_status = "NOT_RUN"
    l2_evidence: list[dict[str, Any]] = []
    l2_summary_vi: str | None = None
    l2_verdict = None
    if l2_result:
        l2_verdict = l2_result.get("verdict")
        l2_codes = list(l2_result.get("defect_codes") or [])
        l2_evidence = list(l2_result.get("timestamped_evidence") or [])
        l2_summary_vi = l2_result.get("summary_vi")
        if l2_verdict == "Ship" and not l2_codes:
            l2_status = "PASS"
        elif l2_verdict == "Reject":
            l2_status = "FAIL"
        else:
            l2_status = "FAIL" if l2_codes else "WARN"
        for code in l2_codes:
            if code not in blocking:
                blocking.append(code)

    # Deduplicate while preserving order
    blocking = list(dict.fromkeys(blocking))
    warns = list(dict.fromkeys(w for w in warns if w not in blocking))

    # Separate preflight asset checks from rendered video checks when deciding video publishability
    video_blocking = [c for c in blocking if not c.startswith("ASSET_")]
    reject_codes = {
        "L1_CORNER_WATERMARK",
        "L1_TEMPORAL_FREEZE",
        "L2_CAUSAL_PHYSICS_FAIL",
        "L2_3D_INTERPENETRATION",
        "L2_AUDIO_VISUAL_SLOP",
    }
    if any(c in reject_codes for c in video_blocking) or l2_verdict == "Reject":
        decision = "Reject"
    elif video_blocking:
        decision = "Fix"
    elif l2_verdict == "Fix":
        decision = "Fix"
    else:
        decision = "Ship"

    publish_ready = (decision == "Ship") and not video_blocking

    return DetectionReport(
        clip_id=eval_clip.get("clip_id", ""),
        brief_id=eval_clip.get("brief_id", ""),
        clip_path=eval_clip.get("file_path", ""),
        l0_status=l0_status,
        l1_status=l1_status,
        l2_status=l2_status,
        machine_decision=decision,
        publish_ready=publish_ready,
        blocking_codes=blocking,
        warn_codes=warns,
        preflight_checks=preflight_checks,
        metrics_summary=extract_metrics_summary(eval_clip),
        l2_evidence=l2_evidence,
        l2_summary_vi=l2_summary_vi,
    )
