#!/usr/bin/env python3
"""Render unified 1600x860 light-mode README showcase PNG with seamless cyan->green->amber mesh gradient."""

from __future__ import annotations

import base64
import pathlib
import subprocess
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
SCREENSHOTS = ROOT / "design" / "website" / "public" / "screenshots"
BRAND = ROOT / "assets" / "brand"
OUT_PATH = BRAND / "screenshots-showcase.png"


def hex_to_rgba(hex_color: str, alpha: float) -> str:
    clean = hex_color.lstrip("#")
    r = int(clean[0:2], 16)
    g = int(clean[2:4], 16)
    b = int(clean[4:6], 16)
    return f"rgba({r}, {g}, {b}, {alpha})"


# Continuous monochromatic-to-adjacent mesh ribbon: Cyan (left) -> Emerald (center) -> Tangerine (right)
MESH_POINTS = [
    # Left zone: Cyan / Teal
    {"x": 10, "y": 18, "color": "#22d3ee", "spread": 44},
    {"x": 22, "y": 82, "color": "#0891b2", "spread": 46},
    {"x": 28, "y": 32, "color": "#06b6d4", "spread": 42},
    # Center zone: Emerald Canopy
    {"x": 46, "y": 20, "color": "#34d399", "spread": 46},
    {"x": 52, "y": 54, "color": "#10b981", "spread": 48},
    {"x": 56, "y": 84, "color": "#059669", "spread": 44},
    # Bridge: warm lime-gold between emerald and amber
    {"x": 67, "y": 36, "color": "#84cc16", "spread": 32},
    # Right zone: Solar Tangerine
    {"x": 78, "y": 20, "color": "#fb923c", "spread": 46},
    {"x": 88, "y": 52, "color": "#f97316", "spread": 46},
    {"x": 82, "y": 84, "color": "#ea580c", "spread": 44},
    {"x": 94, "y": 16, "color": "#fdba74", "spread": 38},
]


def build_mesh_background(points: list[dict]) -> str:
    layers = []
    for pt in points:
        s = pt["spread"]
        c = pt["color"]
        layers.append(
            f"radial-gradient(circle at {pt['x']}% {pt['y']}%, "
            f"{hex_to_rgba(c, 0.92)} 0%, "
            f"{hex_to_rgba(c, 0.62)} {round(s * 0.34)}%, "
            f"{hex_to_rgba(c, 0.24)} {round(s * 0.68)}%, "
            f"{hex_to_rgba(c, 0.0)} {s}%)"
        )
    return ", ".join(layers)


HTML_TEMPLATE = """<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: 1600px;
    height: 860px;
    background: transparent;
    overflow: hidden;
  }}
  .banner {{
    position: relative;
    width: 1600px;
    height: 860px;
    border-radius: 32px;
    overflow: hidden;
    background: linear-gradient(90deg, #083344 0%, #064e3b 50%, #7c2d12 100%);
    display: flex;
    align-items: center;
    justify-content: center;
  }}
  .mesh-layer {{
    position: absolute;
    inset: -16%;
    width: 132%;
    height: 132%;
    background-image: {mesh_bg};
    filter: blur(44px) saturate(1.10);
    transform: translateZ(0);
    z-index: 0;
  }}
  .phones {{
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 120px;
  }}
  .phone-slot.left {{
    transform: rotate(-3deg);
  }}
  .phone-slot.center {{
    transform: none;
  }}
  .phone-slot.right {{
    transform: rotate(3deg);
  }}
  .device {{
    width: 368px;
    height: 754px;
    padding: 11px;
    border-radius: 38px;
    background: #060606;
    box-shadow: none;
  }}
  .screen {{
    width: 100%;
    height: 100%;
    border-radius: 28px;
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
  <div class="banner">
    <div class="mesh-layer"></div>
    <div class="phones">
      <div class="phone-slot left">
        <div class="device">
          <div class="screen">
            <canvas id="c-left" width="1080" height="2280"></canvas>
          </div>
        </div>
      </div>
      <div class="phone-slot center">
        <div class="device">
          <div class="screen">
            <canvas id="c-center" width="1080" height="2280"></canvas>
          </div>
        </div>
      </div>
      <div class="phone-slot right">
        <div class="device">
          <div class="screen">
            <canvas id="c-right" width="1080" height="2280"></canvas>
          </div>
        </div>
      </div>
    </div>
  </div>
  <script>
    const ITEMS = [
      {{ id: "c-left", uri: "{left_uri}", hue: null, sat: 1.0 }},
      {{ id: "c-center", uri: "{center_uri}", hue: 148.0, sat: 0.80 }},
      {{ id: "c-right", uri: "{right_uri}", hue: 25.0, sat: 1.08 }},
    ];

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

    ITEMS.forEach((item) => {{
      const img = new Image();
      img.onload = () => {{
        const canvas = document.getElementById(item.id);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        if (item.hue !== null) {{
          const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = frame.data;
          for (let i = 0; i < data.length; i += 4) {{
            const r = data[i] / 255;
            const g = data[i + 1] / 255;
            const b = data[i + 2] / 255;
            const [h, s, l, chroma] = rgbToHsl(r, g, b);
            if (h >= 165 && h <= 220 && chroma > 0.07) {{
              const w = Math.min(1, Math.max(0, (chroma - 0.07) / 0.08));
              const newS = Math.min(1, s * item.sat);
              const [nr, ng, nb] = hslToRgb(item.hue, newS, l);
              data[i] = Math.round(data[i] * (1 - w) + nr * w);
              data[i + 1] = Math.round(data[i + 1] * (1 - w) + ng * w);
              data[i + 2] = Math.round(data[i + 2] * (1 - w) + nb * w);
            }}
          }}
          ctx.putImageData(frame, 0, 0);
        }}
      }};
      img.src = item.uri;
    }});
  </script>
</body>
</html>
"""


def data_uri(path: pathlib.Path) -> str:
    b64 = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:image/png;base64,{b64}"


def main() -> None:
    html = HTML_TEMPLATE.format(
        mesh_bg=build_mesh_background(MESH_POINTS),
        left_uri=data_uri(SCREENSHOTS / "receive-light.png"),
        center_uri=data_uri(SCREENSHOTS / "send-light.png"),
        right_uri=data_uri(SCREENSHOTS / "settings-light.png"),
    )
    with tempfile.TemporaryDirectory() as tmp:
        html_path = pathlib.Path(tmp) / "showcase.html"
        html_path.write_text(html, encoding="utf-8")
        subprocess.run(
            [
                "google-chrome",
                "--headless=new",
                f"--user-data-dir={tmp}/profile",
                "--no-sandbox",
                "--disable-gpu",
                "--hide-scrollbars",
                "--default-background-color=00000000",
                "--virtual-time-budget=2500",
                "--force-device-scale-factor=2",
                "--window-size=1600,860",
                f"--screenshot={OUT_PATH}",
                html_path.as_uri(),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
    subprocess.run(
        [
            "magick",
            str(OUT_PATH),
            "-filter",
            "Lanczos",
            "-resize",
            "1600x860",
            "-strip",
            str(OUT_PATH),
        ],
        check=True,
    )
    print(f"rendered {OUT_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
