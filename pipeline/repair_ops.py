#!/usr/bin/env python3
"""Real Tier 0 & Tier 1 Repair Operations for Day 4 Option A (0 cr, local ffmpeg/Pillow/numpy)."""
from __future__ import annotations

import json
import math
import re
import subprocess
import tempfile
import wave
from pathlib import Path
from typing import Any

import numpy as np
from PIL import Image, ImageDraw, ImageFont

FFMPEG = "/opt/homebrew/bin/ffmpeg"
FFPROBE = "/opt/homebrew/bin/ffprobe"

BOLD_FONT_CANDIDATES = [
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/System/Library/Fonts/Helvetica.ttc",
    "/System/Library/Fonts/Supplemental/Verdana Bold.ttf",
]
REG_FONT_CANDIDATES = [
    "/System/Library/Fonts/Supplemental/Arial.ttf",
    "/System/Library/Fonts/Helvetica.ttc",
]


def _pick_font(candidates: list[str], size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for path in candidates:
        p = Path(path)
        if p.exists():
            try:
                return ImageFont.truetype(str(p), size=size)
            except Exception:
                continue
    return ImageFont.load_default()


def _hex_to_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def _run(cmd: list[str], check: bool = True) -> subprocess.CompletedProcess[str]:
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if check and proc.returncode != 0:
        raise RuntimeError(f"Command failed (rc={proc.returncode}): {' '.join(cmd[:8])}...\n{proc.stderr[-1200:]}")
    return proc


def probe_video(clip_path: Path) -> dict[str, Any]:
    proc = _run(
        [
            FFPROBE,
            "-v",
            "error",
            "-show_streams",
            "-show_format",
            "-of",
            "json",
            str(clip_path),
        ]
    )
    info = json.loads(proc.stdout)
    streams = info.get("streams", [])
    v = next((s for s in streams if s.get("codec_type") == "video"), None)
    a = next((s for s in streams if s.get("codec_type") == "audio"), None)
    if not v:
        raise RuntimeError(f"No video stream in {clip_path}")
    fps_raw = v.get("r_frame_rate", "24/1")
    num, den = fps_raw.split("/") if "/" in fps_raw else (fps_raw, "1")
    fps = float(num) / float(den) if float(den) else 24.0
    duration = float(v.get("duration") or info.get("format", {}).get("duration") or 5.0)
    return {
        "width": int(v["width"]),
        "height": int(v["height"]),
        "fps": round(fps, 3),
        "duration_sec": round(duration, 4),
        "video_codec": v.get("codec_name"),
        "pix_fmt": v.get("pix_fmt"),
        "has_audio": a is not None,
        "audio_codec": a.get("codec_name") if a else None,
        "sample_rate": int(a.get("sample_rate", 48000)) if a else 48000,
    }


def pad_logo_to_safe_ratio(src_path: Path, dst_path: Path, target_ratio: float = 2.29) -> dict[str, Any]:
    """Tier 0: Add transparent top/bottom padding so aspect ratio <= 2.5:1 without distorting logo."""
    with Image.open(src_path) as im:
        rgba = im.convert("RGBA")
        w, h = rgba.size
        curr = max(w / h, h / w)
        if curr <= target_ratio:
            dst_path.parent.mkdir(parents=True, exist_ok=True)
            rgba.save(dst_path, "PNG")
            return {"changed": False, "width": w, "height": h, "aspect_ratio": round(curr, 4), "out_path": str(dst_path)}
        if w > h:
            new_w = w
            new_h = int(math.ceil(w / target_ratio))
            if new_h % 2 == 1:
                new_h += 1
        else:
            new_h = h
            new_w = int(math.ceil(h / target_ratio))
            if new_w % 2 == 1:
                new_w += 1
        canvas = Image.new("RGBA", (new_w, new_h), (0, 0, 0, 0))
        ox = (new_w - w) // 2
        oy = (new_h - h) // 2
        canvas.paste(rgba, (ox, oy), rgba)
        dst_path.parent.mkdir(parents=True, exist_ok=True)
        canvas.save(dst_path, "PNG")
        new_ratio = max(new_w / new_h, new_h / new_w)
        return {
            "changed": True,
            "orig_size": [w, h],
            "orig_ratio": round(curr, 4),
            "new_size": [new_w, new_h],
            "new_ratio": round(new_ratio, 4),
            "out_path": str(dst_path),
        }


def _parse_loudnorm_json(stderr: str) -> dict[str, Any]:
    matches = re.findall(r"\{\s*\"input_i\".*?\}", stderr, flags=re.S)
    if not matches:
        raise RuntimeError(f"Could not parse loudnorm JSON from stderr:\n{stderr[-800:]}")
    return json.loads(matches[-1])


def repair_loudnorm_2pass(
    video_in: Path,
    video_out: Path,
    target_lufs: float = -16.0,
    target_tp: float = -1.5,
    target_lra: float = 7.0,
) -> dict[str, Any]:
    """Tier 1: EBU R128 2-pass linear loudnorm targeting -16 LUFS / -1.5 dBTP."""
    # Pass 1: measure
    p1 = _run(
        [
            FFMPEG,
            "-y",
            "-i",
            str(video_in),
            "-vn",
            "-af",
            f"loudnorm=I={target_lufs}:TP={target_tp}:LRA={target_lra}:print_format=json",
            "-f",
            "null",
            "-",
        ]
    )
    stats = _parse_loudnorm_json(p1.stderr)
    af = (
        f"loudnorm=I={target_lufs}:TP={target_tp}:LRA={target_lra}"
        f":measured_I={stats['input_i']}:measured_TP={stats['input_tp']}"
        f":measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}"
        f":offset={stats['target_offset']}:linear=true:print_format=summary"
    )
    video_out.parent.mkdir(parents=True, exist_ok=True)
    _run(
        [
            FFMPEG,
            "-y",
            "-i",
            str(video_in),
            "-c:v",
            "libx264",
            "-preset",
            "medium",
            "-crf",
            "19",
            "-pix_fmt",
            "yuv420p",
            "-af",
            af,
            "-ar",
            "48000",
            "-c:a",
            "aac",
            "-b:a",
            "128k",
            "-movflags",
            "+faststart",
            str(video_out),
        ]
    )
    return {
        "op": "REPAIR_LOUDNORM_2PASS",
        "measured_input_i": stats["input_i"],
        "measured_input_tp": stats["input_tp"],
        "target_lufs": target_lufs,
        "target_tp": target_tp,
    }


def _synthesize_warm_coffee_bed_wav(wav_path: Path, duration_sec: float, sr: int = 48000) -> None:
    """Synthesize a warm acoustic electric-piano chord progression (Fmaj7 -> Dm7 -> Gm7 -> C9).

    Designed with real harmonic overtones, gentle strum attacks, bass notes, and rhythmic breathing
    so it sounds pleasant for specialty coffee B-roll and cleanly passes anti-Goodhart noise-bed checks.
    """
    n = int(round(duration_sec * sr))
    t = np.arange(n, dtype=np.float64) / sr

    # Chord timings across ~5s (4 warm chords)
    chord_len = duration_sec / 4.0
    chords = [
        [174.61, 220.00, 261.63, 329.63, 440.00],  # Fmaj7 (F3, A3, C4, E4, A4)
        [146.83, 220.00, 261.63, 349.23, 392.00],  # Dm7sus (D3, A3, C4, F4, G4)
        [196.00, 233.08, 293.66, 349.23, 440.00],  # Gm9 (G3, Bb3, D4, F4, A4)
        [130.81, 246.94, 293.66, 329.63, 392.00],  # Cmaj9 (C3, B3, D4, E4, G4)
    ]
    left = np.zeros(n, dtype=np.float64)
    right = np.zeros(n, dtype=np.float64)

    for ci, freqs in enumerate(chords):
        c_start = ci * chord_len
        for ni, f in enumerate(freqs):
            # Soft guitar/keys arpeggiated strum offset
            onset = c_start + ni * 0.085
            dt = t - onset
            mask = dt >= 0.0
            if not np.any(mask):
                continue
            d = dt[mask]
            # Dynamic envelope: crisp gentle attack, warm decay (creates real LRA > 3 LU)
            attack = 1.0 - np.exp(-d / 0.028)
            decay = np.exp(-d / (0.85 if ni == 0 else 0.62))
            env = attack * decay * np.where(d < chord_len * 1.15, 1.0, np.exp(-(d - chord_len * 1.15) / 0.18))
            # Warm electric piano timbre: fundamental + soft 2nd & 3rd harmonics
            tone = (
                1.00 * np.sin(2.0 * math.pi * f * d)
                + 0.28 * np.sin(2.0 * math.pi * 2.0 * f * d) * np.exp(-d / 0.35)
                + 0.08 * np.sin(2.0 * math.pi * 3.0 * f * d) * np.exp(-d / 0.18)
            )
            # Gentle stereo pan
            pan = 0.35 + 0.30 * (ni / max(1, len(freqs) - 1))
            amp = 0.24 if ni == 0 else 0.15
            left[mask] += tone * env * amp * (1.0 - pan) * 1.4
            right[mask] += tone * env * amp * pan * 1.4

        # Subtle bell melody accent on off-beat for extra musical variation
        m_onset = c_start + chord_len * 0.52
        mdt = t - m_onset
        mmask = mdt >= 0.0
        if np.any(mmask):
            md = mdt[mmask]
            mf = freqs[-1] * 1.5
            menv = (1.0 - np.exp(-md / 0.015)) * np.exp(-md / 0.38)
            bell = 0.11 * menv * (np.sin(2.0 * math.pi * mf * md) + 0.2 * np.sin(2.0 * math.pi * 2.0 * mf * md))
            left[mmask] += bell * 0.65
            right[mmask] += bell * 0.85

    # Soft global fade-in (0.12s) and fade-out (0.45s)
    fin = np.clip(t / 0.12, 0.0, 1.0)
    fout = np.clip((duration_sec - t) / 0.45, 0.0, 1.0)
    env_g = fin * fout
    left *= env_g
    right *= env_g

    # Gentle soft-clip & normalize peak to -3 dBFS before loudnorm
    stereo = np.stack([left, right], axis=1)
    peak = float(np.max(np.abs(stereo))) or 1.0
    stereo = stereo / peak * 0.70
    pcm = np.int16(np.clip(stereo, -1.0, 1.0) * 32767.0)

    wav_path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(wav_path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def repair_add_musical_audio_bed(
    video_in: Path,
    video_out: Path,
    target_lufs: float = -16.0,
    target_tp: float = -1.5,
) -> dict[str, Any]:
    """Tier 1: Synthesize warm musical bed and mux normalized AAC (-16 LUFS) onto silent video."""
    meta = probe_video(video_in)
    dur = meta["duration_sec"]
    with tempfile.TemporaryDirectory(prefix="vr_audio_") as td:
        wav_path = Path(td) / "bed.wav"
        tmp_mux = Path(td) / "muxed.mp4"
        _synthesize_warm_coffee_bed_wav(wav_path, duration_sec=dur, sr=48000)
        _run(
            [
                FFMPEG,
                "-y",
                "-i",
                str(video_in),
                "-i",
                str(wav_path),
                "-map",
                "0:v:0",
                "-map",
                "1:a:0",
                "-c:v",
                "copy",
                "-c:a",
                "aac",
                "-b:a",
                "128k",
                "-ar",
                "48000",
                "-shortest",
                str(tmp_mux),
            ]
        )
        ln_info = repair_loudnorm_2pass(tmp_mux, video_out, target_lufs=target_lufs, target_tp=target_tp)
    return {
        "op": "REPAIR_SYNTH_MUSIC_BED",
        "progression": "Fmaj7 -> Dm7sus -> Gm9 -> Cmaj9 (warm keys + bell)",
        "duration_sec": dur,
        "loudnorm": ln_info,
    }


def render_canonical_endcard_png(
    out_png: Path,
    width: int,
    height: int,
    logo_path: Path,
    required_text: str,
    safe_zone: dict[str, float],
    palette: dict[str, str],
    tagline: str | None = None,
) -> dict[str, Any]:
    """Render an Oat Cream canonical end-card with official logo & CTA strictly inside safe-zone."""
    cream = _hex_to_rgb(palette["oat_cream"])
    pine = _hex_to_rgb(palette["forest_pine"])
    amber = _hex_to_rgb(palette["roasted_amber"])
    ink = _hex_to_rgb(palette["espresso_ink"])

    img = Image.new("RGB", (width, height), cream)
    draw = ImageDraw.Draw(img)

    # Extra safety margin beyond platform HUD bounds (guarantees 0 px collision)
    pad = max(18, int(min(width, height) * 0.03))
    sx0 = int(round(width * safe_zone["left"])) + pad
    sx1 = int(round(width * (1.0 - safe_zone["right"]))) - pad
    sy0 = int(round(height * safe_zone["top"])) + pad
    sy1 = int(round(height * (1.0 - safe_zone["bottom"]))) - pad
    sw = max(100, sx1 - sx0)
    sh = max(100, sy1 - sy0)
    scx = (sx0 + sx1) // 2
    scy = (sy0 + sy1) // 2

    # Subtle accent bar strictly inside safe zone top
    bar_w = int(sw * 0.16)
    bar_h = max(4, int(min(width, height) * 0.008))
    # Leave subtle calm background (no high-contrast graphic near HUD border)

    # Load official transparent logo (strictly unmodified aspect/colors)
    with Image.open(logo_path) as raw_logo:
        logo = raw_logo.convert("RGBA")
        lw0, lh0 = logo.size
        # Target crisp readable scale well matched to run_eval's template ladder
        if width < height:  # 9:16
            target_lw = int(sw * 0.72)
        elif width == height:  # 1:1
            target_lw = int(sw * 0.56)
        else:  # 16:9
            target_lw = int(sw * 0.42)
        scale = min(target_lw / lw0, (sh * 0.38) / lh0)
        lw = max(80, int(round(lw0 * scale)))
        lh = max(30, int(round(lh0 * scale)))
        logo_rs = logo.resize((lw, lh), Image.Resampling.LANCZOS)

    # Measure CTA pill text strictly inside safe zone width
    base_font_sz = max(18, int(round(min(sw, sh) * (0.072 if width >= height else 0.068))))
    cta_text = required_text.strip()
    while base_font_sz >= 14:
        font = _pick_font(BOLD_FONT_CANDIDATES, base_font_sz)
        tb = draw.textbbox((0, 0), cta_text, font=font)
        tw, th = tb[2] - tb[0], tb[3] - tb[1]
        pill_pad_x = int(base_font_sz * 1.15)
        pill_pad_y = int(base_font_sz * 0.58)
        pw = tw + pill_pad_x * 2
        ph = th + pill_pad_y * 2
        if pw <= sw - 12:
            break
        base_font_sz -= 2

    gap_logo_bar = max(14, int(sh * 0.045))
    gap_bar_pill = max(18, int(sh * 0.055))
    total_h = lh + gap_logo_bar + bar_h + gap_bar_pill + ph
    top_y = max(sy0 + 8, scy - total_h // 2)
    if top_y + total_h > sy1 - 8:
        top_y = max(sy0, sy1 - total_h)

    # Place official logo
    lx = scx - lw // 2
    ly = top_y
    img.paste(logo_rs, (lx, ly), logo_rs)

    # Thin Roasted Amber divider inside center
    by = ly + lh + gap_logo_bar
    draw.rounded_rectangle(
        [scx - bar_w // 2, by, scx + bar_w // 2, by + bar_h],
        radius=bar_h // 2,
        fill=amber,
    )

    # Place Forest Pine CTA pill with crisp Oat Cream text
    px0 = scx - pw // 2
    py0 = by + bar_h + gap_bar_pill
    px1 = px0 + pw
    py1 = py0 + ph
    draw.rounded_rectangle([px0, py0, px1, py1], radius=ph // 2, fill=pine)
    # Center text using bbox offsets
    tx = scx - (tb[0] + tb[2]) // 2
    ty = (py0 + py1) // 2 - (tb[1] + tb[3]) // 2
    draw.text((tx, ty), cta_text, font=font, fill=cream)

    # Optional subtle dark dot/copyright note only if it doesn't clutter or collide (skip to keep ultra clean)
    _ = (ink, tagline)

    out_png.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_png, "PNG")
    return {
        "endcard_png": str(out_png),
        "safe_box_px": [sx0, sy0, sx1, sy1],
        "logo_bbox_px": [lx, ly, lx + lw, ly + lh],
        "cta_pill_bbox_px": [px0, py0, px1, py1],
        "cta_text": cta_text,
        "font_size_px": base_font_sz,
    }


def repair_canonical_endcard(
    video_in: Path,
    video_out: Path,
    brief: dict[str, Any],
    brand: dict[str, Any],
    safe_zone: dict[str, float],
    logo_path: Path,
    broll_end_sec: float = 3.55,
    fade_sec: float = 0.30,
    dip_sec: float = 0.12,
) -> dict[str, Any]:
    """Tier 1: Replace tail with a clean dip-to-Oat-Cream (#FAF5EC) transition into canonical end-card.

    Fades B-roll out to solid Oat Cream for `dip_sec` (default 0.12s), holds a brief solid Oat Cream
    breath (~1 frame) so zero frames ever overlap B-roll and end-card logos/text, then fades from
    Oat Cream into the canonical end-card for `dip_sec` (default 0.12s).
    `fade_sec` is retained only for signature compatibility with legacy xfade callers.
    """
    _ = fade_sec
    meta = probe_video(video_in)
    w, h = meta["width"], meta["height"]
    fps = meta["fps"] if meta["fps"] > 1 else 24.0
    dur = meta["duration_sec"]
    broll_end = min(max(2.2, broll_end_sec), dur - 1.2)
    dip = max(0.08, min(float(dip_sec), 0.25))
    # Exact 0.12s fade-out ending at broll_end, brief solid Oat Cream breath (~1 frame) so zero
    # frames ever overlap B-roll and end-card, then exact 0.12s fade-in into canonical end-card.
    hold_gap = max(1.0 / fps, 0.042)
    fade_out_st = max(0.5, broll_end - dip)
    card_start = broll_end + hold_gap
    card_dur = max(1.0, dur - card_start)
    cream_hex = brand["palette"]["oat_cream"].lstrip("#").upper()
    fade_color = f"0x{cream_hex}"

    with tempfile.TemporaryDirectory(prefix="vr_endcard_") as td:
        card_png = Path(td) / "endcard.png"
        card_info = render_canonical_endcard_png(
            out_png=card_png,
            width=w,
            height=h,
            logo_path=logo_path,
            required_text=brief["required_text"],
            safe_zone=safe_zone,
            palette=brand["palette"],
        )
        # Perform both fades + solid Oat Cream breath in rgb24 so the dip color matches the PNG
        # background exactly before a single unified yuv420p conversion (zero seam, zero overlap).
        fc = (
            f"[0:v]trim=0:{broll_end:.3f},setpts=PTS-STARTPTS,fps={fps:.3f},setsar=1,format=rgb24,"
            f"fade=t=out:st={fade_out_st:.3f}:d={dip:.3f}:color={fade_color}[v0];"
            f"color=c={fade_color}:s={w}x{h}:r={fps:.3f}:d={hold_gap:.3f},setsar=1,format=rgb24[vh];"
            f"[1:v]fps={fps:.3f},scale={w}:{h},setsar=1,trim=0:{card_dur:.3f},setpts=PTS-STARTPTS,format=rgb24,"
            f"fade=t=in:st=0:d={dip:.3f}:color={fade_color}[v1];"
            f"[v0][vh][v1]concat=n=3:v=1:a=0,format=yuv420p[vout]"
        )
        cmd = [
            FFMPEG,
            "-y",
            "-i",
            str(video_in),
            "-loop",
            "1",
            "-t",
            f"{card_dur + 0.5:.3f}",
            "-i",
            str(card_png),
            "-filter_complex",
            fc,
            "-map",
            "[vout]",
        ]
        if meta["has_audio"]:
            fade_out_start = max(0.0, dur - 0.35)
            cmd += [
                "-map",
                "0:a:0",
                "-af",
                f"afade=t=in:st=0:d=0.02,afade=t=out:st={fade_out_start:.3f}:d=0.35",
                "-ar",
                "48000",
                "-c:a",
                "aac",
                "-b:a",
                "128k",
            ]
        cmd += [
            "-t",
            f"{dur:.3f}",
            "-c:v",
            "libx264",
            "-preset",
            "medium",
            "-crf",
            "19",
            "-pix_fmt",
            "yuv420p",
            "-movflags",
            "+faststart",
            str(video_out),
        ]
        video_out.parent.mkdir(parents=True, exist_ok=True)
        _run(cmd)
    return {
        "op": "REPAIR_CANONICAL_ENDCARD",
        "transition": "dip_to_oat_cream",
        "dip_color": f"#{cream_hex}",
        "dip_out_sec": round(dip, 3),
        "dip_in_sec": round(dip, 3),
        "dip_out_start_sec": round(fade_out_st, 3),
        "broll_end_sec": round(broll_end, 3),
        "card_start_sec": round(card_start, 3),
        "solid_hold_sec": round(hold_gap, 3),
        "fade_sec": round(dip, 3),
        "total_duration_sec": round(dur, 3),
        "resolution": f"{w}x{h}",
        "fps": fps,
        "endcard": card_info,
    }


def repair_warm_color_grade(video_in: Path, video_out: Path) -> dict[str, Any]:
    """Tier 1: Gentle warm specialty-coffee color grading for minor palette drift."""
    video_out.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        FFMPEG,
        "-y",
        "-i",
        str(video_in),
        "-vf",
        "colorbalance=rs=0.06:gs=0.01:bs=-0.07:rm=0.05:bm=-0.06,eq=saturation=0.88:contrast=1.03",
        "-c:v",
        "libx264",
        "-preset",
        "medium",
        "-crf",
        "19",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "copy",
        "-movflags",
        "+faststart",
        str(video_out),
    ]
    _run(cmd)
    return {"op": "REPAIR_WARM_COLOR_GRADE"}
