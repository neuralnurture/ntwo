"""Generate the 1200x630 OpenGraph / Twitter card for ntwo.ai."""
import os
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MARK_HIRES = f"{REPO}/assets/images/nn-logo.png"
MARK_GOLD = f"{REPO}/assets/images/nn-logo-gold.png"
OUT = f"{REPO}/public/og-image.png"

FONT_DIR = "/System/Library/Fonts/Supplemental"
def font(name, size):
    return ImageFont.truetype(f"{FONT_DIR}/{name}", size)

F_BLACK = lambda s: font("Arial Black.ttf", s)
F_BOLD = lambda s: font("Arial Bold.ttf", s)
F_REG = lambda s: font("Arial.ttf", s)


def background(size, stops, glows):
    """Base vertical gradient plus soft radial glows, evaluated per pixel at low
    resolution then upscaled. Computing it directly avoids the seams you get from
    pasting fixed-size radial gradients whose bounding box lands inside the canvas.
    """
    w, h = size
    sw, sh = 300, round(300 * h / w)
    small = Image.new("RGB", (sw, sh))
    px = small.load()
    aspect = w / h

    for y in range(sh):
        ty = y / (sh - 1)
        # base vertical gradient
        for i in range(len(stops) - 1):
            p0, c0 = stops[i]
            p1, c1 = stops[i + 1]
            if p0 <= ty <= p1:
                k = (ty - p0) / (p1 - p0) if p1 > p0 else 0
                base = [c0[j] + (c1[j] - c0[j]) * k for j in range(3)]
                break
        for x in range(sw):
            tx = x / (sw - 1)
            col = list(base)
            for (gx, gy), radius, gcol, strength in glows:
                dx = (tx - gx) * aspect
                dy = ty - gy
                d = (dx * dx + dy * dy) ** 0.5
                if d < radius:
                    f = (1 - d / radius) ** 2 * strength
                    col = [col[j] + (gcol[j] - col[j]) * f for j in range(3)]
            px[x, y] = tuple(min(255, max(0, round(c))) for c in col)

    return small.resize((w, h), Image.BICUBIC)


def tint(path, color, opacity=1.0):
    """Recolour line art using its own alpha as the mask."""
    src = Image.open(path).convert("RGBA")
    alpha = src.getchannel("A")
    # If the art is opaque with a light background, key the background out.
    if alpha.getextrema()[0] > 250:
        gray = src.convert("L")
        alpha = gray.point(lambda v: 255 if v < 230 else 0)
    if opacity < 1.0:
        alpha = alpha.point(lambda v: int(v * opacity))
    out = Image.new("RGBA", src.size, color + (0,))
    out.putalpha(alpha)
    return out


def keyed(path):
    """Load artwork, dropping a light opaque background if present."""
    src = Image.open(path).convert("RGBA")
    alpha = src.getchannel("A")
    if alpha.getextrema()[0] > 250:
        gray = src.convert("L")
        alpha = gray.point(lambda v: 255 if v < 235 else 0)
        src.putalpha(alpha)
    return src


def tracked(draw, xy, text, fnt, fill, tracking):
    """Draw text with manual letter-spacing."""
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += draw.textlength(ch, font=fnt) + tracking
    return x


# --- background -------------------------------------------------------------
img = background(
    (W, H),
    stops=[
        (0.00, (10, 15, 31)),
        (0.55, (22, 19, 55)),
        (1.00, (31, 23, 70)),
    ],
    glows=[
        ((0.10, 0.12), 1.05, (37, 99, 235), 0.50),   # blue, top-left
        ((0.92, 0.90), 1.05, (124, 58, 237), 0.52),  # purple, bottom-right
    ],
).convert("RGBA")

# --- watermark mark, bleeding off the right edge ----------------------------
wm_size = 620
wm = tint(MARK_HIRES, (255, 255, 255), 0.07).resize((wm_size, wm_size), Image.LANCZOS)
img.alpha_composite(wm, (W - wm_size + 130, (H - wm_size) // 2))

draw = ImageDraw.Draw(img)
LEFT = 80
TEXT_MAX = 700

# --- brand row --------------------------------------------------------------
mark = keyed(MARK_GOLD).resize((104, 104), Image.LANCZOS)
img.alpha_composite(mark, (LEFT - 6, 58))

draw.text((LEFT + 118, 82), "Neural", font=F_BOLD(38), fill=(255, 255, 255))
nw = draw.textlength("Neural ", font=F_BOLD(38))
draw.text((LEFT + 118 + nw, 82), "Nurture", font=F_REG(38), fill=(226, 232, 240))

# --- live badge -------------------------------------------------------------
badge_y, badge_h = 212, 44
badge_f = F_BOLD(19)
label = "NOW LIVE IN THE US & INDIA"
badge_w = int(sum(draw.textlength(c, font=badge_f) + 1.6 for c in label)) + 84
# Drawn on its own layer: ImageDraw replaces pixels rather than alpha-blending,
# so a translucent fill has to be composited in.
pill = Image.new("RGBA", img.size, (0, 0, 0, 0))
ImageDraw.Draw(pill).rounded_rectangle(
    [LEFT, badge_y, LEFT + badge_w, badge_y + badge_h],
    radius=badge_h // 2, fill=(255, 255, 255, 28), outline=(165, 180, 210, 115), width=2,
)
img.alpha_composite(pill)
draw.ellipse([LEFT + 26, badge_y + 17, LEFT + 36, badge_y + 27], fill=(52, 211, 153))
tracked(draw, (LEFT + 52, badge_y + 13), label, badge_f, (232, 238, 250), 1.6)

# --- headline ---------------------------------------------------------------
head_f = F_BLACK(86)
draw.text((LEFT, 286), "Tiaris is live.", font=head_f, fill=(255, 255, 255))

# --- subline ----------------------------------------------------------------
sub_f = F_REG(31)
sub = ["AI-powered flight search that tells you", "what to book, and why."]
y = 404
for line in sub:
    assert draw.textlength(line, font=sub_f) <= TEXT_MAX, f"subline too wide: {line}"
    draw.text((LEFT, y), line, font=sub_f, fill=(190, 200, 225))
    y += 42

# --- footer -----------------------------------------------------------------
foot_f = F_BOLD(25)
draw.text((LEFT, H - 92), "ntwo.ai", font=foot_f, fill=(255, 255, 255))
sep_x = LEFT + draw.textlength("ntwo.ai", font=foot_f) + 20
draw.text((sep_x, H - 92), "/", font=F_REG(25), fill=(100, 116, 139))
draw.text((sep_x + 22, H - 92), "tiaris.ai", font=foot_f, fill=(167, 180, 252))

# --- gradient accent rule under the footer ----------------------------------
bar = Image.new("RGB", (260, 1))
bp = bar.load()
for x in range(260):
    t = x / 259
    bp[x, 0] = (round(37 + (124 - 37) * t), round(99 + (58 - 99) * t), round(235 + (237 - 235) * t))
img.alpha_composite(bar.convert("RGBA").resize((260, 6), Image.BILINEAR), (LEFT, H - 44))

img.convert("RGB").save(OUT, "PNG", optimize=True)
print(f"wrote {OUT}")
