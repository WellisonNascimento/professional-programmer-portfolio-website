"""Tratamento de luz e cor da foto recortada, para combinar com o site escuro.

Uso (precisa do Pillow):
    python scripts/tratar-foto.py src/assets/foto-recorte.png src/assets/foto-recorte.webp [comparacao.png]

Faz: pretos mais fundos, sombras levemente frias, altas luzes suavizadas,
pernas sumindo em transparência, e exporta em 2x com nitidez extra.
A contraluz na cor de destaque fica no CSS (.foto-contraluz), porque a cor muda.
"""
import sys
from PIL import Image, ImageChops, ImageFilter, ImageEnhance
src_path, out_path = sys.argv[1:3]
cmp_path = sys.argv[3] if len(sys.argv) > 3 else None
src = Image.open(src_path).convert("RGBA")
W, H = src.size
r, g, b, a = src.split()

# 1) Curva: pretos mais fundos, sombras levemente frias e altas luzes
#    "seguradas" (a testa, o nariz e a camisa param de brilhar).
def curva(x, tom):
    t = x / 255
    t = max(0.0, (t - 0.03) / 0.97)                 # pretos mais fundos
    joelho = 0.62                                    # acima disso, comprime
    if t > joelho:
        u = (t - joelho) / (1 - joelho)
        t = joelho + (1 - joelho) * (u - 0.35 * u * u) / 0.65 * 0.9
    t = t * 0.9                                      # tudo um pouco mais escuro
    t = t + tom * (1 - t) * (1 - t) ** 2             # split-tone nas sombras
    return max(0, min(255, round(t * 255)))
r = r.point([curva(i, -0.02) for i in range(256)])
g = g.point([curva(i, 0.0) for i in range(256)])
b = b.point([curva(i, 0.04) for i in range(256)])
rgb = Image.merge("RGB", (r, g, b))
rgb = ImageEnhance.Color(rgb).enhance(0.92)   # pele menos alaranjada

# 3) Da cintura para baixo, a foto vai ficando transparente e se mistura
#    ao fundo do site (que é animado, então escurecer não basta).
vert = Image.new("L", (1, H))
for y in range(H):
    t = (y / H - 0.50) / 0.42
    t = max(0.0, min(1.0, t))
    vert.putpixel((0, y), int(255 * (1 - (t * t * (3 - 2 * t)))))
a = ImageChops.multiply(a, vert.resize((W, H)))

graded = Image.merge("RGBA", (*rgb.split(), a))

# 4) 2x com nitidez delicada (sem halos), compressão de alta qualidade.
big = graded.resize((W * 2, H * 2), Image.LANCZOS)
br, bg, bb, ba = big.split()
brgb = Image.merge("RGB", (br, bg, bb)).filter(ImageFilter.UnsharpMask(radius=1.6, percent=45, threshold=3))
out = Image.merge("RGBA", (*brgb.split(), ba))
out.save(out_path, quality=93, method=6, alpha_quality=100, use_sharp_yuv=True)

if cmp_path:
    # Comparação: antes x depois, sobre o fundo do site.
    antes = src.resize((W // 2, H // 2), Image.LANCZOS)
    depois = out.resize((W // 2, H // 2), Image.LANCZOS)
    c = Image.new("RGB", (W + 20, H // 2), (5, 5, 8))
    c.paste(antes, (0, 0), antes); c.paste(depois, (W // 2 + 20, 0), depois)
    c.save(cmp_path)
    # Zoom do peito para cima (enquadramento do início).
    box = (int(W*0.18), int(H*0.17), int(W*0.80), int(H*0.55))
    za = src.crop(box); zd = out.resize((W, H), Image.LANCZOS).crop(box)
    z = Image.new("RGB", (za.width * 2 + 20, za.height), (5, 5, 8))
    z.paste(za, (0, 0), za); z.paste(zd, (za.width + 20, 0), zd)
    z.save(cmp_path.replace(".png", "-zoom.png"))
