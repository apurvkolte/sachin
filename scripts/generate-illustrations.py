#!/usr/bin/env python3
"""
Generates the site's original SVG illustrations into /public/images.
Run:  python3 scripts/generate-illustrations.py
Pure-Python, no dependencies. Brand colours are defined in C below.
"""
import os

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "images")
os.makedirs(OUT, exist_ok=True)

C = dict(navy="#0f1e3d", navy2="#182c57", ink="#1b2235", muted="#8a94a8", line="#e6eaf2", soft="#f3f5fa",
         accent="#f26b1d", accent2="#ff9a4d", accentSoft="#fff1e6", teal="#16b29a", tealSoft="#e3f7f2",
         blue="#3b5bdb", blueSoft="#e8edff", red="#e5484d", redSoft="#fde8e8", yellow="#f5b82e", white="#ffffff")
FONT = "Plus Jakarta Sans, Segoe UI, Arial, sans-serif"

# ───────────────────────────────────────────── primitives
def defs():
    return f'''<defs>
<linearGradient id="gA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{C["accent"]}"/><stop offset="1" stop-color="{C["accent2"]}"/></linearGradient>
<linearGradient id="gN" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{C["navy2"]}"/><stop offset="1" stop-color="{C["navy"]}"/></linearGradient>
<linearGradient id="gT" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1fc8ad"/><stop offset="1" stop-color="{C["teal"]}"/></linearGradient>
<linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C["accent"]}" stop-opacity=".35"/><stop offset="1" stop-color="{C["accent"]}" stop-opacity="0"/></linearGradient>
<linearGradient id="gAreaT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C["teal"]}" stop-opacity=".35"/><stop offset="1" stop-color="{C["teal"]}" stop-opacity="0"/></linearGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="{C["accent"]}" stop-opacity=".55"/><stop offset="1" stop-color="{C["accent"]}" stop-opacity="0"/></radialGradient>
<radialGradient id="glowB" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="{C["blue"]}" stop-opacity=".45"/><stop offset="1" stop-color="{C["blue"]}" stop-opacity="0"/></radialGradient>
<filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#0a1428" flood-opacity=".22"/></filter>
<filter id="shs" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0a1428" flood-opacity=".18"/></filter>
<pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="{C["accent"]}" opacity=".35"/></pattern>
</defs>'''

def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{defs()}{body}</svg>')

def backdrop(w, h):
    """Soft glows + dot grid behind every illustration."""
    m = min(w, h)  # glows stay fully inside the canvas so no hard edges appear
    return (f'<circle cx="{w*0.6}" cy="{h*0.44}" r="{m*0.44}" fill="url(#glow)"/>'
            f'<circle cx="{w*0.3}" cy="{h*0.66}" r="{m*0.32}" fill="url(#glowB)"/>'
            f'<rect x="{w-150}" y="{h-120}" width="130" height="100" fill="url(#dots)"/>'
            f'<rect x="18" y="22" width="110" height="90" fill="url(#dots)"/>')

def rect(x, y, w, h, r=10, fill=C["white"], extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" {extra}/>'

def card(x, y, w, h, r=16, fill=C["white"], small=False):
    return rect(x, y, w, h, r, fill, f'filter="url(#{"shs" if small else "sh"})"')

def bar(x, y, w, h=8, fill=C["line"]):
    return rect(x, y, w, h, h / 2, fill)

def text(x, y, s, size=13, fill=C["ink"], weight=700, anchor="start"):
    return f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{s}</text>'

def window(x, y, w, h, url="", dark=False):
    """Browser window chrome."""
    top = C["soft"] if not dark else "#1d2d52"
    out = card(x, y, w, h, 16)
    out += f'<path d="M{x} {y+16} a16 16 0 0 1 16 -16 h{w-32} a16 16 0 0 1 16 16 v20 h-{w} z" fill="{top}"/>'
    for i, col in enumerate(["#ff6159", "#ffbd2e", "#28c941"]):
        out += f'<circle cx="{x+18+i*14}" cy="{y+18}" r="4.5" fill="{col}"/>'
    if url:
        out += rect(x + 70, y + 9, min(w - 100, 260), 18, 9, C["white"])
        out += text(x + 82, y + 22, url, 10, C["muted"], 600)
    return out

def check(cx, cy, r=11, fill=C["teal"]):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}"/>'
            f'<path d="M{cx-r*.42} {cy} l{r*.3} {r*.32} l{r*.55} -{r*.6}" fill="none" stroke="#fff" stroke-width="{r*.24}" stroke-linecap="round" stroke-linejoin="round"/>')

def cross(cx, cy, r=11):
    d = r * 0.38
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{C["red"]}"/>'
            f'<path d="M{cx-d} {cy-d} L{cx+d} {cy+d} M{cx+d} {cy-d} L{cx-d} {cy+d}" stroke="#fff" stroke-width="{r*.24}" stroke-linecap="round"/>')

def warn(cx, cy, r=11):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{C["yellow"]}"/>'
            f'<path d="M{cx} {cy-r*.45} v{r*.5}" stroke="#fff" stroke-width="{r*.24}" stroke-linecap="round"/><circle cx="{cx}" cy="{cy+r*.45}" r="{r*.13}" fill="#fff"/>')

