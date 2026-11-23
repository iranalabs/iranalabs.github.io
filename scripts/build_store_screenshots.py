#!/usr/bin/env python3
"""Compose App Store images around genuine iRana Cams simulator captures."""

import argparse
import shutil
import subprocess
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SCENES = (
    (
        "cameras",
        "01-cameras.jpg",
        ("Your cameras,", "at a glance."),
        "See status and details side by side.",
        "#101116",
        "#f2f2f7",
    ),
    (
        "dashboard",
        "02-dashboard.jpg",
        ("Bring your views", "together."),
        "Arrange supported streams in a dashboard.",
        "#101116",
        "#ffffff",
    ),
    (
        "live-view",
        "03-live-view.jpg",
        ("Open a camera.", "Take control."),
        "PTZ is available on compatible cameras.",
        "#f5f6f8",
        "#0e1921",
    ),
    (
        "controls",
        "04-controls.jpg",
        ("Capture the", "moment."),
        "Pause, save a snapshot, record, or mute.",
        "#ffffff",
        "#0e1921",
    ),
    (
        "ptz",
        "05-ptz.jpg",
        ("Pan, tilt, zoom.", "Your control."),
        "Move and recall presets on supported cameras.",
        "#ffffff",
        "#0e1921",
    ),
)
DEVICES = {
    "iphone": {
        "width": 1206,
        "height": 2622,
        "screen_width": 960,
        "screen_y": 480,
        "eyebrow_y": 95,
        "title_y": (220, 310),
        "subtitle_y": 390,
        "title_size": 78,
        "subtitle_size": 29,
        "home_indicator": {"width": .356, "height": .00587, "bottom": .00939},
    },
    "ipad": {
        "width": 2064,
        "height": 2752,
        "screen_width": 1660,
        "screen_y": 450,
        "eyebrow_y": 105,
        "title_y": (235, 335),
        "subtitle_y": 405,
        "title_size": 86,
        "subtitle_size": 34,
        "home_indicator": {"width": .3273, "height": .004545, "bottom": .0062},
    },
}
MAC_DEVICE = {
    "width": 2880,
    "height": 1800,
    "screen_width": 1830,
    "screen_y": 365,
    "eyebrow_y": 72,
    "title_y": (170, 260),
    "subtitle_y": 325,
    "title_size": 72,
    "subtitle_size": 30,
}


def screenshot_svg(
    image_reference: str,
    device: dict,
    title_lines: tuple[str, str],
    subtitle: str,
    home_indicator_color: str,
    corner_cleanup_color: str,
) -> str:
    width = device["width"]
    height = device["height"]
    screen_width = device["screen_width"]
    screen_height = round(screen_width * height / width)
    bezel = 14
    frame_width = screen_width + bezel * 2
    frame_height = screen_height + bezel * 2
    frame_x = (width - frame_width) // 2
    frame_y = device["screen_y"]
    screen_x = frame_x + bezel
    screen_y = frame_y + bezel
    title_one, title_two = title_lines
    indicator = device["home_indicator"]
    indicator_width = screen_width * indicator["width"]
    indicator_height = screen_height * indicator["height"]
    indicator_x = screen_x + (screen_width - indicator_width) / 2
    indicator_bottom = screen_height * indicator["bottom"]
    indicator_y = screen_y + screen_height - indicator_bottom - indicator_height
    indicator_stroke = (
        ' stroke="#000000" stroke-opacity=".45" stroke-width="1"'
        if home_indicator_color == "#f5f6f8"
        else ""
    )
    corner_cleanup = ""
    if corner_cleanup_color:
        # The iPad source captures contain a stray arc at the lower-right screen edge.
        cleanup_start_x = screen_x + screen_width * .981
        cleanup_start_y = screen_y + screen_height * .996
        cleanup_control_one_x = screen_x + screen_width * .984
        cleanup_control_one_y = screen_y + screen_height * .995
        cleanup_control_two_x = screen_x + screen_width * .992
        cleanup_control_two_y = screen_y + screen_height * .988
        cleanup_end_x = screen_x + screen_width * .995
        cleanup_end_y = screen_y + screen_height * .985
        corner_cleanup = (
            f'<path d="M {cleanup_start_x:.2f} {cleanup_start_y:.2f} '
            f'C {cleanup_control_one_x:.2f} {cleanup_control_one_y:.2f}, '
            f'{cleanup_control_two_x:.2f} {cleanup_control_two_y:.2f}, '
            f'{cleanup_end_x:.2f} {cleanup_end_y:.2f}" '
            f'fill="none" stroke="{corner_cleanup_color}" stroke-width="16" '
            'stroke-linecap="round" '
            'clip-path="url(#screen)"/>'
        )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">
  <defs>
    <filter id="shadow" x="-20%" y="-10%" width="140%" height="130%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="24"/>
      <feOffset dy="18"/>
      <feComponentTransfer><feFuncA type="linear" slope=".2"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <clipPath id="screen">
      <rect x="{screen_x}" y="{screen_y}" width="{screen_width}" height="{screen_height}" rx="46"/>
    </clipPath>
  </defs>
  <rect width="{width}" height="{height}" fill="#f5f8fc"/>
  <circle cx="{round(width * .86)}" cy="{round(height * .15)}" r="{round(width * .31)}" fill="#c6eee2" opacity=".65"/>
  <circle cx="{round(width * .08)}" cy="{round(height * .31)}" r="{round(width * .17)}" fill="#d9e5fc" opacity=".75"/>
  <text x="{width // 2}" y="{device['eyebrow_y']}" text-anchor="middle" fill="#4a6f9c" font-family="Arial, Helvetica, sans-serif" font-size="29" font-weight="700" letter-spacing="3">iRana Cams</text>
  <text x="{width // 2}" y="{device['title_y'][0]}" text-anchor="middle" fill="#172033" font-family="Arial, Helvetica, sans-serif" font-size="{device['title_size']}" font-weight="700" letter-spacing="-2">{title_one}</text>
  <text x="{width // 2}" y="{device['title_y'][1]}" text-anchor="middle" fill="#172033" font-family="Arial, Helvetica, sans-serif" font-size="{device['title_size']}" font-weight="700" letter-spacing="-2">{title_two}</text>
  <text x="{width // 2}" y="{device['subtitle_y']}" text-anchor="middle" fill="#5c687b" font-family="Arial, Helvetica, sans-serif" font-size="{device['subtitle_size']}">{subtitle}</text>
  <rect x="{frame_x}" y="{frame_y}" width="{frame_width}" height="{frame_height}" rx="62" fill="#121a2a" filter="url(#shadow)"/>
  <image x="{screen_x}" y="{screen_y}" width="{screen_width}" height="{screen_height}" preserveAspectRatio="none" clip-path="url(#screen)" href="{image_reference}"/>
  {corner_cleanup}
  <rect x="{indicator_x:.2f}" y="{indicator_y:.2f}" width="{indicator_width:.2f}" height="{indicator_height:.2f}" rx="{indicator_height / 2:.2f}" fill="{home_indicator_color}"{indicator_stroke}/>
