import json
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
IMG_PATH = ROOT / "tools" / "asset" / "niku.png"
OUT_JS = ROOT / "portrait-data.js"

COLS = 280
ROWS = 126
AURA_RADIUS = 22

R_HAIR = 1
R_FACE = 2
R_EYE_L = 3
R_EYE_R = 4
R_BODY = 7
R_AURA = 8
R_NECK = 9

FACE_CENTER = (0.53, 0.41)
FACE_OVAL = (0.565, 0.335, 0.16, 0.205, 0.38)
RAMP = " .,:;-~=+*!?#%@08&$"

# Commented out for closed-eye portrait; uncomment and tune coordinates for open-eye images.
# EYE_L = {"cx": 0.53, "cy": 0.24, "rx": 0.035, "ry": 0.014, "tilt": 0.0}
# EYE_R = {"cx": 0.63, "cy": 0.28, "rx": 0.035, "ry": 0.014, "tilt": 0.0}
#
# def eye_local_coords(x, y, eye):
#     dx = x - eye["cx"]
#     dy = y - eye["cy"]
#     ct, st = math.cos(eye["tilt"]), math.sin(eye["tilt"])
#     u = (dx * ct + dy * st) / eye["rx"]
#     v = (-dx * st + dy * ct) / eye["ry"]
#     if abs(u) >= 1.0:
#         return None
#     max_v = (1.0 - u * u) ** 0.70
#     return (u, v / (max_v + 1e-6), max_v) if abs(v) <= max_v else None


def hash01(value):
    seed = math.sin(value * 127.1 + 311.7) * 43758.5453123
    return seed - math.floor(seed)


def smoothstep(edge0, edge1, value):
    t = min(1.0, max(0.0, (value - edge0) / (edge1 - edge0)))
    return t * t * (3.0 - 2.0 * t)


def inside_tilted_face(nx, ny):
    cx, cy, rx, ry, angle = FACE_OVAL
    dx, dy = nx - cx, ny - cy
    ct, st = math.cos(angle), math.sin(angle)
    u = (dx * ct + dy * st) / rx
    v = (-dx * st + dy * ct) / ry
    return u * u + v * v <= 1.0


def classify_region(nx, ny, raw_v):
    face_oval = inside_tilted_face(nx, ny)
    head_axis = 0.55 + 0.20 * (ny - 0.30)
    head_u = (nx - head_axis) / 0.30
    head_v = (ny - 0.32) / 0.43
    head_mask = 0.04 <= ny <= 0.70 and head_u * head_u + head_v * head_v <= 1.0

    body_axis = 0.53 + 0.04 * (ny - 0.62)
    body_half_width = 0.18 + 0.19 * smoothstep(0.48, 0.70, ny)
    body_mask = ny >= 0.48 and abs(nx - body_axis) <= body_half_width

    neck_axis = 0.565 + 0.08 * (ny - 0.50)
    neck_half_width = 0.075 + 0.025 * smoothstep(0.46, 0.60, ny)
    neck_mask = 0.46 <= ny <= 0.61 and abs(nx - neck_axis) <= neck_half_width

    crown_hair = ny <= 0.44 and head_mask
    left_cascade_center = 0.41 - 0.20 * (ny - 0.35)
    left_cascade_width = 0.07 - 0.025 * smoothstep(0.35, 0.55, ny)
    left_cascade = (
        0.32 <= ny <= 0.56
        and abs(nx - left_cascade_center) <= left_cascade_width
    )
    right_cascade_center = 0.70 + 0.17 * (ny - 0.35)
    right_cascade_width = 0.07 - 0.025 * smoothstep(0.35, 0.54, ny)
    right_cascade = (
        0.32 <= ny <= 0.55
        and abs(nx - right_cascade_center) <= right_cascade_width
    )

    if face_oval and head_mask and raw_v > 14:
        return R_FACE
    if neck_mask and raw_v > 7:
        return R_NECK
    if (
        not face_oval
        and (crown_hair or left_cascade or right_cascade)
        and raw_v > 22
    ):
        return R_HAIR
    if body_mask and raw_v > 20:
        return R_BODY
    return 0