def up_arrow(cx, cy, r=12, fill=C["teal"]):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}"/>'
            f'<path d="M{cx} {cy+r*.45} V{cy-r*.4} M{cx-r*.38} {cy-r*.02} L{cx} {cy-r*.45} L{cx+r*.38} {cy-r*.02}" fill="none" stroke="#fff" stroke-width="{r*.2}" stroke-linecap="round" stroke-linejoin="round"/>')

def line_chart(x, y, w, h, pts, color=C["accent"], area="gArea", dots=True, width=3.5):
    P = [(x + w * px, y + h * (1 - py)) for px, py in pts]
    d = "M" + " L".join(f"{a:.1f} {b:.1f}" for a, b in P)
    out = f'<path d="{d} L{x+w} {y+h} L{x} {y+h} Z" fill="url(#{area})"/>'
    out += f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"/>'
    if dots:
        lx, ly = P[-1]
        out += f'<circle cx="{lx}" cy="{ly}" r="7" fill="#fff" stroke="{color}" stroke-width="3.5"/>'
    return out

def bars(x, y, w, h, vals, fill="url(#gA)", gap=8, muted_first=0):
    n = len(vals)
    bw = (w - gap * (n - 1)) / n
    out = ""
    for i, v in enumerate(vals):
        bh = h * v
        col = C["line"] if i < muted_first else fill
        out += rect(x + i * (bw + gap), y + h - bh, bw, bh, min(6, bw / 2), col)
    return out

def magnifier(cx, cy, r=34, stroke=C["navy"]):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#ffffff" fill-opacity=".55" stroke="{stroke}" stroke-width="{r*.24}"/>'
            f'<path d="M{cx+r*.72} {cy+r*.72} L{cx+r*1.55} {cy+r*1.55}" stroke="{stroke}" stroke-width="{r*.36}" stroke-linecap="round"/>'
            f'<path d="M{cx-r*.45} {cy-r*.2} a{r*.5} {r*.5} 0 0 1 {r*.4} -{r*.3}" stroke="#fff" stroke-width="{r*.12}" fill="none" stroke-linecap="round"/>')

def pin(cx, cy, s=1.0, fill="url(#gA)"):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><path d="M0 0 C-16 -20 -22 -30 -22 -40 a22 22 0 0 1 44 0 C22 -30 16 -20 0 0Z" fill="{fill}" filter="url(#shs)"/>'
            f'<circle cx="0" cy="-40" r="8.5" fill="#fff"/></g>')

def pill(x, y, label, fill=C["accentSoft"], color=C["accent"], w=None, h=24, size=11):
    w = w or (len(label) * size * 0.62 + 22)
    return rect(x, y, w, h, h / 2, fill) + text(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 700, "middle")

def stars(x, y, n=5, size=12):
    out = ""
    for i in range(n):
        cx = x + i * (size * 1.25)
        pts = []
        import math
        for k in range(10):
            ang = math.pi / 2 + k * math.pi / 5
            r = size / 2 if k % 2 == 0 else size / 4.6
            pts.append(f"{cx + r*math.cos(ang):.1f},{y - r*math.sin(ang):.1f}")
        out += f'<polygon points="{" ".join(pts)}" fill="{C["yellow"]}"/>'
    return out

def donut(cx, cy, r, pct, color=C["teal"], label="", sub=""):
    import math
    circ = 2 * math.pi * r
    out = f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{C["line"]}" stroke-width="{r*.22}"/>'
    out += (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{color}" stroke-width="{r*.22}" stroke-linecap="round" '
            f'stroke-dasharray="{circ*pct:.1f} {circ:.1f}" transform="rotate(-90 {cx} {cy})"/>')
    if label:
        out += text(cx, cy + r * 0.16, label, r * 0.5, C["navy"], 800, "middle")
    if sub:
        out += text(cx, cy + r * 0.5, sub, r * 0.2, C["muted"], 700, "middle")
    return out

def play(cx, cy, r=26, fill="url(#gA)"):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}" filter="url(#shs)"/>'
            f'<path d="M{cx-r*.28} {cy-r*.4} L{cx+r*.45} {cy} L{cx-r*.28} {cy+r*.4}Z" fill="#fff"/>')

def lines(x, y, widths, gap=16, h=8, fill=C["line"]):
    return "".join(bar(x, y + i * gap, w, h, fill) for i, w in enumerate(widths))

# Brand colours that follow the site's theme colour picker (CSS variables, with fallbacks).
THEMED = {
    C["accent"]: "var(--p-500, #6d4aff)",
    C["accent2"]: "var(--p-400, #9b84ff)",
    C["accentSoft"]: "var(--p-50, #f1edff)",
    "#f6c7a7": "var(--p-200, #d4caff)",
    "#ffd3b3": "var(--p-200, #d4caff)",
}
COLOR_ATTRS = ("fill", "stroke", "stop-color", "flood-color")

def themable(markup, prefix):
    """
    Make an SVG theme-aware when inlined in the page:
      1. accent colours -> CSS variables (moved into style="" because var() isn't valid in SVG attributes)
      2. ids prefixed per file, so several inline SVGs on one page never clash
    """
    import re
    markup = re.sub(r'id="([^"]+)"', lambda m: f'id="{prefix}-{m.group(1)}"', markup)
    markup = re.sub(r'url\(#([^)]+)\)', lambda m: f'url(#{prefix}-{m.group(1)})', markup)

    def fix_tag(m):
        tag = m.group(0)
        styles = []
        for attr in COLOR_ATTRS:
            am = re.search(rf'\s{attr}="([^"]+)"', tag)
            if am and am.group(1) in THEMED:
                styles.append(f"{attr}:{THEMED[am.group(1)]}")
                tag = tag.replace(am.group(0), "", 1)
        if styles:
            tag = re.sub(r"(/?>)$", f' style="{";".join(styles)}"\\1', tag, count=1)
        return tag
    return re.sub(r"<[a-zA-Z][^<>]*>", fix_tag, markup)

