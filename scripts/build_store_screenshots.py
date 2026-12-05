#!/usr/bin/env python3
"""Compose App Store images around genuine iRana Cams simulator captures."""

import argparse
import shutil
import subprocess
import tempfile
from pathlib import Path
from xml.sax.saxutils import escape


ROOT = Path(__file__).resolve().parents[1]
LOCALES = ("en", "es-419", "pt-BR", "de", "fr", "ja")
SCENES = (
    (
        "cameras",
        "01-cameras.jpg",
        "#101116",
        "#f2f2f7",
    ),
    (
        "dashboard",
        "02-dashboard.jpg",
        "#101116",
        "#ffffff",
    ),
    (
        "live-view",
        "03-live-view.jpg",
        "#f5f6f8",
        "#2d2710",
    ),
    (
        "controls",
        "04-controls.jpg",
        "#ffffff",
        "#8a837e",
    ),
    (
        "ptz",
        "05-ptz.jpg",
        "#ffffff",
        "#12212c",
    ),
)
SCREENSHOT_COPY = {
    "en": {
        "cameras": (("Your cameras,", "at a glance."), "See status and details side by side."),
        "dashboard": (("Bring your views", "together."), "Arrange supported streams in a dashboard."),
        "live-view": (("Open a camera.", "Take control."), "PTZ is available on compatible cameras."),
        "controls": (("Capture the", "moment."), "Pause, save a snapshot, record, or mute."),
        "ptz": (("Pan, tilt, zoom.", "Your control."), "Move and recall presets on supported cameras."),
    },
    "es-419": {
        "cameras": (("Tus cámaras,", "a simple vista."), "Consulta el estado y los detalles de un vistazo."),
        "dashboard": (("Reúne tus vistas", "en un panel."), "Organiza transmisiones compatibles en un panel."),
        "live-view": (("Abre una cámara.", "Toma el control."), "PTZ en las cámaras compatibles."),
        "controls": (("Guarda cada", "momento."), "Pausa, captura, graba o silencia."),
        "ptz": (("Gira, inclina", "y amplía."), "Mueve la cámara y usa preajustes compatibles."),
    },
    "pt-BR": {
        "cameras": (("Suas câmeras,", "de relance."), "Status e detalhes em um só lugar."),
        "dashboard": (("Una suas câmeras", "em um painel."), "Organize transmissões compatíveis em um painel."),
        "live-view": (("Abra uma câmera.", "Assuma o controle."), "PTZ em câmeras compatíveis."),
        "controls": (("Capture cada", "momento."), "Pause, capture, grave ou silencie."),
        "ptz": (("Gire, incline", "e amplie."), "Mova a câmera e acesse predefinições compatíveis."),
    },
    "de": {
        "cameras": (("Alle Kameras", "auf einen Blick."), "Status und Details übersichtlich vereint."),
        "dashboard": (("Alle Ansichten", "in einem Dashboard."), "Kompatible Streams im Dashboard anordnen."),
        "live-view": (("Kamera öffnen.", "Alles im Griff."), "PTZ bei kompatiblen Kameras."),
        "controls": (("Jeden Moment", "festhalten."), "Pausieren, speichern, aufnehmen oder stummschalten."),
        "ptz": (("Schwenken, neigen,", "zoomen, steuern."), "Kompatible Kameras bewegen und Presets abrufen."),
    },
    "fr": {
        "cameras": (("Vos caméras,", "en un coup d'œil."), "État et détails réunis au même endroit."),
        "dashboard": (("Toutes vos vues", "sur un tableau de bord."), "Organisez les flux compatibles dans un tableau de bord."),
        "live-view": (("Ouvrez une caméra.", "Gardez le contrôle."), "PTZ sur les caméras compatibles."),
        "controls": (("Capturez le", "moment."), "Pause, capture, enregistrement ou mode muet."),
        "ptz": (("Orientez, inclinez,", "zoomez, contrôlez."), "Pilotez les caméras compatibles et leurs préréglages."),
    },
    "ja": {
        "cameras": (("カメラをひと目で", "まとめて確認。"), "状態や詳細を並べて表示。"),
        "dashboard": (("映像をひとつに", "まとめて表示。"), "対応する映像を自由に配置。"),
        "live-view": (("カメラを開いて", "操作を開始。"), "対応カメラではPTZ操作も可能。"),
        "controls": (("大切な瞬間を", "かんたんに保存。"), "一時停止、撮影、録画、ミュート。"),
        "ptz": (("パン、チルト、ズーム。", "自在に操作。"), "対応カメラの移動とプリセット呼び出し。"),
    },
}
TVOS_SCREENSHOT_OVERRIDES = {
    "en": {
        "dashboard": (("Choose a", "saved dashboard."), "Open your favorite multi-camera views."),
        "live-view": (("Four cameras.", "One live view."), "See four live feeds together on Apple TV."),
        "controls": (("Take control", "from the couch."), "Pause, mute, switch cameras, and use PTZ."),
    },
    "es-419": {
        "dashboard": (("Elige un panel", "guardado."), "Abre tus vistas multicámara favoritas."),
        "live-view": (("Cuatro cámaras.", "Una vista en vivo."), "Ve cuatro transmisiones en vivo a la vez."),
        "controls": (("Controla tus cámaras", "desde el sofá."), "Pausa, silencia, cambia de cámara y usa PTZ."),
    },
    "pt-BR": {
        "dashboard": (("Escolha um painel", "salvo."), "Acesse seus painéis com várias câmeras."),
        "live-view": (("Quatro câmeras.", "Uma tela ao vivo."), "Veja quatro transmissões ao vivo juntas."),
        "controls": (("Tudo sob controle", "do sofá."), "Pause, silencie, alterne câmeras e use PTZ."),
    },
    "de": {
        "dashboard": (("Wähle ein", "gespeichertes Dashboard."), "Öffne deine bevorzugten Kameraansichten."),
        "live-view": (("Vier Kameras.", "Eine Live-Ansicht."), "Behalte vier Live-Streams gleichzeitig im Blick."),
        "controls": (("Alles im Griff.", "Vom Sofa aus."), "Pausieren, stummschalten, wechseln und PTZ nutzen."),
    },
    "fr": {
        "dashboard": (("Choisissez un", "tableau de bord."), "Retrouvez vos vues multicaméras favorites."),
        "live-view": (("Quatre caméras.", "Une vue en direct."), "Gardez quatre flux en direct sous les yeux."),
        "controls": (("Gardez le contrôle", "depuis le canapé."), "Pause, mode muet, changement de caméra et PTZ."),
    },
    "ja": {
        "dashboard": (("保存したダッシュボードを", "すぐに表示。"), "お気に入りのカメラビューを選択。"),
        "live-view": (("4台のカメラを", "同時にライブ表示。"), "Apple TVで4つの映像をまとめて確認。"),
        "controls": (("ソファから", "カメラを操作。"), "一時停止、ミュート、切り替え、PTZ操作。"),
    },
}
TVOS_SCREENSHOT_COPY = {
    locale: {**SCREENSHOT_COPY[locale], **overrides}
    for locale, overrides in TVOS_SCREENSHOT_OVERRIDES.items()
}
MAC_BRAND_LABELS = {
    "en": "iRana Cams for Mac",
    "es-419": "iRana Cams para Mac",
    "pt-BR": "iRana Cams para Mac",
    "de": "iRana Cams für Mac",
    "fr": "iRana Cams pour Mac",
    "ja": "Mac用 iRana Cams",
}
TVOS_BRAND_LABELS = {
    "en": "iRana Cams for Apple TV",
    "es-419": "iRana Cams para Apple TV",
    "pt-BR": "iRana Cams para Apple TV",
    "de": "iRana Cams für Apple TV",
    "fr": "iRana Cams sur Apple TV",
    "ja": "Apple TV用 iRana Cams",
}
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
TVOS_DEVICE = {
    **MAC_DEVICE,
    "screen_width": 2240,
    "screen_y": 445,
}


