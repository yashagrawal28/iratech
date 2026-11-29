"""
IRA TECH - Official Logo Identity Generator
Generates SVG vector files, transparent PNG exports, and preview assets for 3 distinct concepts:
Concept 1: The Geometric Nexus (Interlocking IT with Integrated Negative Space)
Concept 2: The Continuous Horizon (Elegant Minimalist IT Symbol)
Concept 3: The Architectural Keystone (Contemporary Architectural Monogram)
"""

import os
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = os.path.abspath("public/logo")
os.makedirs(BASE_DIR, exist_ok=True)

# Brand Color Palette
GOLD = "#C6A15B"         # Champagne Gold
SOFT_GOLD = "#E4C98A"    # Soft Gold
CHARCOAL = "#202124"     # Primary Charcoal
WARM_GREY = "#77736C"    # Warm Grey
WARM_WHITE = "#FAF9F6"   # Warm White
PURE_WHITE = "#FFFFFF"   # Pure White
LIGHT_BORDER = "#E9E5DC" # Light Border

def hex_to_rgba(hex_code, alpha=255):
    h = hex_code.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), alpha)

# -------------------------------------------------------------
# SVG DEFINITIONS FOR THE THREE CONCEPTS
# -------------------------------------------------------------

# CONCEPT 1: Geometric IT Monogram with Integrated Negative Space
# Symbol fits in a 120x120 viewport.
# The 'I' is a dynamic vertical monolith with an angled top cut.
# The 'T' forms the complementary top crossbeam and descending stem, separated by a crisp 45-degree negative space channel.
def get_concept1_symbol_svg(gold_color=GOLD, primary_color=CHARCOAL, is_monochrome=False, mono_color="#000000"):
    c_gold = mono_color if is_monochrome else gold_color
    c_prim = mono_color if is_monochrome else primary_color
    return f"""
  <g class="symbol-c1">
    <!-- 'I' Monolith Pillar with angled dynamic cut -->
    <path d="M 22 42 L 46 26 L 46 102 L 22 102 Z" fill="{c_gold}" />
    <!-- 'T' Crossbar and Stem with complementary negative space slit -->
    <path d="M 54 20 L 102 20 L 102 44 L 88 44 L 88 102 L 64 102 L 64 44 L 54 44 Z" fill="{c_prim}" />
    <!-- Architectural Micro-accent / Growth Indicator -->
    <polygon points="22,34 34,26 46,26 34,34" fill="{c_gold}" opacity="0.85" />
  </g>
"""

# CONCEPT 2: Elegant Minimalist IT Symbol with Custom Wordmark
# Slender, sophisticated lines with asymmetric horizontal cantilever representing an open horizon.
def get_concept2_symbol_svg(gold_color=GOLD, primary_color=CHARCOAL, is_monochrome=False, mono_color="#000000"):
    c_gold = mono_color if is_monochrome else gold_color
    c_prim = mono_color if is_monochrome else primary_color
    return f"""
  <g class="symbol-c2">
    <!-- 'I' Column -->
    <rect x="24" y="32" width="18" height="68" rx="2" fill="{c_gold}" />
    <!-- 'T' Cantilever Crossbar (extending rightward to represent Growth) -->
    <rect x="24" y="16" width="76" height="12" rx="2" fill="{c_prim}" />
    <!-- 'T' Descending Pillar -->
    <rect x="66" y="28" width="16" height="72" rx="2" fill="{c_prim}" />
    <!-- Subtle luxury accent: floating gold nodule/horizon point -->
    <circle cx="94" cy="22" r="3" fill="{c_gold}" />
  </g>
"""

# CONCEPT 3: Contemporary Architectural Monogram
# Multi-faceted architectural keystone with isometric beveling and dual-tone gold.
def get_concept3_symbol_svg(gold_color=GOLD, soft_gold_color=SOFT_GOLD, primary_color=CHARCOAL, is_monochrome=False, mono_color="#000000"):
    c_gold = mono_color if is_monochrome else gold_color
    c_soft = mono_color if is_monochrome else soft_gold_color
    c_prim = mono_color if is_monochrome else primary_color
    return f"""
  <g class="symbol-c3">
    <!-- 'I' Foundation Column -->
    <path d="M 22 46 L 46 46 L 46 102 L 22 102 Z" fill="{c_gold}" />
    <!-- 'T' Top Lintel / Roof Beam (Primary Facing) -->
    <path d="M 18 20 L 102 20 L 102 38 L 18 38 Z" fill="{c_prim}" />
    <!-- 'T' Architectural Keystone Stem -->
    <path d="M 54 38 L 78 38 L 78 102 L 54 102 Z" fill="{c_prim}" />
    <!-- Top Chamfer Facet (Reflective Plane in Soft Gold) -->
    <polygon points="18,20 28,14 106,14 102,20" fill="{c_soft}" />
    <!-- Right Bevel Facet -->
    <polygon points="102,20 106,14 106,32 102,38" fill="{c_gold}" opacity="0.9" />
    <!-- Interlocking Keystone Connector -->
    <polygon points="46,46 54,38 54,54 46,62" fill="{c_gold}" opacity="0.6" />
  </g>
"""