def save(name, w, h, body, title):
    prefix = name.replace(".svg", "")
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(themable(svg(w, h, body, title), prefix))
    print("wrote", name)

# ───────────────────────────────────────────── illustrations

def hero():
    W, H = 640, 520
    b = backdrop(W, H)
    # main dashboard window
    b += window(70, 70, 430, 320, "google.com/search")
    b += rect(94, 120, 382, 38, 19, C["soft"]) + magnifier(114, 139, 7, C["muted"]) + text(134, 144, "seo consultant pune", 13, C["ink"], 600)
    # results
    b += rect(94, 172, 382, 62, 12, C["accentSoft"]) + rect(94, 172, 5, 62, 2, C["accent"])
    b += pill(110, 184, "#1", "url(#gA)", "#fff", 34, 22, 12)
    b += bar(154, 188, 190, 10, C["accent"]) + bar(154, 206, 270, 7, "#f6c7a7") + bar(154, 219, 210, 7, "#f6c7a7")
    for i in range(2):
        yy = 246 + i * 34
        b += bar(110, yy, 160, 9, "#c9d3e6") + bar(110, yy + 15, 300, 6)
    # mini chart inside window
    b += rect(94, 318, 382, 56, 12, C["soft"])
    b += line_chart(108, 326, 354, 40, [(0, .15), (.15, .2), (.3, .18), (.45, .35), (.6, .42), (.75, .62), (.9, .74), (1, .92)], width=3)
    # floating card: organic traffic
    b += card(410, 30, 200, 118)
    b += text(428, 58, "Organic traffic", 12, C["muted"], 700) + up_arrow(584, 54, 11)
    b += line_chart(428, 72, 164, 56, [(0, .1), (.2, .25), (.4, .2), (.6, .5), (.8, .62), (1, .95)], C["teal"], "gAreaT", True, 3)
    # floating card: leads
    b += card(24, 330, 210, 140)
    b += text(44, 360, "New leads", 12, C["muted"], 700) + pill(160, 344, "Monthly", C["tealSoft"], C["teal"], 60, 22, 10)
    b += bars(44, 376, 170, 76, [.3, .42, .38, .55, .66, .8, 1], muted_first=0)
    # floating chip
    b += card(380, 410, 236, 62, 31)
    b += check(414, 441, 16) + text(440, 437, "Top 3 on Google", 14, C["navy"], 800) + text(440, 455, "for your main keywords", 11, C["muted"], 600)
    b += pin(560, 300, 1.05)
    b += magnifier(530, 200, 26, C["navy"])
    save("hero-seo-growth.svg", W, H, b, "SEO growth dashboard illustration")

def seo_services():
    W, H = 640, 480
    b = backdrop(W, H)
    b += window(60, 60, 400, 330, "google.com/search")
    b += rect(84, 110, 352, 36, 18, C["soft"]) + magnifier(103, 128, 7, C["muted"]) + text(122, 133, "best seo services in pune", 12, C["ink"], 600)
    rows = [(C["accentSoft"], C["accent"], "#1"), (C["white"], "#c9d3e6", "#2"), (C["white"], "#c9d3e6", "#3"), (C["white"], "#c9d3e6", "#4")]
    for i, (bg, col, rk) in enumerate(rows):
        yy = 160 + i * 54
        b += rect(84, yy, 352, 46, 10, bg)
        if i == 0:
            b += rect(84, yy, 5, 46, 2, C["accent"])
            b += pill(98, yy + 12, rk, "url(#gA)", "#fff", 30, 22, 11)
        else:
            b += pill(98, yy + 12, rk, C["soft"], C["muted"], 30, 22, 11)
        b += bar(140, yy + 12, 170 if i else 200, 9, col) + bar(140, yy + 28, 260, 6, "#f6c7a7" if i == 0 else C["line"])
    # keyword rankings card
    b += card(400, 150, 210, 200)
    b += text(420, 180, "Keyword positions", 13, C["navy"], 800)
    for i, (kw, pos) in enumerate([("seo pune", "3"), ("seo agency", "5"), ("local seo", "2"), ("seo audit", "4")]):
        yy = 204 + i * 34
        b += bar(420, yy, 90, 8, "#c9d3e6") + text(560, yy + 9, pos, 14, C["navy"], 800, "end") + up_arrow(584, yy + 4, 9)
        if i < 3:
            b += f'<line x1="420" y1="{yy+21}" x2="594" y2="{yy+21}" stroke="{C["line"]}"/>'
    b += card(40, 380, 250, 76, 20)
    b += text(62, 408, "Organic traffic", 12, C["muted"], 700)
    b += line_chart(62, 418, 200, 28, [(0, .1), (.25, .3), (.5, .35), (.75, .7), (1, .95)], C["teal"], "gAreaT", False, 3)
    b += up_arrow(580, 110, 22, "url(#gA)")
    save("seo-services.svg", W, H, b, "Search results with rising rankings illustration")