</svg>"""


def mac_screenshot_svg(
    image_reference: str,
    title_lines: tuple[str, str],
    subtitle: str,
) -> str:
    width = MAC_DEVICE["width"]
    height = MAC_DEVICE["height"]
    screen_width = MAC_DEVICE["screen_width"]
    screen_height = round(screen_width * 3 / 4)
    bezel = 16
    frame_width = screen_width + bezel * 2
    frame_height = screen_height + bezel * 2
    frame_x = (width - frame_width) // 2
    frame_y = MAC_DEVICE["screen_y"]
    screen_x = frame_x + bezel
    screen_y = frame_y + bezel
    title_one, title_two = title_lines

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">
  <defs>
    <filter id="shadow" x="-20%" y="-10%" width="140%" height="130%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="24"/>
      <feOffset dy="18"/>
      <feComponentTransfer><feFuncA type="linear" slope=".2"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <clipPath id="window">
      <rect x="{screen_x}" y="{screen_y}" width="{screen_width}" height="{screen_height}" rx="30"/>
    </clipPath>
  </defs>
  <rect width="{width}" height="{height}" fill="#f5f8fc"/>
  <circle cx="{round(width * .86)}" cy="{round(height * .15)}" r="{round(width * .31)}" fill="#c6eee2" opacity=".65"/>
  <circle cx="{round(width * .08)}" cy="{round(height * .31)}" r="{round(width * .17)}" fill="#d9e5fc" opacity=".75"/>
  <text x="{width // 2}" y="{MAC_DEVICE['eyebrow_y']}" text-anchor="middle" fill="#4a6f9c" font-family="Arial, Helvetica, sans-serif" font-size="29" font-weight="700" letter-spacing="3">iRana Cams for Mac</text>
  <text x="{width // 2}" y="{MAC_DEVICE['title_y'][0]}" text-anchor="middle" fill="#172033" font-family="Arial, Helvetica, sans-serif" font-size="{MAC_DEVICE['title_size']}" font-weight="700" letter-spacing="-2">{title_one}</text>
  <text x="{width // 2}" y="{MAC_DEVICE['title_y'][1]}" text-anchor="middle" fill="#172033" font-family="Arial, Helvetica, sans-serif" font-size="{MAC_DEVICE['title_size']}" font-weight="700" letter-spacing="-2">{title_two}</text>
  <text x="{width // 2}" y="{MAC_DEVICE['subtitle_y']}" text-anchor="middle" fill="#5c687b" font-family="Arial, Helvetica, sans-serif" font-size="{MAC_DEVICE['subtitle_size']}">{subtitle}</text>
  <rect x="{frame_x}" y="{frame_y}" width="{frame_width}" height="{frame_height}" rx="44" fill="#121a2a" filter="url(#shadow)"/>
  <image x="{screen_x}" y="{screen_y}" width="{screen_width}" height="{screen_height}" preserveAspectRatio="none" clip-path="url(#window)" href="{image_reference}"/>
</svg>"""