# -------------------------------------------------------------
# WORDMARK & TYPOGRAPHY VECTOR SVG
# -------------------------------------------------------------
def get_wordmark_svg(primary_color=CHARCOAL, gold_color=GOLD, is_monochrome=False, mono_color="#000000"):
    c_prim = mono_color if is_monochrome else primary_color
    c_gold = mono_color if is_monochrome else gold_color
    return f"""
  <g class="wordmark" transform="translate(136, 42)">
    <!-- IRA -->
    <text x="0" y="32" font-family="'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="34" font-weight="800" letter-spacing="0.08em" fill="{c_prim}">IRA</text>
    <!-- Separator Diamond -->
    <polygon points="76,21 80,17 84,21 80,25" fill="{c_gold}" />
    <!-- TECH -->
    <text x="94" y="32" font-family="'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="34" font-weight="600" letter-spacing="0.12em" fill="{c_gold}">TECH</text>
    <!-- Tagline -->
    <text x="2" y="54" font-family="'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="10.5" font-weight="600" letter-spacing="0.22em" fill="{c_prim}" opacity="0.75">DIGITAL SOLUTIONS. BUILT FOR GROWTH.</text>
  </g>
"""

def get_wordmark_stacked_svg(primary_color=CHARCOAL, gold_color=GOLD, is_monochrome=False, mono_color="#000000"):
    c_prim = mono_color if is_monochrome else primary_color
    c_gold = mono_color if is_monochrome else gold_color
    return f"""
  <g class="wordmark-stacked" transform="translate(150, 150)">
    <!-- IRA TECH Centered -->
    <text x="0" y="24" text-anchor="middle" font-family="'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="34" font-weight="800" letter-spacing="0.1em" fill="{c_prim}">
      IRA <tspan font-weight="600" fill="{c_gold}">TECH</tspan>
    </text>
    <!-- Tagline Centered -->
    <text x="0" y="48" text-anchor="middle" font-family="'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="10" font-weight="600" letter-spacing="0.24em" fill="{c_prim}" opacity="0.75">
      DIGITAL SOLUTIONS. BUILT FOR GROWTH.
    </text>
  </g>
"""

# -------------------------------------------------------------
# FULL SVG DOCUMENT GENERATORS
# -------------------------------------------------------------

def build_horizontal_svg(symbol_svg, bg_color=None, primary_color=CHARCOAL, gold_color=GOLD, is_monochrome=False, mono_color="#000000"):
    bg_rect = f'<rect width="520" height="120" fill="{bg_color}" />' if bg_color else ''
    wordmark = get_wordmark_svg(primary_color, gold_color, is_monochrome, mono_color)
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 120" width="520" height="120">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;600&amp;family=Manrope:wght@600;800&amp;display=swap');
    </style>
  </defs>
  {bg_rect}
  <g transform="translate(8, 0)">
    {symbol_svg}
  </g>
  {wordmark}
</svg>"""

def build_stacked_svg(symbol_svg, bg_color=None, primary_color=CHARCOAL, gold_color=GOLD, is_monochrome=False, mono_color="#000000"):
    bg_rect = f'<rect width="300" height="230" fill="{bg_color}" />' if bg_color else ''
    wordmark = get_wordmark_stacked_svg(primary_color, gold_color, is_monochrome, mono_color)
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 230" width="300" height="230">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;600&amp;family=Manrope:wght@600;800&amp;display=swap');
    </style>
  </defs>
  {bg_rect}
  <g transform="translate(90, 16)">
    {symbol_svg}
  </g>
  {wordmark}
</svg>"""

def build_monogram_svg(symbol_svg, bg_color=None):
    bg_rect = f'<rect width="120" height="120" rx="20" fill="{bg_color}" />' if bg_color else ''
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  {bg_rect}
  {symbol_svg}