def main():
    if not IMG_PATH.is_file():
        raise FileNotFoundError(f"Portrait source image not found: {IMG_PATH}")

    with Image.open(IMG_PATH) as source:
        image = source.convert("L")
    width, height = image.size
    cell_w = width / COLS
    cell_h = height / ROWS
    smooth = image.filter(ImageFilter.GaussianBlur(radius=1.2))
    raw_arr = np.asarray(image, dtype=np.float32)
    smooth_arr = np.asarray(smooth, dtype=np.float32)

    region_map = np.zeros((ROWS, COLS), dtype=np.uint8)
    luma_map = np.zeros((ROWS, COLS), dtype=np.float32)
    for row in range(ROWS):
        y0 = int(row * cell_h)
        y1 = max(y0 + 1, int((row + 1) * cell_h))
        ny = (row + 0.5) / ROWS
        for col in range(COLS):
            x0 = int(col * cell_w)
            x1 = max(x0 + 1, int((col + 1) * cell_w))
            nx = (col + 0.5) / COLS
            pixels = raw_arr[y0:y1, x0:x1]
            raw_v = (
                0.50 * smooth_arr[y0:y1, x0:x1].mean()
                + 0.35 * pixels.mean()
                + 0.15 * np.percentile(pixels, 90)
            )
            luma_map[row, col] = raw_v
            region_map[row, col] = classify_region(nx, ny, raw_v)

    aura_distance = np.full((ROWS, COLS), AURA_RADIUS + 1, dtype=np.float32)
    for dy in range(-AURA_RADIUS, AURA_RADIUS + 1):
        for dx in range(-AURA_RADIUS, AURA_RADIUS + 1):
            distance = math.hypot(dx, dy)
            if distance > AURA_RADIUS:
                continue
            dst_y = slice(max(0, -dy), min(ROWS, ROWS - dy))
            src_y = slice(max(0, dy), min(ROWS, ROWS + dy))
            dst_x = slice(max(0, -dx), min(COLS, COLS - dx))
            src_x = slice(max(0, dx), min(COLS, COLS + dx))
            target = aura_distance[dst_y, dst_x]
            source_occupied = region_map[src_y, src_x] != 0
            np.minimum(target, distance, out=target, where=source_occupied)

    cells = []
    region_counts = {
        R_HAIR: 0,
        R_FACE: 0,
        R_EYE_L: 0,
        R_EYE_R: 0,
        R_BODY: 0,
        R_AURA: 0,
        R_NECK: 0,
    }

    for row in range(ROWS):
        ny = (row + 0.5) / ROWS
        for col in range(COLS):
            nx = (col + 0.5) / COLS
            raw_v = float(luma_map[row, col])
            region = int(region_map[row, col])

            if region == 0:
                distance = float(aura_distance[row, col])
                source_aura = raw_v > 14 and distance <= AURA_RADIUS
                if distance > AURA_RADIUS and not source_aura:
                    continue
                noise = hash01(row * COLS + col)
                distance_fade = math.exp(-distance / 11.0)
                source_fade = min(0.78, raw_v / 255.0 * 0.72) if source_aura else 0.0
                fade = max(distance_fade, source_fade)
                if noise > 0.68 * math.exp(-distance / 11.0):
                    continue
                lum = int(28 + 115 * fade * (0.55 + 0.45 * noise))
                idx = min(7, 1 + int(noise * 7))
                cells.append([
                    col, row, idx, lum, R_AURA, int(round(fade * 100)), 0, 0, 0, 0
                ])
                region_counts[R_AURA] += 1
                continue

            if region == R_HAIR:
                v = min(255.0, (max(0.0, raw_v - 4.0) / 251.0) ** 0.78 * 255.0)
                threshold = 7.0
                crown_hair = ny <= 0.44 and (
                    ((nx - (0.55 + 0.20 * (ny - 0.30))) / 0.30) ** 2
                    + ((ny - 0.32) / 0.43) ** 2 <= 1.0
                )
                hz = 0 if crown_hair else (1 if nx < 0.55 + 0.20 * (ny - 0.30) else 2)
                hw = 0.12 + 0.20 * smoothstep(0.18, 0.50, ny) if hz == 0 else (
                    0.16 + 0.68 * smoothstep(0.20, 0.68, ny)
                )
                hs = int((nx * 19.0 + ny * 11.0) % 16)
                if hz == 0:
                    neighbor = (row - 1, col)
                elif hz == 1:
                    neighbor = (row, col - 1)
                else:
                    neighbor = (row, col + 1)
                nr, nc = neighbor
                edge = int(
                    nr < 0 or nr >= ROWS or nc < 0 or nc >= COLS
                    or region_map[nr, nc] != R_HAIR
                )
            elif region == R_FACE:
                v = min(255.0, max(0.0, (raw_v - 18.0) * 1.28))
                threshold = 9.0
                hw, hs, hz, edge = 0.0, 0, 0, 0
            elif region == R_NECK:
                v = min(255.0, max(0.0, (raw_v - 8.0) * 1.42))
                threshold = 5.0
                hw, hs, hz, edge = 0.0, 0, 0, 0
            else:
                v = min(255.0, max(0.0, (raw_v - 14.0) * 1.55))
                threshold = 8.0
                hw, hs, hz, edge = 0.0, 0, 0, 0

            if v < threshold:
                continue

            idx = 0 if v < 10 else min(
                len(RAMP) - 1,
                max(1, int((v / 255.0) ** 0.90 * (len(RAMP) - 1))),
            )
            lum = int(min(255.0, 0.0 if v < 10 else 50.0 + v * 0.82))
            cells.append([
                col, row, idx, lum, region, int(round(hw * 100)), hs, hz, edge, 0
            ])
            region_counts[region] += 1

    payload = {
        "cols": COLS,
        "rows": ROWS,
        "srcW": width,
        "srcH": height,
        "source": IMG_PATH.relative_to(ROOT).as_posix(),
        "ramp": RAMP,
        "faceCenter": list(FACE_CENTER),
        "cells": cells,
    }

    with OUT_JS.open("w", encoding="utf-8", newline="\n") as output:
        output.write("// Auto-generated from tools/asset/niku.png\n")
        output.write("window.PORTRAIT_DATA = ")
        json.dump(payload, output, separators=(",", ":"))
        output.write(";\n")

    print(f"Source: {IMG_PATH.relative_to(ROOT)} ({width}x{height})")
    print(f"Grid: {COLS}x{ROWS}; exported cells: {len(cells)}")
    print(f"Region breakdown: {region_counts}")
    print(f"Generated: {OUT_JS.relative_to(ROOT)} ({OUT_JS.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