def main() -> None:
    parser = argparse.ArgumentParser(description="Compose branded screenshots from app captures.")
    parser.add_argument("--source-dir", type=Path, default=ROOT / "app-store" / "source")
    parser.add_argument("--output-dir", type=Path, default=ROOT / "site" / "assets" / "screenshots")
    parser.add_argument(
        "--device",
        choices=(*DEVICES, "mac"),
        action="append",
        dest="devices",
        help="Device to generate (repeatable; defaults to all devices).",
    )
    parser.add_argument(
        "--scene",
        choices=tuple(scene[0] for scene in SCENES),
        action="append",
        dest="scenes",
        help="Scene to generate (repeatable; defaults to all scenes).",
    )
    arguments = parser.parse_args()
    source_root = arguments.source_dir.expanduser()
    output_root = arguments.output_dir.expanduser()
    selected_devices = set(arguments.devices or (*DEVICES, "mac"))
    selected_scenes = set(arguments.scenes or (scene[0] for scene in SCENES))
    if not source_root.is_absolute():
        source_root = ROOT / source_root
    if not output_root.is_absolute():
        output_root = ROOT / output_root

    for device_name, device in DEVICES.items():
        if device_name not in selected_devices:
            continue
        for (
            scene,
            filename,
            title_lines,
            subtitle,
            home_indicator_color,
            corner_cleanup_color,
        ) in SCENES:
            if scene not in selected_scenes:
                continue
            source = source_root / device_name / f"{scene}.png"
            output = output_root / device_name / filename
            if not source.is_file():
                raise FileNotFoundError(f"Missing genuine app capture: {source}")
            output.parent.mkdir(parents=True, exist_ok=True)
            cleanup_color = corner_cleanup_color if device_name == "ipad" else ""
            with tempfile.TemporaryDirectory() as temp_dir:
                source_copy = Path(temp_dir) / source.name
                shutil.copyfile(source, source_copy)
                markup = screenshot_svg(
                    source_copy.name,
                    device,
                    title_lines,
                    subtitle,
                    home_indicator_color,
                    cleanup_color,
                )
                svg_path = Path(temp_dir) / "screenshot.svg"
                png_path = Path(temp_dir) / "screenshot.png"
                svg_path.write_text(markup, encoding="utf-8")
                subprocess.run(
                    [
                        "rsvg-convert",
                        "--format=png",
                        "--output",
                        str(png_path),
                        str(svg_path),
                    ],
                    check=True,
                )
                subprocess.run(
                    [
                        "magick",
                        str(png_path),
                        "-strip",
                        "-quality",
                        "92",
                        str(output),
                    ],
                    check=True,
                )
            output_label = output.relative_to(ROOT) if output.is_relative_to(ROOT) else output
            print(f"Wrote {output_label} ({device['width']} x {device['height']})")

    if "mac" in selected_devices:
        for (
            scene,
            filename,
            title_lines,
            subtitle,
            _,
            _,
        ) in SCENES:
            if scene not in selected_scenes:
                continue
            source = source_root / "mac" / f"{scene}.png"
            output = output_root / "mac" / filename
            if not source.is_file():
                raise FileNotFoundError(f"Missing genuine app capture: {source}")
            output.parent.mkdir(parents=True, exist_ok=True)
            with tempfile.TemporaryDirectory() as temp_dir:
                source_copy = Path(temp_dir) / source.name
                shutil.copyfile(source, source_copy)
                markup = mac_screenshot_svg(source_copy.name, title_lines, subtitle)
                svg_path = Path(temp_dir) / "screenshot.svg"
                png_path = Path(temp_dir) / "screenshot.png"
                svg_path.write_text(markup, encoding="utf-8")
                subprocess.run(
                    [
                        "rsvg-convert",
                        "--format=png",
                        "--output",
                        str(png_path),
                        str(svg_path),
                    ],
                    check=True,
                )
                subprocess.run(
                    [
                        "magick",
                        str(png_path),
                        "-strip",
                        "-quality",
                        "92",
                        str(output),
                    ],
                    check=True,
                )
            output_label = output.relative_to(ROOT) if output.is_relative_to(ROOT) else output
            print(f"Wrote {output_label} ({MAC_DEVICE['width']} x {MAC_DEVICE['height']})")


if __name__ == "__main__":
    main()