</svg>"""

# -------------------------------------------------------------
# HIGH-FIDELITY PNG RASTERIZER WITH PILLOW (4X SUPERSAMPLING)
# -------------------------------------------------------------

def rasterize_concept1_symbol(draw, scale=4, offset=(0,0), gold=GOLD, prim=CHARCOAL):
    ox, oy = offset
    c_gold = hex_to_rgba(gold)
    c_prim = hex_to_rgba(prim)
    
    # 'I' Pillar
    i_pts = [(ox + 22*scale, oy + 42*scale),
             (ox + 46*scale, oy + 26*scale),
             (ox + 46*scale, oy + 102*scale),
             (ox + 22*scale, oy + 102*scale)]
    draw.polygon(i_pts, fill=c_gold)
    
    # 'T' Crossbar and Stem
    t_pts = [(ox + 54*scale, oy + 20*scale),
             (ox + 102*scale, oy + 20*scale),
             (ox + 102*scale, oy + 44*scale),
             (ox + 88*scale, oy + 44*scale),
             (ox + 88*scale, oy + 102*scale),
             (ox + 64*scale, oy + 102*scale),
             (ox + 64*scale, oy + 44*scale),
             (ox + 54*scale, oy + 44*scale)]
    draw.polygon(t_pts, fill=c_prim)
    
    # Accent micro-facet
    acc_pts = [(ox + 22*scale, oy + 34*scale),
               (ox + 34*scale, oy + 26*scale),
               (ox + 46*scale, oy + 26*scale),
               (ox + 34*scale, oy + 34*scale)]
    draw.polygon(acc_pts, fill=hex_to_rgba(gold, 215))

def rasterize_concept2_symbol(draw, scale=4, offset=(0,0), gold=GOLD, prim=CHARCOAL):
    ox, oy = offset
    c_gold = hex_to_rgba(gold)
    c_prim = hex_to_rgba(prim)
    
    # 'I' Column
    draw.rounded_rectangle([ox + 24*scale, oy + 32*scale, ox + 42*scale, oy + 100*scale],
                           radius=2*scale, fill=c_gold)
    # 'T' Cantilever Crossbar
    draw.rounded_rectangle([ox + 24*scale, oy + 16*scale, ox + 100*scale, oy + 28*scale],
                           radius=2*scale, fill=c_prim)
    # 'T' Descending Pillar
    draw.rounded_rectangle([ox + 66*scale, oy + 28*scale, ox + 82*scale, oy + 100*scale],
                           radius=2*scale, fill=c_prim)
    # Horizon accent dot
    r = 3*scale
    cx, cy = ox + 94*scale, oy + 22*scale
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=c_gold)

def rasterize_concept3_symbol(draw, scale=4, offset=(0,0), gold=GOLD, soft_gold=SOFT_GOLD, prim=CHARCOAL):
    ox, oy = offset
    c_gold = hex_to_rgba(gold)
    c_soft = hex_to_rgba(soft_gold)
    c_prim = hex_to_rgba(prim)
    
    # 'I' Foundation Column
    draw.rectangle([ox + 22*scale, oy + 46*scale, ox + 46*scale, oy + 102*scale], fill=c_gold)
    # 'T' Top Lintel / Roof Beam
    draw.rectangle([ox + 18*scale, oy + 20*scale, ox + 102*scale, oy + 38*scale], fill=c_prim)
    # 'T' Keystone Stem
    draw.rectangle([ox + 54*scale, oy + 38*scale, ox + 78*scale, oy + 102*scale], fill=c_prim)
    # Top Chamfer Facet
    top_facet = [(ox + 18*scale, oy + 20*scale),
                 (ox + 28*scale, oy + 14*scale),
                 (ox + 106*scale, oy + 14*scale),
                 (ox + 102*scale, oy + 20*scale)]
    draw.polygon(top_facet, fill=c_soft)
    # Right Bevel Facet
    r_facet = [(ox + 102*scale, oy + 20*scale),
               (ox + 106*scale, oy + 14*scale),
               (ox + 106*scale, oy + 32*scale),
               (ox + 102*scale, oy + 38*scale)]
    draw.polygon(r_facet, fill=hex_to_rgba(gold, 230))
    # Interlocking Keystone Connector
    conn_pts = [(ox + 46*scale, oy + 46*scale),
                (ox + 54*scale, oy + 38*scale),
                (ox + 54*scale, oy + 54*scale),
                (ox + 46*scale, oy + 62*scale)]
    draw.polygon(conn_pts, fill=hex_to_rgba(gold, 150))

# Fallback robust rasterizer for wordmark using geometric drawing or Arial/Segoe fonts
def draw_wordmark_raster(draw, scale=4, offset=(136*4, 42*4), prim=CHARCOAL, gold=GOLD):
    ox, oy = offset
    # Try loading Windows Segoe or Arial font for supersampled rendering
    font_bold = None
    font_semi = None
    font_sub = None
    for fpath in ["C:/Windows/Fonts/segoeuib.ttf", "C:/Windows/Fonts/arialbd.ttf"]:
        if os.path.exists(fpath):
            font_bold = ImageFont.truetype(fpath, 34 * scale)
            break
    for fpath in ["C:/Windows/Fonts/segoeui.ttf", "C:/Windows/Fonts/arial.ttf"]:
        if os.path.exists(fpath):
            font_semi = ImageFont.truetype(fpath, 34 * scale)
            font_sub = ImageFont.truetype(fpath, 11 * scale)
            break
            
    c_prim = hex_to_rgba(prim)
    c_gold = hex_to_rgba(gold)
    
    if font_bold and font_semi:
        # Draw "IRA"
        draw.text((ox, oy + 4*scale), "IRA", font=font_bold, fill=c_prim)
        # Diamond separator
        d_x = ox + 72*scale
        d_y = oy + 22*scale
        draw.polygon([(d_x, d_y - 4*scale), (d_x + 4*scale, d_y), (d_x, d_y + 4*scale), (d_x - 4*scale, d_y)], fill=c_gold)
        # Draw "TECH"
        draw.text((ox + 84*scale, oy + 4*scale), "TECH", font=font_semi, fill=c_gold)
        # Draw Tagline
        draw.text((ox + 2*scale, oy + 48*scale), "DIGITAL SOLUTIONS. BUILT FOR GROWTH.", font=font_sub, fill=hex_to_rgba(prim, 190))
    else:
        # Fallback manual geometric rectangles
        pass

def draw_wordmark_stacked_raster(draw, scale=4, center_x=150*4, start_y=150*4, prim=CHARCOAL, gold=GOLD):
    font_bold = None
    font_semi = None
    font_sub = None
    for fpath in ["C:/Windows/Fonts/segoeuib.ttf", "C:/Windows/Fonts/arialbd.ttf"]:
        if os.path.exists(fpath):
            font_bold = ImageFont.truetype(fpath, 32 * scale)
            break
    for fpath in ["C:/Windows/Fonts/segoeui.ttf", "C:/Windows/Fonts/arial.ttf"]:
        if os.path.exists(fpath):
            font_semi = ImageFont.truetype(fpath, 32 * scale)
            font_sub = ImageFont.truetype(fpath, 10 * scale)
            break
            
    c_prim = hex_to_rgba(prim)
    c_gold = hex_to_rgba(gold)
    
    if font_bold and font_semi:
        # Measure and draw centered
        ira_w = draw.textlength("IRA ", font=font_bold)
        tech_w = draw.textlength("TECH", font=font_semi)
        total_w = ira_w + tech_w
        start_x = center_x - total_w / 2
        draw.text((start_x, start_y + 4*scale), "IRA ", font=font_bold, fill=c_prim)
        draw.text((start_x + ira_w, start_y + 4*scale), "TECH", font=font_semi, fill=c_gold)
        
        tag_text = "DIGITAL SOLUTIONS. BUILT FOR GROWTH."
        tag_w = draw.textlength(tag_text, font=font_sub)
        draw.text((center_x - tag_w / 2, start_y + 46*scale), tag_text, font=font_sub, fill=hex_to_rgba(prim, 190))

def generate_png(w, h, render_func, out_path, bg_color=None, scale=4):
    img = Image.new("RGBA", (w * scale, h * scale), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    if bg_color:
        draw.rectangle([0, 0, w * scale, h * scale], fill=hex_to_rgba(bg_color))
    render_func(draw, scale)
    # Downsample with Lanczos for studio antialiasing
    resampled = img.resize((w, h), resample=Image.Resampling.LANCZOS)
    resampled.save(out_path, "PNG")

# -------------------------------------------------------------
# MAIN GENERATION PROCESS
# -------------------------------------------------------------

print("Generating assets for all 3 IRA TECH logo concepts...")

concepts = [
    {
        "id": "concept-1",
        "name": "The Geometric Nexus",
        "description": "Geometric IT monogram with integrated negative space. The 'I' monolith and 'T' cantilever intersect with a dynamic 45-degree negative cut.",
        "symbol_func": get_concept1_symbol_svg,
        "raster_func": rasterize_concept1_symbol,
        "is_c3": False
    },
    {
        "id": "concept-2",
        "name": "The Continuous Horizon",
        "description": "Elegant minimalist IT symbol with custom wordmark. Clean monoline aesthetic with an asymmetric horizon cantilever representing growth.",
        "symbol_func": get_concept2_symbol_svg,
        "raster_func": rasterize_concept2_symbol,
        "is_c3": False
    },
    {
        "id": "concept-3",
        "name": "The Architectural Keystone",
        "description": "Contemporary architectural monogram. Multi-planar beveling and interlocking keystone geometry conveying structural enterprise durability.",
        "symbol_func": get_concept3_symbol_svg,
        "raster_func": rasterize_concept3_symbol,
        "is_c3": True
    }
]

for c in concepts:
    c_id = c["id"]
    svg_dir = os.path.join(BASE_DIR, c_id, "svg")
    png_dir = os.path.join(BASE_DIR, c_id, "png")
    os.makedirs(svg_dir, exist_ok=True)
    os.makedirs(png_dir, exist_ok=True)
    
    # 1. Primary Horizontal - Light Background
    sym_light = c["symbol_func"](gold_color=GOLD, primary_color=CHARCOAL) if not c["is_c3"] else c["symbol_func"](gold_color=GOLD, soft_gold_color=SOFT_GOLD, primary_color=CHARCOAL)
    svg_horiz_light = build_horizontal_svg(sym_light, bg_color=None, primary_color=CHARCOAL, gold_color=GOLD)
    with open(os.path.join(svg_dir, "primary-horizontal-light.svg"), "w", encoding="utf-8") as f:
        f.write(svg_horiz_light)
        
    def render_horiz_light(draw, s):
        c["raster_func"](draw, scale=s, offset=(8*s, 0), gold=GOLD, prim=CHARCOAL)
        draw_wordmark_raster(draw, scale=s, offset=(136*s, 38*s), prim=CHARCOAL, gold=GOLD)
    generate_png(520, 120, render_horiz_light, os.path.join(png_dir, "primary-horizontal-light.png"))
    
    # 2. Primary Horizontal - Dark Background
    sym_dark = c["symbol_func"](gold_color=GOLD, primary_color=PURE_WHITE) if not c["is_c3"] else c["symbol_func"](gold_color=GOLD, soft_gold_color=SOFT_GOLD, primary_color=PURE_WHITE)
    svg_horiz_dark = build_horizontal_svg(sym_dark, bg_color=None, primary_color=PURE_WHITE, gold_color=GOLD)
    with open(os.path.join(svg_dir, "primary-horizontal-dark.svg"), "w", encoding="utf-8") as f:
        f.write(svg_horiz_dark)
        
    def render_horiz_dark(draw, s):
        c["raster_func"](draw, scale=s, offset=(8*s, 0), gold=GOLD, prim=PURE_WHITE)
        draw_wordmark_raster(draw, scale=s, offset=(136*s, 38*s), prim=PURE_WHITE, gold=GOLD)
    generate_png(520, 120, render_horiz_dark, os.path.join(png_dir, "primary-horizontal-dark.png"))

    # 3. Stacked Logo - Light
    svg_stacked_light = build_stacked_svg(sym_light, bg_color=None, primary_color=CHARCOAL, gold_color=GOLD)
    with open(os.path.join(svg_dir, "stacked-light.svg"), "w", encoding="utf-8") as f:
        f.write(svg_stacked_light)
        
    def render_stacked_light(draw, s):
        c["raster_func"](draw, scale=s, offset=(90*s, 16*s), gold=GOLD, prim=CHARCOAL)
        draw_wordmark_stacked_raster(draw, scale=s, center_x=150*s, start_y=140*s, prim=CHARCOAL, gold=GOLD)
    generate_png(300, 230, render_stacked_light, os.path.join(png_dir, "stacked-light.png"))

    # 4. Stacked Logo - Dark
    svg_stacked_dark = build_stacked_svg(sym_dark, bg_color=None, primary_color=PURE_WHITE, gold_color=GOLD)
    with open(os.path.join(svg_dir, "stacked-dark.svg"), "w", encoding="utf-8") as f:
        f.write(svg_stacked_dark)
        
    def render_stacked_dark(draw, s):
        c["raster_func"](draw, scale=s, offset=(90*s, 16*s), gold=GOLD, prim=PURE_WHITE)
        draw_wordmark_stacked_raster(draw, scale=s, center_x=150*s, start_y=140*s, prim=PURE_WHITE, gold=GOLD)
    generate_png(300, 230, render_stacked_dark, os.path.join(png_dir, "stacked-dark.png"))

    # 5. Standalone Monogram - Light
    svg_mono_light = build_monogram_svg(sym_light)
    with open(os.path.join(svg_dir, "monogram-light.svg"), "w", encoding="utf-8") as f:
        f.write(svg_mono_light)
    def render_mono_light(draw, s):
        c["raster_func"](draw, scale=s, offset=(0, 0), gold=GOLD, prim=CHARCOAL)
    generate_png(120, 120, render_mono_light, os.path.join(png_dir, "monogram-light.png"))

    # 6. Standalone Monogram - Dark
    svg_mono_dark = build_monogram_svg(sym_dark)
    with open(os.path.join(svg_dir, "monogram-dark.svg"), "w", encoding="utf-8") as f:
        f.write(svg_mono_dark)
    def render_mono_dark(draw, s):
        c["raster_func"](draw, scale=s, offset=(0, 0), gold=GOLD, prim=PURE_WHITE)
    generate_png(120, 120, render_mono_dark, os.path.join(png_dir, "monogram-dark.png"))

    # 7. Standalone Monogram - Pure Gold
    sym_gold = c["symbol_func"](gold_color=GOLD, primary_color=GOLD) if not c["is_c3"] else c["symbol_func"](gold_color=GOLD, soft_gold_color=SOFT_GOLD, primary_color=GOLD)
    svg_mono_gold = build_monogram_svg(sym_gold)
    with open(os.path.join(svg_dir, "monogram-gold.svg"), "w", encoding="utf-8") as f:
        f.write(svg_mono_gold)
    def render_mono_gold(draw, s):
        c["raster_func"](draw, scale=s, offset=(0, 0), gold=GOLD, prim=GOLD)
    generate_png(120, 120, render_mono_gold, os.path.join(png_dir, "monogram-gold.png"))

    # 8. Monochrome Black
    sym_black = c["symbol_func"](is_monochrome=True, mono_color="#000000")
    svg_black = build_horizontal_svg(sym_black, is_monochrome=True, mono_color="#000000")
    with open(os.path.join(svg_dir, "monochrome-black.svg"), "w", encoding="utf-8") as f:
        f.write(svg_black)
    def render_mono_black(draw, s):
        c["raster_func"](draw, scale=s, offset=(8*s, 0), gold="#000000", prim="#000000")
        draw_wordmark_raster(draw, scale=s, offset=(136*s, 38*s), prim="#000000", gold="#000000")
    generate_png(520, 120, render_mono_black, os.path.join(png_dir, "monochrome-black.png"))

    # 9. Monochrome White
    sym_white = c["symbol_func"](is_monochrome=True, mono_color="#FFFFFF")
    svg_white = build_horizontal_svg(sym_white, is_monochrome=True, mono_color="#FFFFFF")
    with open(os.path.join(svg_dir, "monochrome-white.svg"), "w", encoding="utf-8") as f:
        f.write(svg_white)
    def render_mono_white(draw, s):
        c["raster_func"](draw, scale=s, offset=(8*s, 0), gold="#FFFFFF", prim="#FFFFFF")
        draw_wordmark_raster(draw, scale=s, offset=(136*s, 38*s), prim="#FFFFFF", gold="#FFFFFF")
    generate_png(520, 120, render_mono_white, os.path.join(png_dir, "monochrome-white.png"))

    # 10. Favicons & App Icons (32px, 64px, 192px, 512px)
    for size in [16, 32, 64, 192, 512]:
        fname = f"favicon-{size}x{size}.png" if size <= 64 else f"icon-{size}x{size}.png"
        generate_png(size, size, lambda draw, s, sz=size: c["raster_func"](draw, scale=(sz/120)*s, offset=(0,0), gold=GOLD, prim=CHARCOAL), os.path.join(png_dir, fname))
        
    print(f"Generated all SVGs and PNGs for {c['name']}")

print("All asset generations completed successfully.")

