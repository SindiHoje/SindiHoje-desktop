"""
Ícone do SindiHoje Contador (Caio, 28/12/2026): o S do SindiHoje com um gráfico de barras num
círculo azul, no lugar do visto. Mesmo lugar e tamanho do selo do Consultor
(scripts/icones-consultor.py, no repositório SindiHoje).

Rodar da raiz: python scripts/icone-contador.py
"""
from PIL import Image, ImageDraw

AZUL = (18, 85, 138, 255)  # o azul do logo, #12558A
K = 4  # desenha em 4x, para as bordas saírem lisas

im = Image.open('icon-consultor.png').convert('RGBA')
# O selo: a caixa dos pontos âmbar.
px = im.load()
ambar = [(x, y) for y in range(im.height) for x in range(im.width) if px[x, y][0] > 170 and px[x, y][2] < 60]
x0, x1 = min(p[0] for p in ambar), max(p[0] for p in ambar)
y0, y1 = min(p[1] for p in ambar), max(p[1] for p in ambar)
cx, cy, r = (x0 + x1 + 1) / 2, (y0 + y1 + 1) / 2, (x1 - x0 + 1) / 2 + 1

big = Image.new('RGBA', (im.width * K, im.height * K), (0, 0, 0, 0))
d = ImageDraw.Draw(big)
C, Y, R = cx * K, cy * K, r * K
d.ellipse([C - R, Y - R, C + R, Y + R], fill=AZUL)
largura, vao, base = 0.26 * R, 0.14 * R, Y + 0.46 * R
inicio = C - (3 * largura + 2 * vao) / 2
for i, altura in enumerate((0.42, 0.66, 0.92)):
    x = inicio + i * (largura + vao)
    d.rounded_rectangle([x, base - altura * R, x + largura, base], radius=0.07 * R, fill=(255, 255, 255, 255))
im.alpha_composite(big.resize(im.size, Image.LANCZOS))
im.save('icon-contador.png')
im.save('build/icon-contador.ico', sizes=[(s, s) for s in (16, 24, 32, 48, 64, 256)])
print('selo em', cx, cy, 'raio', r)