def local_seo():
    W, H = 640, 480
    b = backdrop(W, H)
    # map card
    b += card(50, 50, 440, 360, 22)
    b += f'<clipPath id="mapc"><rect x="50" y="50" width="440" height="360" rx="22"/></clipPath>'
    b += '<g clip-path="url(#mapc)">' + rect(50, 50, 440, 360, 0, "#eef2f8")
    b += rect(70, 70, 120, 90, 10, "#dff1e8") + rect(330, 260, 140, 120, 10, "#dff1e8") + rect(220, 80, 90, 60, 10, "#e3e9f6")
    b += '<path d="M240 250 Q300 230 360 240 T490 230 V300 Q420 290 360 300 T240 320Z" fill="#cfe3fb"/>'
    for d in ["M50 200 H490", "M50 330 H490", "M200 50 V410", "M380 50 V410", "M50 120 L490 300"]:
        b += f'<path d="{d}" stroke="#fff" stroke-width="16" fill="none"/>'
        b += f'<path d="{d}" stroke="#d6deec" stroke-width="2" fill="none" stroke-dasharray="10 10"/>'
    b += '</g>'
    # pins
    for (x, y, s) in [(130, 300, .6), (420, 150, .6), (300, 370, .55)]:
        b += pin(x, y, s, C["blue"])
    b += f'<circle cx="270" cy="210" r="46" fill="{C["accent"]}" opacity=".12"/><circle cx="270" cy="210" r="28" fill="{C["accent"]}" opacity=".18"/>'
    b += pin(270, 210, 1.35)
    # business profile card
    b += card(380, 200, 230, 200, 20)
    b += f'<path d="M380 220 a20 20 0 0 1 20 -20 h190 a20 20 0 0 1 20 20 v50 h-230z" fill="url(#gN)"/>'
    b += rect(398, 218, 34, 34, 10, "url(#gA)") + text(446, 236, "Your Business", 13, "#fff", 800) + text(446, 252, "Balewadi, Pune", 10, "#aab6d1", 600)
    b += stars(404, 296, 5, 13) + text(488, 300, "Reviews", 11, C["muted"], 700)
    b += lines(400, 314, [190, 150], 14, 7)
    b += pill(400, 352, "Call", C["accentSoft"], C["accent"], 58, 28, 12) + pill(466, 352, "Directions", "url(#gA)", "#fff", 98, 28, 12)
    b += card(30, 400, 220, 56, 28)
    b += check(62, 428, 15) + text(86, 425, "Map pack visibility", 13, C["navy"], 800) + text(86, 442, "near me searches", 11, C["muted"], 600)
    save("local-seo.svg", W, H, b, "Local SEO map with business pins illustration")

def seo_audit():
    W, H = 640, 480
    b = backdrop(W, H)
    b += card(70, 40, 330, 400, 20)
    b += text(98, 82, "SEO Audit Report", 18, C["navy"], 800) + bar(98, 96, 140, 7)
    items = [("check", "Indexing &amp; sitemap"), ("check", "Mobile usability"), ("warn", "Page speed"), ("cross", "Duplicate titles"),
             ("check", "HTTPS &amp; security"), ("warn", "Internal links"), ("cross", "Broken links")]
    for i, (kind, lbl) in enumerate(items):
        yy = 130 + i * 42
        b += rect(92, yy - 16, 286, 34, 10, C["soft"])
        b += {"check": check, "warn": warn, "cross": cross}[kind](112, yy + 1, 10)
        b += text(132, yy + 6, lbl, 13, C["ink"], 700)
        b += pill(318, yy - 9, {"check": "Pass", "warn": "Fix", "cross": "Error"}[kind],
                  {"check": C["tealSoft"], "warn": "#fff6dd", "cross": C["redSoft"]}[kind],
                  {"check": C["teal"], "warn": "#b7860b", "cross": C["red"]}[kind], 48, 20, 10)
    b += card(380, 60, 220, 190, 20)
    b += text(490, 92, "SEO health score", 13, C["muted"], 700, "middle")
    b += donut(490, 168, 52, .82, C["teal"], "82", "/ 100")
    b += card(410, 280, 200, 110, 20)
    b += text(430, 308, "Priority fixes", 13, C["navy"], 800)
    b += bars(430, 322, 160, 52, [.9, .65, .45, .3], "url(#gA)")
    b += magnifier(395, 380, 36, C["navy"])
    save("seo-audit.svg", W, H, b, "SEO audit report with health score illustration")

