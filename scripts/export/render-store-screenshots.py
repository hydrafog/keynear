#!/usr/bin/env python3
"""Render 1080x1920 light-mode F-Droid store screenshots on silky monochromatic mesh gradients."""

from __future__ import annotations

import base64
import pathlib
import subprocess
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
SCREENSHOTS = ROOT / "design" / "website" / "public" / "screenshots"
OUT_DIR = ROOT / "fastlane" / "metadata" / "android" / "en-US" / "images" / "phoneScreenshots"


def hex_to_rgba(hex_color: str, alpha: float) -> str:
    clean = hex_color.lstrip("#")
    r = int(clean[0:2], 16)
    g = int(clean[2:4], 16)
    b = int(clean[4:6], 16)
    return f"rgba({r}, {g}, {b}, {alpha})"


def build_mesh_background(points: list[dict]) -> str:
    layers = []
    for pt in points:
        s = pt["spread"]
        c = pt["color"]
        layers.append(
            f"radial-gradient(circle at {pt['x']}% {pt['y']}%, "
            f"{hex_to_rgba(c, 0.92)} 0%, "
            f"{hex_to_rgba(c, 0.62)} {round(s * 0.32)}%, "
            f"{hex_to_rgba(c, 0.24)} {round(s * 0.65)}%, "
            f"{hex_to_rgba(c, 0.0)} {s}%)"
        )
    return ", ".join(layers)


# Monochromatic silky mesh gradients (5 overlapping cubic-eased radial points + blur layer),
# paired with updated light-mode prototype screenshots and one Keynear accent per shot.
SHOTS = [
    {
        "filename": "1.png",
        "source": "receive-light.png",
        "accent_name": "cyan",
        "accent_hex": "#4ABBD5",
        "target_hue": None,  # Keep native Keynear cyan
        "target_sat_scale": 1.0,
        "mesh_base": "#083344",
        "mesh_points": [
            {"x": 14, "y": 18, "color": "#22d3ee", "spread": 88},
            {"x": 84, "y": 20, "color": "#0891b2", "spread": 86},
            {"x": 76, "y": 84, "color": "#67e8f9", "spread": 84},
            {"x": 20, "y": 80, "color": "#0e7490", "spread": 90},
            {"x": 50, "y": 48, "color": "#06b6d4", "spread": 84},
        ],
    },
    {
        "filename": "2.png",
        "source": "send-light.png",
        "accent_name": "green",
        "accent_hex": "#6AC380",
        "target_hue": 148.0,
        "target_sat_scale": 0.80,
        "mesh_base": "#064e3b",
        "mesh_points": [
            {"x": 18, "y": 22, "color": "#34d399", "spread": 88},
            {"x": 82, "y": 18, "color": "#059669", "spread": 86},
            {"x": 75, "y": 84, "color": "#6ee7b7", "spread": 82},
            {"x": 22, "y": 80, "color": "#047857", "spread": 90},
            {"x": 50, "y": 48, "color": "#10b981", "spread": 84},
        ],
    },
    {
        "filename": "3.png",
        "source": "settings-light.png",
        "accent_name": "amber",
        "accent_hex": "#E79750",
        "target_hue": 25.0,
        "target_sat_scale": 1.08,
        "mesh_base": "#7c2d12",
        "mesh_points": [
            {"x": 14, "y": 18, "color": "#fb923c", "spread": 88},
            {"x": 84, "y": 20, "color": "#ea580c", "spread": 86},
            {"x": 76, "y": 84, "color": "#fdba74", "spread": 84},
            {"x": 20, "y": 80, "color": "#c2410c", "spread": 90},
            {"x": 50, "y": 48, "color": "#f97316", "spread": 82},
        ],
    },
]

