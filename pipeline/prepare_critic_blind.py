#!/usr/bin/env python3
"""Prepare a strictly blind 15-clip folder (VID-01..VID-15) for the 8-FPS Video-Native L2 Critic.

Strips container metadata, shuffles clip order deterministically, hides model/version/clip_id,
and NEVER exposes human labels. Saves private mapping in key_private.json (chmod 0600).
"""
from __future__ import annotations

import hashlib
import json
import os
import random
import subprocess
from pathlib import Path

CHALLENGE3_ROOT = Path("/Users/chris/Desktop/documents/uni/ai thuc chien/00 onboard/challenge 3")
CHALLENGE4_ROOT = Path("/Users/chris/Desktop/documents/uni/ai thuc chien/00 onboard/challenge 4")
BLIND_DIR = CHALLENGE4_ROOT / "critic_blind"
FFMPEG = "/opt/homebrew/bin/ffmpeg"
SEED = 20261224


def sha256_file(p: Path) -> str:
    h = hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def main() -> None:
    manifest = json.loads((CHALLENGE3_ROOT / "corpus/manifest.json").read_text(encoding="utf-8"))
    brief_suite = json.loads((CHALLENGE3_ROOT / "brand_kit/brief_suite.json").read_text(encoding="utf-8"))
    brief_lookup = {b["id"]: b for b in brief_suite["briefs"]}
    brief_lookup["LEGACY_16_9"] = {
        "id": "LEGACY_16_9",
        "channel": "YouTube",
        "aspect_ratio": "16:9",
        "product": "Vita Roast Cold Brew / Coffee Campaign (check product & brand fit)",
        "required_text": "ROASTED DAILY (check exact legible copy & official Vita Roast logo)",
    }

    clips = list(manifest["clips"])
    assert len(clips) == 15, f"Expected 15 real clips, got {len(clips)}"

    rng = random.Random(SEED)
    rng.shuffle(clips)

    BLIND_DIR.mkdir(parents=True, exist_ok=True)
    # Clean stale VID-*.mp4
    for old in BLIND_DIR.glob("VID-*.mp4"):
        old.unlink()

    key_rows = []
    brief_map = []
    for idx, c in enumerate(clips, start=1):
        vid_id = f"VID-{idx:02d}"
        src = CHALLENGE3_ROOT / c["file_path"]
        dst = BLIND_DIR / f"{vid_id}.mp4"
        assert src.exists(), f"Missing clip: {src}"

        # Fast metadata-stripped remux (keeps exact video/audio frames intact)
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
            raise RuntimeError(f"ffmpeg remux failed for {src}: {proc.stderr[-600:]}")

        b_info = brief_lookup[c["brief_id"]]
        brief_map.append(
            {
                "vid_id": vid_id,
                "video_path": str(dst),
                "brief_id": c["brief_id"],
                "channel": b_info["channel"],
                "aspect_ratio": b_info["aspect_ratio"],
                "product": b_info["product"],
                "required_text": b_info["required_text"],
            }
        )
        key_rows.append(
            {
                "vid_id": vid_id,
                "clip_id": c["clip_id"],
                "brief_id": c["brief_id"],
                "version": c["version"],
                "src_file": c["file_path"],
                "sha256_blind": sha256_file(dst),
            }
        )

    # Copy official brand logos into critic_blind/ for strict zero-access isolation from challenge 3/
    import shutil
    ref_logo = BLIND_DIR / "ref_vita_roast_logo.png"
    ref_mark = BLIND_DIR / "ref_vita_roast_mark.png"
    shutil.copy2(CHALLENGE3_ROOT / "brand_kit/vita_roast_logo.png", ref_logo)
    shutil.copy2(CHALLENGE3_ROOT / "brand_kit/vita_roast_mark.png", ref_mark)

    brief_map_path = BLIND_DIR / "brief_map.json"
    brief_map_path.write_text(
        json.dumps(
            {
                "schema_version": "1.0.0",
                "brand_reference": {
                    "brand_name": "Vita Roast",
                    "official_logo_path": str(ref_logo),
                    "official_mark_path": str(ref_mark),
                    "palette": brief_suite["brand"]["palette"],
                    "safe_zones": brief_suite["safe_zones"],
                    "audio_required": True,
                },
                "clips": brief_map,
            },
            indent=2,
            ensure_ascii=False,
        ),
        encoding="utf-8",
    )

    key_path = BLIND_DIR / "key_private.json"
    key_path.write_text(
        json.dumps(
            {
                "schema_version": "1.0.0",
                "seed": SEED,
                "warning": "PRIVATE — do NOT share with Critic subagents.",
                "clips": key_rows,
            },
            indent=2,
            ensure_ascii=False,
        ),
        encoding="utf-8",
    )
    os.chmod(key_path, 0o600)

    print(f"Prepared {len(brief_map)} blind clips in {BLIND_DIR}")
    print(f"brief_map: {brief_map_path}")
    print(f"key_private (0600): {key_path}")


if __name__ == "__main__":
    main()
