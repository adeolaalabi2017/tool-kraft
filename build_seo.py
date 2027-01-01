import html
import json
import os
import re
import struct
import xml.etree.ElementTree as ET
import zlib
from pathlib import Path
from xml.sax.saxutils import escape as xml_escape

ROOT = Path(__file__).resolve().parent
BASE_URL = "https://toolkraft.cc"

# Content-Security-Policy applied to every generated page. Everything is
# same-origin (app JS, vendored vendor libraries, self-hosted fonts); blob:
# and data: are needed for in-browser file previews and canvas output.
# PostHog (web analytics, EU): script loads from *.posthog.com CDN subdomains
# (they rotate; docs recommend the wildcard) and events go to eu.i.posthog.com.
# AdSense (when enabled via the ADSENSE_CLIENT build env variable): the loader
# comes from pagead2.googlesyndication.com, ad creatives iframe in from
# doubleclick/googlesyndication/adtrafficquality/fundingchoices hosts.
CSP_POLICY = (
    "default-src 'self'; "
    "script-src 'self' https://*.posthog.com "
    "https://pagead2.googlesyndication.com "
    "https://*.adtrafficquality.google "
    "https://fundingchoicesmessages.google.com; "
    "style-src 'self' 'unsafe-inline'; "
    "img-src 'self' data: blob: "
    "https://*.googlesyndication.com "
    "https://*.doubleclick.net "
    "https://*.adtrafficquality.google "
    "https://www.google.com; "
    "media-src 'self' blob:; "
    "font-src 'self'; "
    "worker-src 'self' blob:; "
    "frame-src 'self' "
    "https://googleads.g.doubleclick.net "
    "https://tpc.googlesyndication.com "
    "https://*.adtrafficquality.google "
    "https://fundingchoicesmessages.google.com "
    "https://www.google.com; "
    "connect-src 'self' https://*.posthog.com "
    "https://pagead2.googlesyndication.com "
    "https://*.adtrafficquality.google "
    "https://fundingchoicesmessages.google.com "
    "https://*.doubleclick.net; "
    "object-src 'none'; "
    "base-uri 'none'; "
    "form-action 'none'"
)
CSP_META = f'<meta http-equiv="Content-Security-Policy" content="{CSP_POLICY}" />'
# PostHog loader lives in a local file so script-src can stay free of
# 'unsafe-inline' (an inline snippet would be blocked by this CSP).
POSTHOG_SCRIPT_TAG = '<script src="{prefix}js/vendor/posthog-init.js" defer></script>'
# AdSense is opt-in: the loader is only baked into pages when the
# ADSENSE_CLIENT build-time env variable holds the publisher ID (e.g.
# ca-pub-XXXX). The publisher ID is public by design (it ships in the
# loader URL anyway), so no secret is involved here.
ADSENSE_CLIENT = os.environ.get("ADSENSE_CLIENT", "").strip()
ADSENSE_MARKER = "<!-- adsense-loader -->"
ADSENSE_TAG = (
    f'{ADSENSE_MARKER}<script async '
    f'src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'
    f'?client={ADSENSE_CLIENT}" crossorigin="anonymous"></script>'
    if ADSENSE_CLIENT
    else ""
)

# 5x7 crisp bitmap font for generating og-image.png without external libs
FONT_5X7 = {
    "A": ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
    "B": ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
    "C": ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
    "D": ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
    "E": ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
    "F": ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
    "G": ["01110", "10001", "10000", "10111", "10001", "10001", "01110"],
    "H": ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
    "I": ["01110", "00100", "00100", "00100", "00100", "00100", "01110"],
    "K": ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
    "L": ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
    "M": ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
    "N": ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
    "O": ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
    "P": ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
    "R": ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
    "S": ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
    "T": ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
    "U": ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
    "V": ["10001", "10001", "10001", "10001", "01010", "01010", "00100"],
    "W": ["10001", "10001", "10001", "10101", "10101", "11011", "10001"],
    "Y": ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
    "Z": ["11111", "00001", "00010", "00100", "01000", "10000", "11111"],
    "0": ["01110", "10011", "10101", "10101", "11001", "10001", "01110"],
    "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
    "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
    "6": ["01110", "10000", "11110", "10001", "10001", "10001", "01110"],
    "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
    "%": ["11001", "11010", "00010", "00100", "01000", "01011", "10011"],
    "-": ["00000", "00000", "00000", "11111", "00000", "00000", "00000"],
    ".": ["00000", "00000", "00000", "00000", "00000", "01100", "01100"],
    "!": ["00100", "00100", "00100", "00100", "00100", "00000", "00100"],
    " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
}