def youtube_seo():
    W, H = 640, 480
    b = backdrop(W, H)
    b += card(50, 50, 400, 320, 20)
    b += f'<path d="M50 70 a20 20 0 0 1 20 -20 h360 a20 20 0 0 1 20 20 v170 h-400z" fill="url(#gN)"/>'
    b += f'<circle cx="160" cy="120" r="60" fill="{C["accent"]}" opacity=".18"/><circle cx="360" cy="190" r="70" fill="{C["blue"]}" opacity=".25"/>'
    b += play(250, 145, 34)
    b += rect(70, 222, 360, 5, 2.5, "#2c4170") + rect(70, 222, 230, 5, 2.5, C["accent"]) + f'<circle cx="300" cy="224.5" r="7" fill="#fff"/>'
    b += bar(70, 256, 260, 12, C["navy"]) + bar(70, 278, 200, 8)
    for i, t in enumerate(["#seo", "#pune", "#marketing", "#tips"]):
        b += pill(70 + i * 82, 300, t, C["accentSoft"], C["accent"], 74, 24, 11)
    b += f'<circle cx="86" cy="348" r="12" fill="url(#gA)"/>' + bar(106, 338, 110, 8, "#c9d3e6") + bar(106, 352, 70, 6)
    b += pill(330, 336, "Subscribe", "url(#gA)", "#fff", 100, 28, 12)
    # subscribers card
    b += card(400, 120, 210, 170, 20)
    b += text(420, 150, "Subscribers", 13, C["muted"], 700) + up_arrow(586, 146, 11)
    b += line_chart(420, 166, 170, 100, [(0, .05), (.2, .15), (.4, .22), (.6, .45), (.8, .62), (1, .95)], C["accent"], "gArea", True, 3.5)
    # thumbnails
    b += card(70, 390, 240, 70, 16)
    for i in range(2):
        b += rect(84 + i * 112, 402, 100, 46, 10, ["url(#gA)", "url(#gN)"][i]) + play(134 + i * 112, 425, 12, "rgba(255,255,255,.35)")
    b += card(430, 320, 180, 70, 35)
    b += check(464, 355, 16) + text(490, 352, "Watch time", 13, C["navy"], 800) + text(490, 369, "growing", 11, C["muted"], 600)
    save("youtube-seo.svg", W, H, b, "Video channel growth illustration")