def screenshot_svg(
    image_reference: str,
    device: dict,
    title_lines: tuple[str, str],
    subtitle: str,
    home_indicator_color: str,
    corner_cleanup_color: str,
    brand_label: str,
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
    title_one, title_two = (escape(line) for line in title_lines)
    subtitle = escape(subtitle)
    brand_label = escape(brand_label)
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
        cleanup_start_x = screen_x + screen_width * .974
        cleanup_start_y = screen_y + screen_height * .996
        cleanup_control_one_x = screen_x + screen_width * .979
        cleanup_control_one_y = screen_y + screen_height * .994
        cleanup_control_two_x = screen_x + screen_width * .991
        cleanup_control_two_y = screen_y + screen_height * .985
        cleanup_end_x = screen_x + screen_width * .995
        cleanup_end_y = screen_y + screen_height * .980
        corner_cleanup = (
            f'<path d="M {cleanup_start_x:.2f} {cleanup_start_y:.2f} '
            f'C {cleanup_control_one_x:.2f} {cleanup_control_one_y:.2f}, '
            f'{cleanup_control_two_x:.2f} {cleanup_control_two_y:.2f}, '
            f'{cleanup_end_x:.2f} {cleanup_end_y:.2f}" '
            f'fill="none" stroke="{corner_cleanup_color}" stroke-width="8" '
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
  <text x="{width // 2}" y="{device['eyebrow_y']}" text-anchor="middle" fill="#4a6f9c" font-family="Arial, Helvetica, sans-serif" font-size="29" font-weight="700" letter-spacing="3">{brand_label}</text>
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
    brand_label: str,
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
    title_one, title_two = (escape(line) for line in title_lines)
    subtitle = escape(subtitle)
    brand_label = escape(brand_label)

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
  <text x="{width // 2}" y="{MAC_DEVICE['eyebrow_y']}" text-anchor="middle" fill="#4a6f9c" font-family="Arial, Helvetica, sans-serif" font-size="29" font-weight="700" letter-spacing="3">{brand_label}</text>
  <text x="{width // 2}" y="{MAC_DEVICE['title_y'][0]}" text-anchor="middle" fill="#172033" font-family="Arial, Helvetica, sans-serif" font-size="{MAC_DEVICE['title_size']}" font-weight="700" letter-spacing="-2">{title_one}</text>
  <text x="{width // 2}" y="{MAC_DEVICE['title_y'][1]}" text-anchor="middle" fill="#172033" font-family="Arial, Helvetica, sans-serif" font-size="{MAC_DEVICE['title_size']}" font-weight="700" letter-spacing="-2">{title_two}</text>
  <text x="{width // 2}" y="{MAC_DEVICE['subtitle_y']}" text-anchor="middle" fill="#5c687b" font-family="Arial, Helvetica, sans-serif" font-size="{MAC_DEVICE['subtitle_size']}">{subtitle}</text>
  <rect x="{frame_x}" y="{frame_y}" width="{frame_width}" height="{frame_height}" rx="44" fill="#121a2a" filter="url(#shadow)"/>
  <image x="{screen_x}" y="{screen_y}" width="{screen_width}" height="{screen_height}" preserveAspectRatio="none" clip-path="url(#window)" href="{image_reference}"/>
</svg>"""


def tvos_screenshot_svg(
    image_reference: str,
    title_lines: tuple[str, str],
    subtitle: str,
    brand_label: str,
) -> str:
    width = TVOS_DEVICE["width"]
    height = TVOS_DEVICE["height"]
    screen_width = TVOS_DEVICE["screen_width"]
    screen_height = round(screen_width * 9 / 16)
    bezel = 16
    frame_width = screen_width + bezel * 2
    frame_height = screen_height + bezel * 2
    frame_x = (width - frame_width) // 2
    frame_y = TVOS_DEVICE["screen_y"]
    screen_x = frame_x + bezel
    screen_y = frame_y + bezel
    title_one, title_two = (escape(line) for line in title_lines)
    subtitle = escape(subtitle)
    brand_label = escape(brand_label)

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">
  <defs>
    <filter id="shadow" x="-20%" y="-10%" width="140%" height="130%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="24"/>
      <feOffset dy="18"/>
      <feComponentTransfer><feFuncA type="linear" slope=".2"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <clipPath id="screen">
      <rect x="{screen_x}" y="{screen_y}" width="{screen_width}" height="{screen_height}" rx="30"/>
    </clipPath>
  </defs>
  <rect width="{width}" height="{height}" fill="#f5f8fc"/>
  <circle cx="{round(width * .86)}" cy="{round(height * .15)}" r="{round(width * .31)}" fill="#c6eee2" opacity=".65"/>
  <circle cx="{round(width * .08)}" cy="{round(height * .31)}" r="{round(width * .17)}" fill="#d9e5fc" opacity=".75"/>
  <text x="{width // 2}" y="{TVOS_DEVICE['eyebrow_y']}" text-anchor="middle" fill="#4a6f9c" font-family="Arial, Helvetica, sans-serif" font-size="29" font-weight="700" letter-spacing="3">{brand_label}</text>
  <text x="{width // 2}" y="{TVOS_DEVICE['title_y'][0]}" text-anchor="middle" fill="#172033" font-family="Arial, Helvetica, sans-serif" font-size="{TVOS_DEVICE['title_size']}" font-weight="700" letter-spacing="-2">{title_one}</text>
  <text x="{width // 2}" y="{TVOS_DEVICE['title_y'][1]}" text-anchor="middle" fill="#172033" font-family="Arial, Helvetica, sans-serif" font-size="{TVOS_DEVICE['title_size']}" font-weight="700" letter-spacing="-2">{title_two}</text>
  <text x="{width // 2}" y="{TVOS_DEVICE['subtitle_y']}" text-anchor="middle" fill="#5c687b" font-family="Arial, Helvetica, sans-serif" font-size="{TVOS_DEVICE['subtitle_size']}">{subtitle}</text>
  <rect x="{frame_x}" y="{frame_y}" width="{frame_width}" height="{frame_height}" rx="44" fill="#121a2a" filter="url(#shadow)"/>
  <image x="{screen_x}" y="{screen_y}" width="{screen_width}" height="{screen_height}" preserveAspectRatio="none" clip-path="url(#screen)" href="{image_reference}"/>
</svg>"""


def write_tvos_app_store_screenshot(source: Path, output: Path, temp_dir: Path) -> None:
    width = 1920
    height = 1080
    content_width = round(height * TVOS_DEVICE["width"] / TVOS_DEVICE["height"])
    side_width = (width - content_width) // 2
    if side_width < 0 or width - content_width != side_width * 2:
        raise ValueError("The Apple TV composition cannot fit the App Store screenshot dimensions.")

    content_path = temp_dir / "tvos-app-store-content.png"
    left_path = temp_dir / "tvos-app-store-left.png"
    right_path = temp_dir / "tvos-app-store-right.png"
    subprocess.run(
        ["magick", str(source), "-resize", f"{content_width}x{height}", str(content_path)],
        check=True,
    )
    subprocess.run(
        [
            "magick", str(content_path), "-crop", f"1x{height}+0+0", "+repage",
            "-filter", "Point", "-resize", f"{side_width}x{height}!", str(left_path),
        ],
        check=True,
    )
    subprocess.run(
        [
            "magick", str(content_path), "-crop",
            f"1x{height}+{content_width - 1}+0", "+repage",
            "-filter", "Point", "-resize", f"{side_width}x{height}!", str(right_path),
        ],
        check=True,
    )
    output.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "magick", str(left_path), str(content_path), str(right_path), "+append",
            "-strip", "-quality", "92", str(output),
        ],
        check=True,
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Compose branded screenshots from app captures.")
    parser.add_argument("--source-dir", type=Path, default=ROOT / "app-store" / "source")
    parser.add_argument(
        "--tvos-source-dir",
        type=Path,
        default=ROOT / "site" / "assets" / "screenshots",
        help="Root containing tvos/ captures and localized <locale>/tvos/ captures.",
    )
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=ROOT / "public" / "assets" / "screenshots",
    )
    parser.add_argument(
        "--locale",
        choices=LOCALES,
        default="en",
        help="Copy and output subdirectory to use (English remains at the root).",
    )
    parser.add_argument(
        "--device",
        choices=(*DEVICES, "mac", "tvos"),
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
    tvos_source_root = arguments.tvos_source_dir.expanduser()
    output_root = arguments.output_dir.expanduser()
    selected_devices = set(arguments.devices or (*DEVICES, "mac", "tvos"))
    selected_scenes = set(arguments.scenes or (scene[0] for scene in SCENES))
    if not source_root.is_absolute():
        source_root = ROOT / source_root
    if not tvos_source_root.is_absolute():
        tvos_source_root = ROOT / tvos_source_root
    if not output_root.is_absolute():
        output_root = ROOT / output_root
    app_store_output_root = output_root / "app-store"
    if arguments.locale != "en":
        source_root = source_root / arguments.locale
        tvos_source_root = tvos_source_root / arguments.locale
        output_root = output_root / arguments.locale
        app_store_output_root = app_store_output_root / arguments.locale

    for device_name, device in DEVICES.items():
        if device_name not in selected_devices:
            continue
        for scene, filename, home_indicator_color, corner_cleanup_color in SCENES:
            if scene not in selected_scenes:
                continue
            title_lines, subtitle = SCREENSHOT_COPY[arguments.locale][scene]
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
                    "iRana Cams",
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
        for scene, filename, _, _ in SCENES:
            if scene not in selected_scenes:
                continue
            title_lines, subtitle = SCREENSHOT_COPY[arguments.locale][scene]
            source = source_root / "mac" / f"{scene}.png"
            output = output_root / "mac" / filename
            if not source.is_file():
                raise FileNotFoundError(f"Missing genuine app capture: {source}")
            output.parent.mkdir(parents=True, exist_ok=True)
            with tempfile.TemporaryDirectory() as temp_dir:
                source_copy = Path(temp_dir) / source.name
                shutil.copyfile(source, source_copy)
                markup = mac_screenshot_svg(
                    source_copy.name,
                    title_lines,
                    subtitle,
                    MAC_BRAND_LABELS[arguments.locale],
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
            print(f"Wrote {output_label} ({MAC_DEVICE['width']} x {MAC_DEVICE['height']})")

    if "tvos" in selected_devices:
        for scene, filename, _, _ in SCENES:
            if scene not in selected_scenes:
                continue
            title_lines, subtitle = TVOS_SCREENSHOT_COPY[arguments.locale][scene]
            source = tvos_source_root / "tvos" / filename
            output = output_root / "tvos" / filename
            app_store_output = app_store_output_root / "tvos" / filename
            if not source.is_file():
                raise FileNotFoundError(f"Missing genuine app capture: {source}")
            output.parent.mkdir(parents=True, exist_ok=True)
            with tempfile.TemporaryDirectory() as temp_dir:
                source_copy = Path(temp_dir) / source.name
                shutil.copyfile(source, source_copy)
                markup = tvos_screenshot_svg(
                    source_copy.name,
                    title_lines,
                    subtitle,
                    TVOS_BRAND_LABELS[arguments.locale],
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
                write_tvos_app_store_screenshot(png_path, app_store_output, Path(temp_dir))
            output_label = output.relative_to(ROOT) if output.is_relative_to(ROOT) else output
            print(f"Wrote {output_label} ({TVOS_DEVICE['width']} x {TVOS_DEVICE['height']})")
            app_store_label = (
                app_store_output.relative_to(ROOT)
                if app_store_output.is_relative_to(ROOT)
                else app_store_output
            )
            print(f"Wrote {app_store_label} (1920 x 1080, App Store Apple TV)")


if __name__ == "__main__":
    main()