def generate_og_png(out_path: Path, count: int) -> None:
    W, H = 1200, 630
    # RGB framebuffer initialized to warm paper #F7F7F5
    buf = bytearray([0xF7, 0xF7, 0xF5]) * (W * H)

    def fill_rect(x0, y0, w, h, rgb):
        r, g, b = rgb
        x1 = max(0, min(W, x0 + w))
        y1 = max(0, min(H, y0 + h))
        x0 = max(0, x0)
        y0 = max(0, y0)
        row_bytes = bytes([r, g, b]) * (x1 - x0)
        for y in range(y0, y1):
            start = (y * W + x0) * 3
            buf[start : start + len(row_bytes)] = row_bytes

    def draw_box(x, y, w, h, fill_rgb, border=5, shadow=8):
        fill_rect(x + shadow, y + shadow, w, h, (0, 0, 0))
        fill_rect(x, y, w, h, (0, 0, 0))
        fill_rect(x + border, y + border, w - border * 2, h - border * 2, fill_rgb)

    def draw_text(x, y, text, scale, rgb):
        cx = x
        for ch in text.upper():
            glyph = FONT_5X7.get(ch, FONT_5X7[" "])
            for ry, row in enumerate(glyph):
                for rx, bit in enumerate(row):
                    if bit == "1":
                        fill_rect(cx + rx * scale, y + ry * scale, scale, scale, rgb)
            cx += 6 * scale

    # Top yellow navbar
    fill_rect(0, 0, W, 110, (0xFF, 0xE1, 0x35))
    fill_rect(0, 110, W, 6, (0, 0, 0))
    draw_text(64, 34, "TOOL KRAFT", 6, (0, 0, 0))
    draw_box(880, 22, 256, 66, (0xFF, 0x6B, 0x6B), border=4, shadow=5)
    draw_text(906, 41, "NO SIGNUP!", 4, (0, 0, 0))

    # Main white Neo-Brutalist card
    draw_box(64, 165, 1072, 395, (0xFF, 0xFF, 0xFF), border=6, shadow=10)
    draw_box(110, 210, 390, 56, (0xFF, 0xE1, 0x35), border=4, shadow=5)
    draw_text(132, 224, f"{count} FREE TOOLS", 4, (0, 0, 0))

    draw_text(110, 310, "ALL THE TOOLS YOU NEED.", 7, (0, 0, 0))
    draw_text(110, 385, "ZERO BLOAT.", 7, (0, 0, 0))
    draw_text(110, 475, "100% CLIENT-SIDE WEB UTILITIES", 4, (0x00, 0xA8, 0xB5))

    def chunk(tag, data):
        return struct.pack("!I", len(data)) + tag + data + struct.pack("!I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    raw = bytearray()
    stride = W * 3
    for y in range(H):
        raw.append(0)
        raw.extend(buf[y * stride : (y + 1) * stride])

    png = bytearray(b"\x89PNG\r\n\x1a\n")
    png += chunk(b"IHDR", struct.pack("!IIBBBBB", W, H, 8, 2, 0, 0, 0))
    png += chunk(b"IDAT", zlib.compress(bytes(raw), 6))
    png += chunk(b"IEND", b"")
    out_path.write_bytes(bytes(png))


# Site-wide Support (donation) button: header + mobile menu, linking to the
# owner's Paystack donation page. Plain anchor, no external assets; the
# coffee-cup icon is inline SVG.
SUPPORT_BTN = (
    '<a href="https://paystack.shop/pay/x71kpz8ayh" target="_blank" rel="noopener" '
    'class="support-btn" aria-label="Support Tool Kraft (opens Paystack donation page in a new tab)">'
    '<svg class="support-icon" viewBox="0 0 24 24" aria-hidden="true">'
    '<path d="M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9Z" fill="#FFE135" stroke="#0f0f0f" stroke-width="2" stroke-linejoin="round"/>'
    '<path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" fill="none" stroke="#0f0f0f" stroke-width="2" stroke-linecap="round"/>'
    '<path d="M8.5 3.5c0 1.1.9 1.3.9 2.4M12 3.5c0 1.1.9 1.3.9 2.4" fill="none" stroke="#0f0f0f" stroke-width="1.8" stroke-linecap="round"/>'
    '</svg>Support</a>'
)

def nav_html(prefix: str, active_cat: str = "") -> str:
    return f"""  <header class="navbar">
    <div class="nav-inner">
      <a href="{prefix}" class="brand" aria-label="Tool Kraft Home">
        <span class="brand-title">TOOL KRAFT</span>
        <span class="brand-sub">[ 100% CLIENT-SIDE ]</span>
      </a>
      <nav class="nav-links" aria-label="Primary navigation">
        <a href="{prefix}" class="nav-link">ALL TOOLS</a>
        <a href="{prefix}pdf/" class="nav-link">PDF</a>
        <a href="{prefix}image/" class="nav-link">IMAGES</a>
        <a href="{prefix}developer/" class="nav-link">DEV UTILS</a>
        <a href="{prefix}utilities/" class="nav-link">UTILITIES</a>
      </nav>
      <div class="nav-actions">
        {SUPPORT_BTN}
        <button type="button" id="mobileMenuBtn" class="mobile-menu-btn" aria-expanded="false" aria-controls="mobileNav" aria-label="Toggle navigation menu">MENU</button>
        <button type="button" id="themeToggle" class="theme-toggle" aria-label="Toggle dark mode" aria-pressed="false">DARK</button>
        <div class="badge-starburst" aria-label="No signup required">
          <svg viewBox="0 0 120 120" class="star-svg" aria-hidden="true">
            <polygon points="60,2 72,18 92,10 92,30 112,34 102,52 118,64 100,76 106,96 86,94 82,114 64,102 48,118 42,98 22,104 26,84 6,80 18,62 2,50 20,38 14,18 34,20 40,2" fill="#FF6B6B" stroke="#000" stroke-width="4" stroke-linejoin="round"/>
          </svg>
          <span class="star-text">NO SIGNUP<br />REQUIRED!</span>
        </div>
      </div>
    </div>
    <nav id="mobileNav" class="mobile-nav hidden" aria-label="Mobile navigation">
      {SUPPORT_BTN}
      <a href="{prefix}" class="nav-link">ALL TOOLS</a>
      <a href="{prefix}pdf/" class="nav-link">PDF</a>
      <a href="{prefix}image/" class="nav-link">IMAGES</a>
      <a href="{prefix}developer/" class="nav-link">DEV UTILS</a>
      <a href="{prefix}utilities/" class="nav-link">UTILITIES</a>
    </nav>
  </header>"""


def footer_html(prefix: str, categories: list) -> str:
    cat_links = " ".join(
        f'<a href="{prefix}{c["id"]}/">{html.escape(c["label"])} ({c["count"]})</a>'
        for c in categories
        if c["id"] != "all"
    )
    return f"""  <footer class="footer">
    <div class="footer-cat-bar">{cat_links}</div>
    <div class="footer-inner">
      <span class="footer-brand">TOOL KRAFT</span>
      <div class="footer-links">
        <a href="{prefix}guides/">Guides</a>
        <a href="mailto:contact@toolkraft.cc">Contact</a>
        <a href="https://paystack.shop/pay/x71kpz8ayh" target="_blank" rel="noopener">Support</a>
        <a href="{prefix}llms.txt">llms.txt</a>
        <a href="{prefix}sitemap.xml">sitemap.xml</a>
        <a href="{prefix}robots.txt">robots.txt</a>
      </div>
      <span class="footer-note">576 Tools · 12 Categories · Zero Bloat · 100% Client-Side</span>
    </div>
  </footer>"""


_LINK_RE = re.compile(r"\[([^\]]+)\]\(t:([a-z0-9-]+)\)")


def md_links(text: str, tool_base: str) -> str:
    """Render [label](t:tool-id) inline links pointing at sibling tool pages."""
    return _LINK_RE.sub(lambda m: f'<a href="{tool_base}{m.group(2)}/">{m.group(1)}</a>', text)


GUIDES = [
    {
        "slug": "merge-pdf-offline",
        "title": "How to merge PDF files without uploading them",
        "desc": "Combine multiple PDFs on your own device using your browser, with control over page order and rotation.",
        "tool_id": "pdf-merge",
        "tool_label": "Open Merge PDF",
        "extra_links": [("pdf-studio", "PDF Studio"), ("pdf-split", "Split PDF"), ("pdf-compress", "Compress PDF")],
        "sections": [
            {
                "h": "Why online PDF mergers are a privacy risk",
                "ps": [
                    "Most online PDF mergers upload your contracts, tax forms, or scans to a remote server before stitching them together. If you handle private records, sending files across the wire just to reorder a few pages is an unnecessary risk."
                ],
            },
            {
                "h": "How the browser-only merge works",
                "ps": [
                    "[Merge PDF](t:pdf-merge) and [PDF Studio](t:pdf-studio) run the entire job inside your browser tab using pdf-lib and pdf.js. When you pick files, the browser reads their bytes straight from disk into memory, renders page thumbnails on a local canvas, and writes a new PDF blob when you click export."
                ],
            },
            {
                "h": "Merging step by step",
                "ps": [
                    "Open Merge PDF, select two or more PDFs, and check the page range or order. If you want to drag individual pages into a different sequence or remove cover sheets first, open PDF Studio to see every page thumbnail before exporting."
                ],
            },
            {
                "h": "After the download",
                "ps": [
                    "Once you download the combined file and close the tab, nothing remains on any external machine because no network transfer took place. Need the opposite operation later? [Split PDF](t:pdf-split) divides a document the same way, and [Compress PDF](t:pdf-compress) shrinks the result for email."
                ],
            },
        ],
    },
    {
        "slug": "compress-images-locally",
        "title": "How to shrink PNG and JPEG files in your browser",
        "desc": "Reduce image file size with HTML5 Canvas quality controls and format conversion before uploading to the web.",
        "tool_id": "image-compress",
        "tool_label": "Open Image Compressor",
        "extra_links": [("image-convert", "Image Converter"), ("photo-editor", "Photo Editor"), ("screenshot-studio", "Screenshot Studio")],
        "sections": [
            {
                "h": "Why large images are a problem",
                "ps": [
                    "Large screenshots and camera photos slow down web pages and hit email attachment limits. Converting a 4 MB PNG screenshot to JPEG or WebP at 0.80 quality often cuts the file size by 70 percent with little visible difference."
                ],
            },
            {
                "h": "How local compression works",
                "ps": [
                    "The [Image Compressor](t:image-compress) loads your photo onto an offscreen HTML5 Canvas and re-encodes it locally. You can switch between JPEG and WebP, adjust the quality slider, and compare the original kilobytes against the compressed output before saving."
                ],
            },
            {
                "h": "Choosing the right format",
                "ps": [
                    "For UI screenshots with sharp text, WebP usually keeps edges cleaner than JPEG at the same file size. If you need transparency around a logo or rounded corners, keep PNG and trim dimensions first in the [Image Resizer](t:image-resize). For photos headed to the web, [Image Converter](t:image-convert) handles one-off format swaps."
                ],
            },
        ],
    },
    {
        "slug": "calculate-work-hours-and-breaks",
        "title": "How to calculate work hours, breaks, and decimal time",
        "desc": "Turn clock-in and clock-out times into net shift hours, overtime totals, and decimal numbers for timesheets.",
        "tool_id": "work-hours-calculator",
        "tool_label": "Open Work Hours Calculator",
        "extra_links": [("decimal-time-converter", "Decimal Time Converter"), ("time-calculator", "Time Calculator"), ("business-days-calculator", "Business Days Calculator")],
        "sections": [
            {
                "h": "Why timesheets ask for decimal hours",
                "ps": [
                    "Payroll forms and client invoices usually ask for decimal hours like 7.75 instead of 7 hours and 45 minutes. Doing that conversion in your head across a five-day week leads to rounding mistakes."
                ],
            },
            {
                "h": "Calculating a shift with breaks",
                "ps": [
                    "In the [Work Hours & Break Calculator](t:work-hours-calculator), enter your shift start time, end time, and unpaid break in minutes. The tool subtracts the break, displays net hours and minutes, splits out anything over 8 hours as overtime, and multiplies by an optional hourly rate."
                ],
            },
            {
                "h": "Converting a total you already have",
                "ps": [
                    "If you already have a sum like 02:45:00 from the [Time Calculator](t:time-calculator) and only need the billing figure, open the [Decimal Time Converter](t:decimal-time-converter) to switch between HH:MM:SS and decimal hours in either direction. Working across multiple days? The [Business Days Calculator](t:business-days-calculator) handles weekends and holidays."
                ],
            },
        ],
    },
    {
        "slug": "check-files-without-uploading",
        "title": "How browser tools process files without a server",
        "desc": "How Web Crypto, Canvas, and Web Audio handle hashes, files, and media directly on your machine.",
        "tool_id": "file-inspector",
        "tool_label": "Open File Inspector",
        "extra_links": [("hash-generator", "Hash Generator"), ("password-generator", "Password Generator"), ("json-formatter", "JSON Formatter")],
        "sections": [
            {
                "h": "What happens when you drop a file",
                "ps": [
                    "When you drop a file onto a Tool Kraft page, the browser hands JavaScript a local File handle. Reading that handle stays inside your computer's RAM, much like opening a file in a desktop text editor."
                ],
            },
            {
                "h": "The browser APIs doing the work",
                "ps": [
                    "Tools such as the [Hash Generator](t:hash-generator) and [File Inspector](t:file-inspector) pass those local bytes to the browser's built-in Web Crypto API (crypto.subtle.digest). Image editors draw pixels onto a local Canvas element, and audio tools decode waveforms through Web Audio \\u2014 every one of these runs on standards your browser already ships."
                ],
            },
            {
                "h": "Verify it yourself",
                "ps": [
                    "You can verify this yourself in your browser's Developer Tools Network tab: once the page scripts finish loading, running a hash, formatting JSON, or compressing a photo triggers zero outbound upload requests."
                ],
            },
        ],
    },
]


# Hand-written steps and FAQs for the tools that got dedicated per-tool
# workspaces (image / pdf / media "depth" increment). Copy describes the
# dedicated UI, not the generic category behavior.
DEDICATED_TOOL_COPY: dict = {
    "image-compress": {
        "steps": [
            "Choose the image you want to shrink; it is read straight from your device.",
            "Pick an output format (WebP, JPEG or PNG), set the quality slider and optionally cap the width.",
            "Compare the compressed size with the original in the stats row, then download the smaller file."
        ],
        "faqs": [
            ("Which format compresses most?", "WebP usually produces the smallest files at good quality, JPEG is the universal runner-up, and PNG stays lossless — with PNG most savings come from capping the width instead."),
            ("Does compression upload my photo?", "No. The image is re-encoded on an HTML5 canvas inside your browser and downloaded directly.")
        ]
    },
    "image-resize": {
        "steps": [
            "Select the image; its original size is shown so you can see what you are scaling from.",
            "Enter exact width and height with the aspect lock keeping proportions, or pick a quick scale like 50%.",
            "Choose the output format and download the resized image."
        ],
        "faqs": [
            ("Will my image get stretched?", "Not with the aspect lock on: changing one side recalculates the other so the proportions never change."),
            ("Can I upscale an image?", "Yes, but expect some softness above about 150% — upscaling invents pixels that were never captured. Downscaling looks clean.")
        ]
    },
    "image-convert": {
        "steps": [
            "Select one image or a whole batch; each file is converted separately.",
            "Pick the target format — PNG, JPEG or WebP — and, for JPEG, the color that fills transparent areas.",
            "Download each converted file from its own result row with the before/after sizes shown."
        ],
        "faqs": [
            ("What happens to transparency in JPEG?", "JPEG has no transparency, so transparent pixels are filled with the background color you pick (white by default). Keep PNG or WebP to preserve it."),
            ("Can it convert AVIF or BMP?", "Yes on current Chrome, Edge and Firefox, which decode those formats natively; other browsers may refuse. Animated GIFs convert using their first frame.")
        ]
    },
    "circle-crop": {
        "steps": [
            "Choose the photo you want as a round avatar or icon.",
            "Set the output size and use the focus sliders to center a face or logo inside the circle.",
            "Download the square PNG with transparent corners."
        ],
        "faqs": [
            ("Why a square image with a circle?", "Platforms mask avatars into circles inside square frames; a PNG with transparent corners looks right everywhere without re-cropping."),
            ("Is the result really transparent?", "Yes — the corners are transparent PNG, so the circle survives on any background.")
        ]
    },
    "image-watermark": {
        "steps": [
            "Select the image and type your watermark text.",
            "Tune position, size, opacity, color and outline while watching the live preview.",
            "Download the watermarked PNG."
        ],
        "faqs": [
            ("What opacity should a watermark use?", "Around 0.4–0.7 is the sweet spot: visible without shouting. The dark outline keeps light text readable on bright photos."),
            ("Can I watermark many photos?", "This page handles one image at a time with full control; run it per photo or use a batch tool for identical settings across a folder.")
        ]
    },
    "pdf-merge": {
        "steps": [
            "Select two or more PDF files; each shows its page count in the ordered list.",
            "Reorder with the arrows until the sequence is right.",
            "Click Merge and download the combined PDF."
        ],
        "faqs": [
            ("Is there a file or page limit?", "No artificial cap — merging happens in your browser's memory, so the practical limit is your device's RAM."),
            ("Do my files get uploaded?", "No. pdf-lib copies pages between in-memory documents inside your tab.")
        ]
    },
    "pdf-split": {
        "steps": [
            "Select the PDF; its total page count is shown after reading.",
            "Choose every-page mode or enter custom ranges like 1-3, 4-6, 7.",
            "Download each split piece from its own link, named by page range."
        ],
        "faqs": [
            ("How do I split into chapters?", "Use custom ranges: type each chapter's pages as a comma-separated range (1-12, 13-40, 41-58) and each becomes its own PDF."),
            ("Does splitting change quality?", "No — pages are copied losslessly between PDFs with pdf-lib; no rendering or re-encoding happens.")
        ]
    },
    "pdf-to-jpg": {
        "steps": [
            "Select the PDF to convert.",
            "Pick the resolution (1× screen, 2× recommended, 3× print) and the Convert button.",
            "Download each page as its own JPG (or PNG/WebP) from the results list."
        ],
        "faqs": [
            ("Which resolution should I pick?", "2× (~144 DPI) is right for sharing and screens; 3× when the image will be printed or zoomed; 1× for quick previews."),
            ("Can I get PNG or WebP instead?", "Yes — the same converter powers the PDF to PNG and PDF to WebP pages; this one defaults to JPG.")
        ]
    },
    "pdf-viewer": {
        "steps": [
            "Open the PDF; it renders on a local canvas through pdf.js.",
            "Move between pages with the buttons or your keyboard's arrow keys.",
            "Zoom between 60% and 200% for dense pages."
        ],
        "faqs": [
            ("Is viewing here more private than the browser's default viewer?", "The file is read from your disk and rendered inside this tab — there is no upload step, so sensitive documents stay local."),
            ("Can I navigate with the keyboard?", "Yes, the left and right arrow keys flip pages once the viewer area has focus.")
        ]
    },
    "audio-trimmer": {
        "steps": [
            "Load an audio file; its waveform is drawn locally after decoding.",
            "Drag the Start and End sliders to cover the section you want, watching the yellow selection band.",
            "Preview the selection, then export it as a WAV download."
        ],
        "faqs": [
            ("What format is the export?", "16-bit PCM WAV — a lossless copy of exactly the samples you selected, with no extra compression artifacts."),
            ("Can it save MP3?", "No — MP3 encoding is not done here, and the page says so honestly. Export WAV and re-encode in your audio app if you need a smaller file.")
        ]
    },
    "audio-waveform": {
        "steps": [
            "Select any audio file; it is decoded and drawn as a waveform.",
            "Read the stats: duration, channels, sample rate, peak level and sample count.",
            "Download the waveform drawing as a PNG if you want it for notes or slides."
        ],
        "faqs": [
            ("What does the peak level mean?", "It is the loudest sample in dBFS — 0 dB touches digital full scale, a very low peak means the file will need volume normalization."),
            ("Does it work on long files?", "Yes, decoding is local; only your device's memory sets the practical limit.")
        ]
    },
    "audio-converter": {
        "steps": [
            "Select an audio file (MP3, M4A, OGG, WAV and more are decoded by your browser).",
            "Choose a sample rate — keep the original, or resample to 48, 44.1 or 22.05 kHz.",
            "Convert and download the 16-bit PCM WAV."
        ],
        "faqs": [
            ("Does converting to WAV improve quality?", "No — it prevents further loss by giving editors uncompressed PCM, but it cannot restore what a lossy source already discarded."),
            ("Why is the WAV bigger than my MP3?", "Because it is uncompressed audio; that size is the point, not a bug.")
        ]
    },
    "extract-audio": {
        "steps": [
            "Select a video (MP4, WebM and other browser-decodable formats).",
            "Click Extract — the audio track is decoded locally, video frames untouched.",
            "Download the audio as a WAV file."
        ],
        "faqs": [
            ("Does the video quality change?", "The video is not modified at all — only its audio track is decoded and saved; the source file stays exactly as it is."),
            ("Which videos work?", "Ones your browser can decode: MP4 with AAC and WebM with Opus/Vorbis are the reliable cases; DRM-protected streams will not decode.")
        ]
    },
    "video-thumbnails": {
        "steps": [
            "Select a video; it is read and decoded locally.",
            "Choose how many frames to grab (1–12) and the capture width.",
            "Download the frames you like as PNGs from the result grid."
        ],
        "faqs": [
            ("How are frames chosen?", "Evenly spaced across the whole timeline, so you see the video's arc without scrubbing through it."),
            ("What resolution are the PNGs?", "The width you pick (480/720/1080 px) with the video's own aspect ratio, captured losslessly as PNG.")
        ]
    }
}

def build_tool_copy(t: dict, clabel: str) -> tuple[list[str], list[tuple[str, str]]]:
    tid = t["id"]
    title = t["title"]
    cat = t["category"]

    # Hand-written steps/FAQs for tools with dedicated workspaces (the
    # per-tool "depth" layer in the JS engines). These describe what the
    # dedicated UI actually does, instead of the generic category copy.
    dedicated = DEDICATED_TOOL_COPY.get(tid)
    if dedicated:
        return dedicated["steps"], dedicated["faqs"]

    if cat == "pdf":
        if "merge" in tid or "studio" in tid or "organizer" in tid:
            steps = [
                f"Pick one or more PDF files from your device in {title}.",
                "Check the page order, rotate pages if needed, or remove pages you do not want to keep.",
                "Click the export button to build and download the updated PDF locally via pdf-lib."
            ]
        elif "text-to-pdf" in tid or "markdown-to-pdf" in tid:
            steps = [
                f"Paste or type your text into {title}.",
                "Review the line breaks before creating the document.",
                "Click Generate PDF to download a clean PDF straight from your browser."
            ]
        else:
            steps = [
                f"Choose your PDF file in {title}; the browser reads it locally without uploading.",
                "Set optional page ranges, rotation angles, watermarks, or page numbering.",
                "Run the tool and save the resulting PDF file to your computer."
            ]
        faqs = [
            (f"Is there a file size or page limit in {title}?", "Tool Kraft sets no artificial cap. Processing speed depends only on your browser memory and device CPU."),
            ("Do my PDFs get sent to a server?", "No. Both pdf.js previews and pdf-lib edits execute inside your browser tab.")
        ]
    elif cat == "image":
        steps = [
            f"Upload an image from your computer or drop it onto {title}.",
            "Adjust the format, quality, dimensions, filter, or crop area while watching the live canvas preview.",
            "Click Download to save the finished image file."
        ]
        faqs = [
            ("Which image formats can I use?", "You can load PNG, JPEG, WebP, GIF, or SVG files supported by your browser and export to PNG, JPEG, or WebP."),
            ("Does compressing or editing upload my photos?", "No. All pixel operations run locally on an HTML5 Canvas element.")
        ]
    elif cat == "data":
        steps = [
            f"Paste CSV or JSON data into {title}, or drop a local data file onto the homepage.",
            "Pick the output format you need (JSON, CSV, Markdown table, or SQL INSERT) or deduplicate rows.",
            "Copy the converted output or inspect the column counts and bar chart."
        ]
        faqs = [
            ("Can I convert both CSV to JSON and JSON to CSV?", "Yes. Switch between JSON, CSV, Markdown tables, and SQL INSERT statements in the same workspace."),
            ("Are sensitive spreadsheets safe to paste here?", "Yes. Parsing and formatting happen in browser memory with no network requests.")
        ]
    elif cat == "developer":
        steps = [
            f"Paste your code, payload, or query string into {title}.",
            "Use the action buttons to format, validate, decode, or compute the output.",
            "Copy the clean result directly to your clipboard."
        ]
        faqs = [
            (f"Does {title} work offline?", "Yes. After the page loads, every parser, encoder, and Web Crypto calculation works without an internet connection."),
            ("Can I link directly to this tool?", "Yes. Bookmark this page URL or click SHARE to copy the direct link.")
        ]
    elif cat == "text":
        steps = [
            f"Type or paste your text into {title}.",
            "Run the formatting, cleanup, or comparison option you need.",
            "Check the live output and copy the cleaned text."
        ]
        faqs = [
            ("Is pasted text stored anywhere?", "No. Text stays in the active tab only and clears when you close or reload the page."),
            ("How long can the input text be?", "You can process articles, logs, or lists as large as your browser textarea comfortably handles.")
        ]
    elif cat == "design":
        steps = [
            f"Pick colors, adjust layout sliders, or paste SVG/diagram code into {title}.",
            "Check the live preview box to confirm spacing, contrast, or visual alignment.",
            "Copy the generated CSS, JSX, or SVG output into your codebase."
        ]
        faqs = [
            ("Are the generated CSS and SVG snippets ready to copy?", "Yes. Every rule uses standard CSS or SVG syntax with no framework lock-in."),
            ("Does the color contrast tool check WCAG ratios?", "Yes. Color contrast checks follow standard WCAG AA (4.5:1) and AAA (7:1) luminance formulas.")
        ]
    elif cat == "security":
        steps = [
            f"Enter your text, passphrase, or file into {title}.",
            "Generate keys, hashes, or encrypted output using the browser Web Crypto API.",
            "Copy the result directly; nothing is logged or transmitted."
        ]
        faqs = [
            ("How are random passwords and keys generated?", "Tool Kraft uses crypto.getRandomValues and crypto.subtle rather than Math.random()."),
            ("Are passphrases or encrypted notes sent over the network?", "No. Encryption, hashing, and redaction happen entirely inside your browser.")
        ]
    elif cat == "business":
        steps = [
            f"Fill in your business details, client fields, or revenue figures in {title}.",
            "Review the calculated subtotals, taxes, margins, or document preview as you type.",
            "Use Print / Save as PDF to export a copy for your records."
        ]
        faqs = [
            ("Do I need an account to print or save a PDF?", "No. Click Print / Save as PDF and choose Save as PDF in your browser print dialog."),
            ("Are my client names or prices saved on a server?", "No. Everything stays in your open tab.")
        ]
    elif cat == "media":
        steps = [
            f"Select a local audio, video, or subtitle file in {title} (or adjust frequency/recorder controls).",
            "Preview playback, capture a video frame, or shift subtitle timestamps.",
            "Download the exported PNG, audio recording, or updated subtitle text."
        ]
        faqs = [
            ("Does video or audio upload to a server?", "No. Playback, metadata checks, and frame extraction use local browser object URLs."),
            ("Which subtitle formats are supported?", "You can shift SubRip (.srt) timestamps and convert between WebVTT (.vtt) and SRT.")
        ]
    elif cat == "files":
        steps = [
            f"Select one or more local files in {title}.",
            "Inspect file signatures, view the hex header, verify SHA-256 digests, or bundle files into a ZIP.",
            "Copy the checksum or download the generated archive."
        ]
        faqs = [
            ("How does file type detection work?", "File Inspector reads the first bytes of your file locally to spot PNG, JPEG, PDF, and ZIP magic headers."),
            ("Can I create a ZIP without uploading?", "Yes. The ZIP builder packages selected files in browser memory and downloads a standard .zip file.")
        ]
    elif cat == "social":
        steps = [
            f"Choose a platform size or paste your post draft into {title}.",
            "Check character counts, add UTM tags, or customize the canvas headline and background.",
            "Copy your formatted post URL or download the graphic as PNG."
        ]
        faqs = [
            ("Which social image sizes are included?", "Presets cover Instagram square and story, X/Twitter, LinkedIn, and YouTube thumbnails."),
            ("Are UTM links tracked by Tool Kraft?", "No. URLs are built locally in your browser.")
        ]
    else:
        steps = [
            f"Enter your starting values, dates, or time inputs in {title}.",
            "Switch units or adjust options to see updated numbers immediately.",
            "Copy any calculated value or save the generated output."
        ]
        faqs = [
            (f"How accurate are the calculations in {title}?", "Conversions and date math run directly in JavaScript using standard formulas and your browser Intl API."),
            ("Does this calculator require an internet connection?", "Once loaded, all unit conversions, time math, and timers run offline.")
        ]

    return steps, faqs


def main() -> None:
    src = (ROOT / "js" / "catalog-551.js").read_text(encoding="utf-8")
    categories = json.loads(re.search(r"export const CATEGORIES_12 = (\[[\s\S]*?\]);\s*export const CATALOG_551", src).group(1))
    tools = json.loads(re.search(r"export const CATALOG_551 = (\[[\s\S]*\]);\s*$", src).group(1))
    cat_label = {c["id"]: c["label"] for c in categories}

    # 1. Generate raster og-image.png
    generate_og_png(ROOT / "og-image.png", len(tools))

    # Group tools by category
    by_cat = {}
    for t in tools:
        by_cat.setdefault(t["category"], []).append(t)

    # 2. Generate 12 static category pages
    for c in categories:
        cid = c["id"]
        if cid == "all":
            continue
        clabel = c["label"]
        items = by_cat.get(cid, [])
        cat_dir = ROOT / cid
        cat_dir.mkdir(parents=True, exist_ok=True)
        canonical = f"{BASE_URL}/{cid}/"
        title = f"{clabel} Tools ({len(items)}) | Free Local Browser Tools | TOOL KRAFT"
        desc = f"Browse {len(items)} free, 100% client-side {clabel.lower()} tools in your browser. Zero uploads, no sign-up."
        ld = json.dumps({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": f"{clabel} Tools",
            "url": canonical,
            "description": desc,
        })
        cards_html = "\n".join(
            f"""        <article class="tool-card {t.get('theme', '')}">
          <div class="card-top">
            <div class="card-icon" aria-hidden="true">{html.escape(t['icon'])}</div>
            <div class="card-meta">
              <h2 class="card-title">{html.escape(t['title'])}</h2>
              <div class="card-tags"><span class="tag">{html.escape(cid)}</span><span class="tag">LOCAL</span></div>
            </div>
          </div>
          <p class="card-desc">{html.escape(t['desc'])}</p>
          <div class="modal-actions" style="margin-top:auto;">
            <a href="../tools/{t['id']}/" class="btn {t.get('btnClass', 'btn-lavender')}" style="width:100%;">OPEN {html.escape(t['title'].upper())}</a>
          </div>
        </article>"""
            for t in items
        )

        page_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{html.escape(title)}</title>
  <meta name="description" content="{html.escape(desc)}" />
  <meta name="theme-color" content="#FFE135" />
  <link rel="canonical" href="{canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Tool Kraft" />
  <meta property="og:title" content="{html.escape(title)}" />
  <meta property="og:description" content="{html.escape(desc)}" />
  <meta property="og:url" content="{canonical}" />
  <meta property="og:image" content="{BASE_URL}/og-image.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <script type="application/ld+json">{ld}</script>
  <link rel="icon" href="../favicon.svg" type="image/svg+xml" />
  <link rel="manifest" href="../manifest.webmanifest" />
  {CSP_META}
  <link rel="stylesheet" href="../fonts/fonts.css" />
  <link rel="stylesheet" href="../styles.css?v=14" />
  <script src="../js/vendor/posthog-init.js" defer></script>{ADSENSE_TAG}
</head>
<body>
{nav_html("../", cid)}
  <main class="main-wrap">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../">Home</a> / <span>{html.escape(clabel)} Tools</span>
    </nav>
    <section class="hero" style="text-align:left;margin-bottom:24px;">
      <h1 class="hero-title">{html.escape(clabel)} Tools ({len(items)})</h1>
      <p class="hero-sub" style="margin-bottom:0;">{html.escape(desc)}</p>
    </section>
    <section class="tools-section" aria-label="{html.escape(clabel)} tools">
      <div class="tools-grid">
{cards_html}
      </div>
    </section>
  </main>
{footer_html("../", categories)}
  <script type="module" src="../js/tool-page.js?v=12"></script>
</body>
</html>
"""
        (cat_dir / "index.html").write_text(page_html, encoding="utf-8")

    # 3. Generate 576 static tool pages
    for idx, t in enumerate(tools):
        tid = t["id"]
        cid = t["category"]
        clabel = cat_label.get(cid, cid.title())
        t_dir = ROOT / "tools" / tid
        t_dir.mkdir(parents=True, exist_ok=True)
        canonical = f"{BASE_URL}/tools/{tid}/"
        title = t.get("seoTitle") or f"{t['title']} | Free Local Browser Tool | TOOL KRAFT"
        desc = t.get("seoDesc") or f"{t['desc']} Runs 100% locally in your browser with zero uploads and no signup."
        ld_app = json.dumps({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": t["title"],
            "applicationCategory": "UtilitiesApplication",
            "operatingSystem": "Any",
            "url": canonical,
            "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
            "description": desc,
        })
        ld_crumb = json.dumps({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{BASE_URL}/"},
                {"@type": "ListItem", "position": 2, "name": clabel, "item": f"{BASE_URL}/{cid}/"},
                {"@type": "ListItem", "position": 3, "name": t["title"], "item": canonical},
            ],
        })
        steps, faqs = build_tool_copy(t, clabel)
        ld_faq = json.dumps({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
                for q, a in faqs
            ],
        })
        steps_html = "\n".join(f"          <li>{html.escape(s)}</li>" for s in steps)
        faqs_html = "\n".join(
            f'        <div class="faq-card"><h3>{html.escape(q)}</h3><p>{html.escape(a)}</p></div>'
            for q, a in faqs
        )
        cat_peers = [p for p in by_cat.get(cid, []) if p["id"] != tid]
        related = cat_peers[:6]
        rel_html = "\n".join(
            f'        <a href="../{r["id"]}/" class="related-link"><strong>{html.escape(r["title"])}</strong><span>{html.escape(r["desc"])}</span></a>'
            for r in related
        )

        # Optional keyword-targeted guide sections, curated per tool in the
        # catalog (honest educational prose; rendered between FAQs and RELATED).
        seo_secs_html = ""
        for num, s in enumerate(t.get("seoSections") or [], 1):
            if not s.get("h"):
                continue
            ps = "\n".join(
                f'        <p>{md_links(html.escape(p), "../")}</p>' for p in s.get("ps", [])
            )
            seo_secs_html += f"""
    <section class="about-strip" style="margin-top:28px;">
      <div class="pillar-card">
        <span class="pillar-num">{num:02d}</span>
        <h2>{html.escape(s['h'])}</h2>
{ps}
      </div>
    </section>"""

        # Optional contextual cross-site resource link (sister site, curated
        # per tool in the catalog; only rendered when the entry defines one).
        xref = t.get("xref")
        if xref and xref.get("url") and xref.get("text"):
            xref_line = (
                html.escape(xref["text"])
                .replace("[[", f'<a href="{html.escape(xref["url"], quote=True)}">', 1)
                .replace("]]", "</a>", 1)
            )
            xref_html = f'\n    <p class="related-xref">{xref_line}</p>'
        else:
            xref_html = ""

        page_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{html.escape(title)}</title>
  <meta name="description" content="{html.escape(desc)}" />
  <meta name="theme-color" content="#FFE135" />
  <link rel="canonical" href="{canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Tool Kraft" />
  <meta property="og:title" content="{html.escape(title)}" />
  <meta property="og:description" content="{html.escape(desc)}" />
  <meta property="og:url" content="{canonical}" />
  <meta property="og:image" content="{BASE_URL}/og-image.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{html.escape(title)}" />
  <meta name="twitter:description" content="{html.escape(desc)}" />
  <meta name="twitter:image" content="{BASE_URL}/og-image.png" />
  <script type="application/ld+json">{ld_app}</script>
  <script type="application/ld+json">{ld_crumb}</script>
  <script type="application/ld+json">{ld_faq}</script>
  <link rel="icon" href="../../favicon.svg" type="image/svg+xml" />
  <link rel="manifest" href="../../manifest.webmanifest" />
  {CSP_META}
  <link rel="stylesheet" href="../../fonts/fonts.css" />
  <link rel="stylesheet" href="../../styles.css?v=14" />
  <script src="../../js/vendor/posthog-init.js" defer></script>{ADSENSE_TAG}
</head>
<body data-tool-id="{html.escape(tid)}">
{nav_html("../../", cid)}
  <main class="main-wrap">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../../">Home</a> / <a href="../../{cid}/">{html.escape(clabel)}</a> / <span>{html.escape(t['title'])}</span>
    </nav>
    <div class="tool-page-head">
      <div>
        <h1 class="hero-title" style="text-align:left;margin-bottom:8px;">{html.escape(t['title'])}</h1>
        <p class="hero-sub" style="text-align:left;margin-bottom:0;">{html.escape(t['desc'])}</p>
      </div>
      <button type="button" id="shareToolBtn" class="modal-share" aria-label="Copy shareable tool link">SHARE</button>
    </div>
    <section aria-label="{html.escape(t['title'])} workspace" class="tool-workspace-card">
      <div id="toolWorkspace" class="modal-body" style="padding:0;">Loading workspace...</div>
    </section>
    <section class="about-strip" style="margin-top:32px;">
      <div class="pillar-card">
        <span class="pillar-num">HOW TO USE</span>
        <h2>How to use {html.escape(t['title'])}</h2>
        <ol class="steps-list">
{steps_html}
        </ol>
      </div>
    </section>
    <section class="about-strip" style="margin-top:28px;">
      <h2 class="section-heading">Common questions</h2>
      <div class="faq-grid">
{faqs_html}
      </div>
    </section>{seo_secs_html}
    <section class="about-strip" style="margin-top:28px;">
      <h2 class="section-heading">RELATED {html.escape(clabel.upper())} TOOLS</h2>
      <div class="related-grid">
{rel_html}
      </div>{xref_html}
    </section>
  </main>
{footer_html("../../", categories)}
  <div id="toast" class="toast hidden" role="status" aria-live="polite">Copied to clipboard!</div>
  <script type="module" src="../../js/tool-page.js?v=12"></script>
</body>
</html>
"""
        (t_dir / "index.html").write_text(page_html, encoding="utf-8")

    # 4. Generate static guides (/guides/ and /guides/<slug>/)
    guides_root = ROOT / "guides"
    guides_root.mkdir(parents=True, exist_ok=True)
    guide_cards = []
    for g in GUIDES:
        g_dir = guides_root / g["slug"]
        g_dir.mkdir(parents=True, exist_ok=True)
        g_canon = f"{BASE_URL}/guides/{g['slug']}/"
        g_title = f"{g['title']} | TOOL KRAFT"
        ld_art = json.dumps({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": g["title"],
            "description": g["desc"],
            "url": g_canon,
            "publisher": {"@type": "Organization", "name": "Tool Kraft"},
        })
        if g.get("sections"):
            paras_html = ""
            for s in g["sections"]:
                if not s.get("h"):
                    continue
                ps = "\n".join(
                    f'      <p>{md_links(html.escape(p), "../../tools/")}</p>' for p in s.get("ps", [])
                )
                paras_html += (
                    f'\n      <h2 class="section-heading" style="text-align:left;margin-top:22px;">'
                    f'{html.escape(s["h"])}</h2>\n{ps}'
                )
        else:
            paras_html = "\n".join(f"      <p>{html.escape(p)}</p>" for p in g["paragraphs"])
        extra_html = " ".join(
            f'<a href="../../tools/{eid}/" class="btn btn-white">{html.escape(elabel)}</a>'
            for eid, elabel in g["extra_links"]
        )
        g_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{html.escape(g_title)}</title>
  <meta name="description" content="{html.escape(g['desc'])}" />
  <meta name="theme-color" content="#FFE135" />
  <link rel="canonical" href="{g_canon}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Tool Kraft" />
  <meta property="og:title" content="{html.escape(g_title)}" />
  <meta property="og:description" content="{html.escape(g['desc'])}" />
  <meta property="og:url" content="{g_canon}" />
  <meta property="og:image" content="{BASE_URL}/og-image.png" />
  <script type="application/ld+json">{ld_art}</script>
  <link rel="icon" href="../../favicon.svg" type="image/svg+xml" />
  {CSP_META}
  <link rel="stylesheet" href="../../styles.css?v=14" />
  <script src="../../js/vendor/posthog-init.js" defer></script>{ADSENSE_TAG}
</head>
<body>
{nav_html("../../")}
  <main class="main-wrap">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../../">Home</a> / <a href="../">Guides</a> / <span>{html.escape(g['title'])}</span>
    </nav>
    <article class="guide-article">
      <h1 class="hero-title" style="text-align:left;margin-bottom:10px;">{html.escape(g['title'])}</h1>
      <p class="hero-sub" style="text-align:left;">{html.escape(g['desc'])}</p>
{paras_html}
      <div class="modal-actions" style="margin-top:20px;">
        <a href="../../tools/{g['tool_id']}/" class="btn btn-yellow">{html.escape(g['tool_label'])}</a>
        {extra_html}
      </div>
    </article>
  </main>
{footer_html("../../", categories)}
  <script type="module" src="../../js/tool-page.js?v=12"></script>
</body>
</html>
"""
        (g_dir / "index.html").write_text(g_html, encoding="utf-8")
        guide_cards.append(
            f"""        <article class="tool-card">
          <h2 class="card-title">{html.escape(g['title'])}</h2>
          <p class="card-desc">{html.escape(g['desc'])}</p>
          <div class="modal-actions" style="margin-top:auto;">
            <a href="{g['slug']}/" class="btn btn-yellow" style="width:100%;">READ GUIDE</a>
          </div>
        </article>"""
        )

    guides_index_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Browser Utility Guides | TOOL KRAFT</title>
  <meta name="description" content="Practical guides for merging PDFs, compressing images, calculating work hours, and inspecting files locally in your browser." />
  <link rel="canonical" href="{BASE_URL}/guides/" />
  <link rel="icon" href="../favicon.svg" type="image/svg+xml" />
  {CSP_META}
  <link rel="stylesheet" href="../styles.css?v=14" />
  <script src="../js/vendor/posthog-init.js" defer></script>{ADSENSE_TAG}
</head>
<body>
{nav_html("../")}
  <main class="main-wrap">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="../">Home</a> / <span>Guides</span></nav>
    <section class="hero" style="text-align:left;margin-bottom:24px;">
      <h1 class="hero-title">Browser utility guides</h1>
      <p class="hero-sub" style="margin-bottom:0;">Short walkthroughs for handling PDFs, images, work hours, and file checks directly on your own device.</p>
    </section>
    <div class="tools-grid">
{chr(10).join(guide_cards)}
    </div>
  </main>
{footer_html("../", categories)}
  <script type="module" src="../js/tool-page.js?v=12"></script>
</body>
</html>
"""
    (guides_root / "index.html").write_text(guides_index_html, encoding="utf-8")

    # 5. Regenerate sitemap.xml, llms.txt, llms-full.txt with real path URLs (zero #)
    urls = [f"{BASE_URL}/", f"{BASE_URL}/guides/"]
    urls.extend(f"{BASE_URL}/guides/{g['slug']}/" for g in GUIDES)
    urls.extend(f"{BASE_URL}/{c['id']}/" for c in categories if c["id"] != "all")
    urls.extend(f"{BASE_URL}/tools/{t['id']}/" for t in tools)
    url_xml = "\n".join(f"  <url><loc>{xml_escape(u)}</loc></url>" for u in urls)
    sitemap_xml = f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
{url_xml}
</urlset>
"""
    (ROOT / "sitemap.xml").write_text(sitemap_xml, encoding="utf-8")
    tree = ET.fromstring(sitemap_xml)

    cat_lines = [f"- [{c['label']}]({BASE_URL}/{c['id']}/): {c['count']} tools." for c in categories if c["id"] != "all"]
    guide_lines = [f"- [{g['title']}]({BASE_URL}/guides/{g['slug']}/): {g['desc']}" for g in GUIDES]
    top20 = [f"- [{t['title']}]({BASE_URL}/tools/{t['id']}/): {t['desc']}" for t in tools[:20]]
    llms_txt = f"""# Tool Kraft

> Tool Kraft ({BASE_URL}) is a free collection of {len(tools)} 100% client-side online tools for PDFs, images, data, code, text, design, files, utilities, business, social media, security, and audio/video. Every tool runs locally in your browser with zero uploads and no sign-up.

## Key facts
- Price: free. No account or sign-up required.
- Privacy: files and text are processed locally in the browser and never uploaded.
- Scope: {len(tools)} tools across 12 categories and {len(GUIDES)} guides.
- Each tool has a dedicated static page at {BASE_URL}/tools/<tool-id>/

## Categories
{chr(10).join(cat_lines)}

## Guides
{chr(10).join(guide_lines)}

## Featured & Popular Tools
{chr(10).join(top20)}

## Full Catalog & Sitemap
- [All {len(tools)} tools with descriptions]({BASE_URL}/llms-full.txt)
- [XML Sitemap]({BASE_URL}/sitemap.xml)
"""
    (ROOT / "llms.txt").write_text(llms_txt, encoding="utf-8")

    sections = []
    for c in categories:
        if c["id"] == "all":
            continue
        items = by_cat.get(c["id"], [])
        lines = [f"- [{t['title']}]({BASE_URL}/tools/{t['id']}/): {t['desc']}" for t in items]
        sections.append(f"### {c['label']} ({len(items)})\n" + "\n".join(lines))

    llms_full = f"""# Tool Kraft | Complete Catalog ({len(tools)} Tools)

> Every tool runs 100% locally in your web browser.

## Tools
{chr(10).join(sections)}
"""
    (ROOT / "llms-full.txt").write_text(llms_full, encoding="utf-8")

    patch_adsense_index()

    print("Generated tool pages:", len(tools))
    print("Generated category pages:", len([c for c in categories if c["id"] != "all"]))
    print("Sitemap <url> count:", len(tree))
    print("Sitemap has #:", "#" in sitemap_xml)


def patch_adsense_index() -> None:
    """Keep the hand-written root index.html in sync with the build.

    Root index.html is not generated, so the build rewrites it:
    - its CSP meta is refreshed to the current CSP_POLICY (it would
      otherwise drift when the policy changes);
    - ADSENSE_CLIENT set -> the loader tag is present; unset -> stripped.
    Idempotent either way, so the repo copy stays the untagged source of
    truth and CI builds are reproducible.
    """
    index_path = ROOT / "index.html"
    page = index_path.read_text(encoding="utf-8")
    page = re.sub(
        r'<meta http-equiv="Content-Security-Policy" content="[^"]*" ?/>',
        CSP_META,
        page,
        count=1,
    )
    if ADSENSE_TAG:
        if ADSENSE_MARKER not in page:
            anchor = '<script src="js/vendor/posthog-init.js" defer></script>'
            if anchor not in page:
                raise SystemExit("adsense: posthog anchor not found in index.html")
            page = page.replace(anchor, anchor + "\n  " + ADSENSE_TAG, 1)
    elif ADSENSE_MARKER in page:
        page = re.sub(
            r"\n  <!-- adsense-loader -->.*?</script>",
            "",
            page,
            count=1,
            flags=re.DOTALL,
        )
    index_path.write_text(page, encoding="utf-8")


if __name__ == "__main__":
    main()