def ecommerce():
    W, H = 640, 480
    b = backdrop(W, H)
    b += window(50, 50, 400, 360, "yourstore.in/shop")
    prods = [("url(#gA)", C["accentSoft"]), ("url(#gN)", C["blueSoft"]), ("url(#gT)", C["tealSoft"]), ("url(#gA)", "#fff6dd")]
    for i, (g, bg) in enumerate(prods):
        x = 74 + (i % 2) * 182
        y = 104 + (i // 2) * 148
        b += rect(x, y, 168, 136, 14, C["soft"])
        b += rect(x + 12, y + 12, 144, 70, 10, bg)
        b += f'<circle cx="{x+84}" cy="{y+47}" r="22" fill="{g}"/>' if i % 2 == 0 else rect(x + 62, y + 26, 44, 42, 8, g)
        b += bar(x + 12, y + 94, 100, 8, "#c9d3e6") + text(x + 12, y + 124, "₹1,499", 13, C["navy"], 800)
        b += rect(x + 118, y + 106, 38, 24, 8, "url(#gA)") + text(x + 137, y + 122, "+", 16, "#fff", 800, "middle")
    # cart
    b += card(400, 60, 120, 110, 22)
    b += (f'<g transform="translate(428 88)" fill="none" stroke="{C["navy"]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">'
          f'<path d="M0 0 h12 l10 40 h38 l8 -28 h-52"/><circle cx="26" cy="54" r="5"/><circle cx="54" cy="54" r="5"/></g>')
    b += f'<circle cx="500" cy="80" r="15" fill="url(#gA)"/>' + text(500, 85, "3", 13, "#fff", 800, "middle")
    # sales card
    b += card(400, 200, 210, 180, 20)
    b += text(420, 230, "Organic sales", 13, C["muted"], 700) + up_arrow(586, 226, 11)
    b += bars(420, 246, 170, 110, [.25, .35, .32, .5, .6, .78, 1])
    b += card(36, 400, 250, 60, 30)
    b += check(68, 430, 16) + text(94, 427, "Product rich results", 13, C["navy"], 800) + text(94, 444, "price · stock · reviews", 11, C["muted"], 600)
    save("ecommerce-seo.svg", W, H, b, "Online store with growing sales illustration")

def penalty():
    W, H = 640, 480
    b = backdrop(W, H)
    b += card(50, 70, 430, 300, 22)
    b += text(76, 108, "Organic traffic", 15, C["navy"], 800) + pill(370, 90, "Recovered", C["tealSoft"], C["teal"], 88, 24, 11)
    for i in range(4):
        b += f'<line x1="76" y1="{140+i*50}" x2="456" y2="{140+i*50}" stroke="{C["line"]}" stroke-dasharray="4 6"/>'
    pts = [(76, 170), (130, 160), (180, 168), (210, 300), (250, 310), (290, 270), (340, 220), (390, 175), (456, 140)]
    d = "M" + " L".join(f"{x} {y}" for x, y in pts)
    b += f'<path d="{d} L456 340 L76 340Z" fill="url(#gAreaT)"/>'
    b += f'<path d="M76 170 L130 160 L180 168 L210 300 L250 310" fill="none" stroke="{C["red"]}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
    b += f'<path d="M250 310 L290 270 L340 220 L390 175 L456 140" fill="none" stroke="{C["teal"]}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'
    b += f'<circle cx="230" cy="305" r="8" fill="#fff" stroke="{C["red"]}" stroke-width="3.5"/><circle cx="456" cy="140" r="8" fill="#fff" stroke="{C["teal"]}" stroke-width="3.5"/>'
    b += pill(196, 324, "Penalty", C["redSoft"], C["red"], 70, 22, 10)
    # shield
    b += (f'<g transform="translate(470 150)" filter="url(#sh)"><path d="M70 0 L140 26 V92 C140 140 108 172 70 190 C32 172 0 140 0 92 V26Z" fill="url(#gN)"/>'
          f'<path d="M70 18 L122 37 V92 C122 128 98 152 70 166 C42 152 18 128 18 92 V37Z" fill="url(#gA)"/>'
          f'<path d="M44 96 L63 115 L98 76" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></g>')
    b += card(70, 392, 290, 64, 32)
    b += check(104, 424, 17) + text(132, 420, "Manual action removed", 13, C["navy"], 800) + text(132, 438, "rankings restored", 11, C["muted"], 600)
    save("penalty-recovery.svg", W, H, b, "Traffic recovery after a penalty illustration")

def site_mock(x, y, w, h, scale=1.0):
    """A miniature website layout used inside device frames."""
    s = scale
    o = rect(x, y, w, h * .42, 6 * s, "url(#gN)")
    o += bar(x + 14 * s, y + 18 * s, w * .45, 9 * s, "#fff") + bar(x + 14 * s, y + 34 * s, w * .32, 6 * s, "#7d8fb8")
    o += rect(x + 14 * s, y + h * .42 - 30 * s, 60 * s, 16 * s, 8 * s, "url(#gA)")
    o += f'<circle cx="{x + w*.78}" cy="{y + h*.22}" r="{h*.13}" fill="url(#gA)" opacity=".9"/>'
    cols = 3 if w > 200 else 1
    cw = (w - 14 * s * (cols + 1)) / cols
    for i in range(cols):
        cx = x + 14 * s + i * (cw + 14 * s)
        o += rect(cx, y + h * .5, cw, h * .42, 6 * s, C["soft"])
        o += rect(cx + 8 * s, y + h * .5 + 8 * s, 20 * s, 20 * s, 6 * s, C["accentSoft"])
        o += bar(cx + 8 * s, y + h * .5 + 36 * s, cw * .7, 6 * s, "#c9d3e6") + bar(cx + 8 * s, y + h * .5 + 48 * s, cw * .5, 5 * s)
    return o

def web_dev():
    W, H = 640, 480
    b = backdrop(W, H)
    # laptop
    b += card(70, 70, 400, 260, 16, C["navy"])
    b += rect(84, 84, 372, 232, 8, C["white"]) + site_mock(84, 84, 372, 232)
    b += f'<path d="M30 330 H510 L486 352 H54Z" fill="#c9d3e6" filter="url(#shs)"/>' + rect(230, 330, 80, 8, 4, "#aab6cf")
    # phone
    b += card(470, 160, 130, 250, 22, C["navy"])
    b += rect(480, 174, 110, 222, 14, C["white"]) + site_mock(486, 184, 98, 200, .7)
    b += rect(515, 166, 40, 5, 2.5, "#2c4170")
    # code window
    b += card(36, 370, 250, 96, 16, "#13213f")
    for i, (w1, c1, w2, c2) in enumerate([(30, C["accent"], 80, "#7cc4ff"), (50, "#c792ea", 110, "#a5e3c7"), (40, C["accent"], 60, "#ffd479")]):
        yy = 394 + i * 22
        b += bar(56, yy, w1, 8, c1) + bar(64 + w1, yy, w2, 8, c2)
    b += text(250, 400, "&lt;/&gt;", 18, C["accent2"], 800, "end")
    b += card(310, 400, 160, 56, 28)
    b += check(340, 428, 15) + text(362, 425, "Mobile-ready", 13, C["navy"], 800) + text(362, 441, "all devices", 11, C["muted"], 600)
    save("web-development.svg", W, H, b, "Responsive website on laptop and phone illustration")

def web_dev_pcmc():
    W, H = 640, 480
    b = backdrop(W, H)
    # skyline
    sky = [(40, 330, 60, 120), (104, 290, 50, 160), (158, 340, 44, 110), (206, 260, 70, 190), (280, 310, 54, 140),
           (338, 240, 64, 210), (406, 300, 48, 150), (458, 270, 62, 180), (524, 320, 70, 130)]
    for i, (x, y, w, h) in enumerate(sky):
        b += rect(x, y, w, h, 6, "url(#gN)" if i % 2 else "#24407a")
        for r in range(int(h // 28)):
            for c in range(int(w // 18)):
                if (r + c + i) % 3:
                    b += rect(x + 8 + c * 16, y + 12 + r * 26, 8, 10, 2, C["accent2"] if (r * c + i) % 5 == 0 else "#4b6396")
    b += rect(20, 448, 600, 10, 5, "#c9d3e6")
    # browser window
    b += window(110, 40, 420, 250, "yourbusiness.in")
    b += site_mock(126, 86, 388, 190)
    b += pin(570, 150, 1.0)
    b += card(26, 120, 150, 58, 29)
    b += f'<circle cx="54" cy="149" r="15" fill="url(#gA)"/>' + text(54, 154, "P", 14, "#fff", 800, "middle")
    b += text(78, 146, "PCMC", 14, C["navy"], 800) + text(78, 163, "Pimpri-Chinchwad", 10, C["muted"], 600)
    save("web-development-pcmc.svg", W, H, b, "Business website above a city skyline illustration")

def wordpress():
    W, H = 640, 480
    b = backdrop(W, H)
    b += window(50, 50, 430, 340, "yoursite.in/editor")
    b += rect(50, 86, 110, 304, 0, C["soft"]) + f'<path d="M50 374 v0 a16 16 0 0 0 16 16 h94 v-16z" fill="{C["soft"]}"/>'
    for i, col in enumerate(["url(#gA)", C["blue"], C["teal"], "#c9d3e6", "#c9d3e6"]):
        yy = 104 + i * 44
        b += rect(64, yy, 82, 34, 8, C["white"]) + rect(72, yy + 9, 16, 16, 4, col) + bar(94, yy + 13, 42, 7, "#c9d3e6")
    # canvas
    b += rect(176, 104, 286, 70, 10, "url(#gN)") + bar(192, 124, 150, 10, "#fff") + bar(192, 144, 100, 7, "#7d8fb8")
    b += rect(176, 186, 136, 90, 10, C["soft"]) + rect(326, 186, 136, 90, 10, C["soft"])
    b += rect(188, 198, 30, 30, 8, C["accentSoft"]) + rect(338, 198, 30, 30, 8, C["blueSoft"])
    b += lines(188, 240, [100, 70], 14, 6) + lines(338, 240, [100, 70], 14, 6)
    b += f'<rect x="176" y="290" width="286" height="80" rx="10" fill="{C["accentSoft"]}" stroke="{C["accent"]}" stroke-width="2.5" stroke-dasharray="8 6"/>'
    b += text(390, 346, "+ Drop block here", 13, C["accent"], 800, "middle")
    # dragged block
    b += f'<g transform="rotate(-6 240 300)">' + card(196, 270, 150, 50, 10) + rect(208, 283, 24, 24, 6, "url(#gA)") + bar(242, 288, 80, 8, "#c9d3e6") + bar(242, 301, 50, 6) + '</g>'
    # speed card
    b += card(440, 70, 170, 160, 20)
    b += text(525, 100, "Page speed", 12, C["muted"], 700, "middle") + donut(525, 160, 42, .95, C["teal"], "95", "")
    b += card(450, 260, 160, 64, 32)
    b += (f'<g transform="translate(470 274)"><rect x="0" y="14" width="30" height="24" rx="6" fill="url(#gA)"/>'
          f'<path d="M6 14 v-5 a9 9 0 0 1 18 0 v5" fill="none" stroke="{C["accent"]}" stroke-width="4"/></g>')
    b += text(512, 289, "Secure", 13, C["navy"], 800) + text(512, 306, "SSL + backups", 11, C["muted"], 600)
    b += card(40, 404, 230, 56, 28)
    b += check(70, 432, 15) + text(94, 429, "Easy to update", 13, C["navy"], 800) + text(94, 445, "no coding needed", 11, C["muted"], 600)
    save("wordpress-development.svg", W, H, b, "Website editor with drag-and-drop blocks illustration")

def content():
    W, H = 640, 480
    b = backdrop(W, H)
    b += card(90, 40, 330, 410, 20)
    b += pill(116, 66, "BLOG", C["accentSoft"], C["accent"], 54, 22, 10)
    b += bar(116, 104, 260, 14, C["navy"]) + bar(116, 126, 190, 14, C["navy"])
    b += rect(116, 156, 278, 100, 12, "url(#gN)")
    b += f'<path d="M116 236 L170 196 L210 226 L260 180 L320 220 L394 170 V256 H116Z" fill="url(#gA)" opacity=".85"/><circle cx="350" cy="186" r="14" fill="#ffd479"/>'
    b += lines(116, 276, [278, 260, 270, 200], 18, 8)
    b += bar(116, 356, 150, 11, "#c9d3e6") + lines(116, 378, [270, 240, 140], 18, 8)
    # pen
    b += (f'<g transform="translate(300 446) rotate(-35)" filter="url(#shs)"><rect x="0" y="0" width="150" height="26" rx="6" fill="url(#gA)"/>'
          f'<rect x="114" y="0" width="16" height="26" fill="{C["navy"]}"/><path d="M0 0 L-30 13 L0 26Z" fill="#f3d2b5"/><path d="M-18 8 L-30 13 L-18 18Z" fill="{C["navy"]}"/></g>')
    # SEO score card
    b += card(400, 70, 200, 120, 20)
    b += text(420, 100, "SEO score", 12, C["muted"], 700) + donut(560, 128, 28, .9, C["teal"], "A+", "")
    b += lines(420, 120, [90, 70, 80], 16, 7, C["tealSoft"])
    # keywords card
    b += card(380, 210, 230, 92, 20)
    b += text(400, 238, "Target keywords", 12, C["muted"], 700)
    for i, (k, x, y) in enumerate([("seo pune", 400, 252), ("local seo", 480, 252), ("content", 400, 276)]):
        b += pill(x, y, k, [C["accentSoft"], C["blueSoft"], C["tealSoft"]][i], [C["accent"], C["blue"], C["teal"]][i], None, 20, 10)
    b += card(30, 300, 150, 56, 28)
    b += check(58, 328, 14) + text(80, 325, "Original", 13, C["navy"], 800) + text(80, 341, "human-written", 10, C["muted"], 600)
    save("content-writing.svg", W, H, b, "Blog article with SEO score illustration")

def person(x, y, shirt, skin="#e7b48f", hair=C["navy"], s=1.0):
    return (f'<g transform="translate({x} {y}) scale({s})">'
            f'<path d="M-46 120 C-46 70 -30 52 0 52 C30 52 46 70 46 120Z" fill="{shirt}"/>'
            f'<rect x="-10" y="36" width="20" height="22" rx="8" fill="{skin}"/>'
            f'<circle cx="0" cy="18" r="26" fill="{skin}"/>'
            f'<path d="M-27 16 C-28 -8 -12 -14 2 -13 C20 -12 30 0 27 16 C20 6 6 2 -8 4 C-16 5 -22 9 -27 16Z" fill="{hair}"/>'
            f'</g>')

def about():
    W, H = 560, 460
    b = backdrop(W, H)
    # presentation board
    b += card(110, 30, 330, 220, 18)
    b += text(134, 64, "Growth plan", 15, C["navy"], 800) + pill(350, 48, "Q1–Q4", C["accentSoft"], C["accent"], 66, 22, 10)
    b += bars(134, 86, 180, 140, [.25, .38, .5, .7, .9])
    b += line_chart(134, 86, 180, 140, [(0, .35), (.25, .45), (.5, .6), (.75, .78), (1, .98)], C["teal"], "gAreaT", True, 3)
    b += donut(380, 150, 36, .72, C["accent"], "72%", "")
    # table
    b += rect(60, 360, 440, 18, 9, "#c9d3e6") + rect(90, 378, 12, 70, 4, "#aab6cf") + rect(458, 378, 12, 70, 4, "#aab6cf")
    b += person(150, 250, "url(#gA)", "#e7b48f", C["navy"], 1.0)
    b += person(410, 250, "url(#gN)", "#c98b62", "#2b1d14", 1.0)
    # laptop on table
    b += rect(230, 316, 100, 44, 6, C["navy"]) + rect(236, 321, 88, 34, 4, "#2c4170") + bar(244, 330, 50, 6, C["accent"]) + rect(218, 358, 124, 6, 3, "#aab6cf")
    # speech bubbles
    b += card(20, 200, 120, 48, 16, C["white"], True) + bar(36, 216, 80, 7, "#c9d3e6") + bar(36, 229, 56, 7, C["accentSoft"])
    b += card(430, 190, 110, 48, 16, C["white"], True) + check(452, 214, 11) + bar(470, 210, 54, 7, "#c9d3e6")
    save("about-consultancy.svg", W, H, b, "SEO consultant presenting a growth plan to a client illustration")

def contact():
    W, H = 640, 480
    b = backdrop(W, H)
    b += card(200, 30, 220, 420, 32, C["navy"])
    b += rect(212, 44, 196, 392, 24, C["soft"])
    b += rect(212, 44, 196, 64, 0, C["white"]) + f'<path d="M212 68 a24 24 0 0 1 24 -24 h148 a24 24 0 0 1 24 24 v40 h-196z" fill="{C["white"]}"/>'
    b += f'<circle cx="240" cy="80" r="16" fill="url(#gA)"/>' + text(240, 85, "SL", 11, "#fff", 800, "middle")
    b += text(264, 78, "Sachin Londhe", 12, C["navy"], 800) + text(264, 93, "online", 10, C["teal"], 700)
    # bubbles
    b += rect(224, 126, 140, 46, 14, C["white"]) + bar(236, 140, 100, 7, "#c9d3e6") + bar(236, 154, 70, 7, C["line"])
    b += rect(256, 186, 140, 46, 14, "url(#gA)") + bar(268, 200, 100, 7, "#ffd3b3") + bar(268, 214, 60, 7, "#ffd3b3")
    b += rect(224, 246, 150, 60, 14, C["white"]) + bar(236, 260, 110, 7, "#c9d3e6") + bar(236, 274, 120, 7, C["line"]) + bar(236, 288, 60, 7, C["line"])
    b += rect(256, 320, 140, 34, 14, "url(#gA)") + bar(268, 334, 90, 7, "#ffd3b3")
    b += rect(224, 390, 172, 34, 17, C["white"]) + f'<circle cx="378" cy="407" r="12" fill="url(#gA)"/>' + f'<path d="M373 407 h10 m-4 -4 l4 4 -4 4" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
    # envelope
    b += (f'<g transform="translate(450 90)" filter="url(#sh)"><rect width="150" height="104" rx="14" fill="#fff"/>'
          f'<path d="M8 12 L75 62 L142 12" fill="none" stroke="{C["accent"]}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>')
    b += f'<circle cx="590" cy="94" r="16" fill="{C["teal"]}"/>' + text(590, 99, "1", 13, "#fff", 800, "middle")
    # phone ring
    b += (f'<g transform="translate(60 250)" filter="url(#sh)"><circle cx="60" cy="60" r="60" fill="url(#gN)"/>'
          f'<path d="M42 38 c4 -4 10 -4 12 2 l4 10 c2 4 0 8 -4 10 l-4 2 c4 10 10 16 20 20 l2 -4 c2 -4 6 -6 10 -4 l10 4 c6 2 6 8 2 12 l-6 6 c-6 6 -40 -8 -52 -40 c-2 -8 0 -12 6 -18z" fill="#fff"/></g>')
    b += f'<path d="M190 250 a40 40 0 0 0 -16 -28 M200 240 a56 56 0 0 0 -24 -40" stroke="{C["accent"]}" stroke-width="5" fill="none" stroke-linecap="round"/>'
    b += pin(520, 360, 1.1)
    save("contact.svg", W, H, b, "Phone with chat messages and email illustration")

if __name__ == "__main__":
    for fn in [hero, seo_services, local_seo, seo_audit, youtube_seo, ecommerce, penalty, web_dev, web_dev_pcmc, wordpress, content, about, contact]:
        fn()