HTML_TEMPLATE = """<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    position: relative;
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    background-color: {mesh_base};
    display: flex;
    align-items: center;
    justify-content: center;
  }}
  .mesh-layer {{
    position: absolute;
    inset: -18%;
    width: 136%;
    height: 136%;
    background-color: {mesh_base};
    background-image: {mesh_bg};
    filter: blur(36px) saturate(1.08);
    transform: translateZ(0);
    z-index: 0;
  }}
  .device {{
    position: relative;
    z-index: 2;
    width: 893px;
    height: 1832px;
    padding: 24px;
    border-radius: 74px;
    background: #060606;
    box-shadow: none;
  }}
  .screen {{
    width: 100%;
    height: 100%;
    border-radius: 52px;
    overflow: hidden;
    background: #F4F8FA;
  }}
  canvas {{
    width: 100%;
    height: 100%;
    display: block;
  }}
</style>
</head>
<body>
  <div class="mesh-layer"></div>
  <div class="device">
    <div class="screen">
      <canvas id="screen" width="1080" height="2280"></canvas>
    </div>
  </div>
  <script>
    const SRC_URI = "{screen_uri}";
    const TARGET_HUE = {target_hue_js};
    const SAT_SCALE = {target_sat_scale};

    function rgbToHsl(r, g, b) {{
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      const l = (max + min) / 2;
      const d = max - min;
      if (d === 0) return [0, 0, l, 0];
      const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      let h;
      switch (max) {{
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) * 60; break;
        case g: h = ((b - r) / d + 2) * 60; break;
        default: h = ((r - g) / d + 4) * 60; break;
      }}
      return [h, s, l, d];
    }}

    function hslToRgb(h, s, l) {{
      const c = (1 - Math.abs(2 * l - 1)) * s;
      const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
      const m = l - c / 2;
      let r = 0, g = 0, b = 0;
      if (h < 60) [r, g, b] = [c, x, 0];
      else if (h < 120) [r, g, b] = [x, c, 0];
      else if (h < 180) [r, g, b] = [0, c, x];
      else if (h < 240) [r, g, b] = [0, x, c];
      else if (h < 300) [r, g, b] = [x, 0, c];
      else [r, g, b] = [c, 0, x];
      return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
    }}

    const img = new Image();
    img.onload = () => {{
      const canvas = document.getElementById("screen");
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      if (TARGET_HUE !== null) {{
        const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = frame.data;
        for (let i = 0; i < data.length; i += 4) {{
          const r = data[i] / 255;
          const g = data[i + 1] / 255;
          const b = data[i + 2] / 255;
          const [h, s, l, chroma] = rgbToHsl(r, g, b);
          // Only remap cyan accent pixels; keep light neutral surfaces and dark text untouched.
          if (h >= 165 && h <= 220 && chroma > 0.07) {{
            const w = Math.min(1, Math.max(0, (chroma - 0.07) / 0.08));
            const newS = Math.min(1, s * SAT_SCALE);
            const [nr, ng, nb] = hslToRgb(TARGET_HUE, newS, l);
            data[i] = Math.round(data[i] * (1 - w) + nr * w);
            data[i + 1] = Math.round(data[i + 1] * (1 - w) + ng * w);
            data[i + 2] = Math.round(data[i + 2] * (1 - w) + nb * w);
          }}
        }}
        ctx.putImageData(frame, 0, 0);
      }}
      document.documentElement.dataset.ready = "true";
    }};
    img.src = SRC_URI;
  </script>
</body>
</html>
"""


def data_uri(path: pathlib.Path) -> str:
    b64 = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:image/png;base64,{b64}"


def render_shot(shot: dict) -> pathlib.Path:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / shot["filename"]
    html = HTML_TEMPLATE.format(
        mesh_base=shot["mesh_base"],
        mesh_bg=build_mesh_background(shot["mesh_points"]),
        screen_uri=data_uri(SCREENSHOTS / shot["source"]),
        target_hue_js="null" if shot["target_hue"] is None else f"{shot['target_hue']}",
        target_sat_scale=shot["target_sat_scale"],
    )
    with tempfile.TemporaryDirectory() as tmp:
        html_path = pathlib.Path(tmp) / f"{shot['filename']}.html"
        html_path.write_text(html, encoding="utf-8")
        subprocess.run(
            [
                "google-chrome",
                "--headless=new",
                f"--user-data-dir={tmp}/profile",
                "--no-sandbox",
                "--disable-gpu",
                "--hide-scrollbars",
                "--virtual-time-budget=2000",
                "--force-device-scale-factor=2",
                "--window-size=1080,1920",
                f"--screenshot={out_path}",
                html_path.as_uri(),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
    subprocess.run(
        [
            "magick",
            str(out_path),
            "-filter",
            "Lanczos",
            "-resize",
            "1080x1920",
            "-strip",
            str(out_path),
        ],
        check=True,
    )
    print(f"rendered {out_path.relative_to(ROOT)} (light, accent={shot['accent_name']} {shot['accent_hex']})")
    return out_path


def main() -> None:
    for shot in SHOTS:
        render_shot(shot)


if __name__ == "__main__":
    main()
