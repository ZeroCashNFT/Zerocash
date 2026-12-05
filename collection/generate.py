import random, json, os, csv, math, io
from collections import Counter
import cairosvg
from PIL import Image

random.seed(2026)
N = 2222
SIZE = 512
OUT = "collection"
IPFS = "ipfs://REPLACE_WITH_IMAGES_CID"

BG = {"Cream":("#fff4d6","",30),"Sky":("#d9e4ea","",14),"Rose":("#e8d5d5","",14),"Mint":("#d6e6d3","",14),
      "Night City":("#1f2f4d","city",10),"Gold Rays":("#f5bd3f","rays",6),"Starry Night":("#14213d","stars",8),
      "Confetti":("#fff4d6","confetti",8),"Money Rain":("#fff4d6","coins",6)}
HOOD = {"Black":("#161616","#fff",40),"Gold":("#f5bd3f","#161616",10),"Navy":("#1f2f4d","#fff",14),"Forest":("#3f5d46","#fff",14),
        "Crimson":("#8a2b2b","#fff",12),"White":("#f1f1f1","#161616",10),"Purple":("#5b3a8c","#fff",8),"Teal":("#1f7a7a","#fff",8)}
SHADE = {"Black Pixel":("#111",50),"Gold":("#f5bd3f",12),"Red":("#c0392b",12),"Blue":("#2c6fbb",12),"Pink":("#e0457b",8),"Rainbow":("url(#rb)",3)}
CHAIN = {"None":45,"Gold Chain":25,"Silver Chain":15,"Diamond":10,"Bling":5}
HAND = {"None":30,"Cash":18,"Gold Bar":10,"Coffee":14,"Trophy":8,"Money Bag":12,"Gem":8}
HEAD = {"None":40,"Crown":6,"Cap":15,"Headphones":14,"Party Hat":10,"Beanie":15}
MOUTH = {"Smile":40,"Smirk":30,"Open":15,"Flat":15}
MP = {"Smile":"M82 118Q100 128 118 118","Smirk":"M84 122Q104 127 118 114","Flat":"M88 122h24","Open":""}

def hd(x, y):
    return f'<circle cx="{x}" cy="{y}" r="11" fill="#fff" stroke="#111" stroke-width="3"/>'

HANDS = {
"None": "",
"Cash": '<g transform="rotate(-18 50 140)"><rect x="22" y="112" width="44" height="26" rx="2" fill="#6fbf7b" stroke="#111" stroke-width="2.5"/><rect x="30" y="118" width="44" height="26" rx="2" fill="#86d391" stroke="#111" stroke-width="2.5"/><circle cx="52" cy="131" r="6" fill="none" stroke="#111" stroke-width="2"/></g>' + hd(50,152),
"Gold Bar": '<path d="M138 148l8-20h38l8 20z" fill="#f5bd3f" stroke="#111" stroke-width="3"/><path d="M152 136h26" stroke="#111" stroke-width="2"/>' + hd(160,152),
"Coffee": '<path d="M140 136h30l-4 28h-22z" fill="#fff" stroke="#111" stroke-width="3"/><path d="M170 142q12 4 0 14" fill="none" stroke="#111" stroke-width="3"/><path d="M148 128q-4-8 0-14M160 128q-4-8 0-14" stroke="#aaa" stroke-width="3" fill="none"/>' + hd(155,150),
"Trophy": '<path d="M138 118h34v14q0 18-17 18t-17-18z" fill="#f5bd3f" stroke="#111" stroke-width="3"/><rect x="150" y="150" width="10" height="10" fill="#c99a2e" stroke="#111" stroke-width="2"/><rect x="142" y="160" width="26" height="8" rx="2" fill="#111"/>' + hd(155,156),
"Money Bag": '<path d="M140 136l7-10h16l7 10q18 14 8 34h-48q-10-20 10-34z" fill="#c99a2e" stroke="#111" stroke-width="3"/><text x="155" y="160" text-anchor="middle" font-size="20" font-weight="800" fill="#111" font-family="sans-serif">$</text>' + hd(138,158),
"Gem": '<path d="M140 140l10-12h20l10 12-20 26z" fill="#7fd6f5" stroke="#111" stroke-width="3"/>' + hd(156,160),
}
HATS = {
"None": "",
"Crown": '<path d="M62 30l8-24 15 14 15-20 15 20 15-14 8 24z" fill="#f5bd3f" stroke="#111" stroke-width="3"/>',
"Cap": '<path d="M56 40Q60 4 100 4Q140 4 144 40z" fill="#c0392b" stroke="#111" stroke-width="3"/><path d="M128 38h42q0 9-42 9z" fill="#c0392b" stroke="#111" stroke-width="3"/>',
"Headphones": '<path d="M54 80Q54 14 100 14Q146 14 146 80" fill="none" stroke="#111" stroke-width="7"/><rect x="47" y="70" width="14" height="30" rx="6" fill="#f5bd3f" stroke="#111" stroke-width="3"/><rect x="139" y="70" width="14" height="30" rx="6" fill="#f5bd3f" stroke="#111" stroke-width="3"/>',
"Party Hat": '<path d="M76 30L100 2 124 30z" fill="#e0457b" stroke="#111" stroke-width="3"/><circle cx="100" cy="5" r="5" fill="#f5bd3f" stroke="#111" stroke-width="2"/>',
"Beanie": '<path d="M56 44Q56 6 100 6Q144 6 144 44z" fill="#5b3a8c" stroke="#111" stroke-width="3"/><rect x="54" y="38" width="92" height="12" rx="5" fill="#8d5fc2" stroke="#111" stroke-width="3"/><circle cx="100" cy="6" r="7" fill="#fff" stroke="#111" stroke-width="2"/>',
}

def decor(name):
    if name == "coins":
        return "".join(f'<circle cx="{x}" cy="{y}" r="9" fill="#f5bd3f" stroke="#111" stroke-width="2.5"/><path d="M{x-4} {y}h8" stroke="#111" stroke-width="2"/>' for x,y in [(20,30),(172,24),(26,104),(178,100),(100,10)])
    if name == "stars":
        return "".join(f'<circle cx="{x}" cy="{y}" r="2.5" fill="#fff"/>' for x,y in [(20,20),(60,40),(170,30),(184,90),(16,90),(120,12),(40,70)])
    if name == "city":
        a = "".join(f'<rect x="{x}" y="{y}" width="{w}" height="100"/>' for x,y,w in [(8,110,26),(36,90,24),(62,120,20),(130,100,26),(158,80,22),(182,118,18)])
        b = "".join(f'<rect x="{x}" y="{y}" width="4" height="4"/>' for x,y in [(16,122),(44,104),(140,114),(166,96)])
        return f'<g fill="rgba(0,0,0,.35)">{a}</g><g fill="#f5bd3f">{b}</g>'
    if name == "rays":
        l = "".join(f'<line x1="100" y1="100" x2="{100+200*math.cos(i*math.pi/4):.1f}" y2="{100+200*math.sin(i*math.pi/4):.1f}"/>' for i in range(8))
        return f'<g stroke="rgba(255,255,255,.4)" stroke-width="12">{l}</g>'
    if name == "confetti":
        cols = ["#e0457b","#7fd6f5","#f5bd3f","#6fbf7b"]
        return "".join(f'<rect x="{x}" y="{y}" width="9" height="5" fill="{cols[i%4]}" transform="rotate({i*40} {x} {y})"/>' for i,(x,y) in enumerate([(20,24),(56,12),(150,16),(184,40),(14,80),(186,96),(40,50),(166,66)]))
    return ""

def neck(c, logo):
    if c == "None":
        return f'<text x="100" y="190" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="18" fill="{logo}">0</text>'
    col = "#cfcfcf" if c == "Silver Chain" else "#f5bd3f"
    w = 7 if c == "Bling" else 4
    s = f'<path d="M70 146Q100 186 130 146" fill="none" stroke="{col}" stroke-width="{w}"/>'
    if c == "Diamond":
        s += '<path d="M92 168l8-8 8 8-8 12z" fill="#7fd6f5" stroke="#111" stroke-width="2"/>'
    elif c == "Bling":
        s += '<circle cx="100" cy="174" r="10" fill="#f5bd3f" stroke="#111" stroke-width="2.5"/><text x="100" y="180" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="14" fill="#111">$</text>'
    else:
        s += f'<circle cx="100" cy="171" r="6" fill="{col}"/>'
    return s

def svg(t):
    bgc, dec, _ = BG[t["Background"]]
    hf, hl, _ = HOOD[t["Hoodie"]]
    sh, _ = SHADE[t["Shades"]]
    m = MP[t["Expression"]]
    mouth = f'<path d="{m}" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/>' if m else '<ellipse cx="100" cy="122" rx="8" ry="6" fill="#111"/>'
    return (f'<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">'
        f'<defs><linearGradient id="rb"><stop offset="0" stop-color="#e0457b"/><stop offset=".5" stop-color="#f5bd3f"/><stop offset="1" stop-color="#2c6fbb"/></linearGradient></defs>'
        f'<rect width="200" height="200" fill="{bgc}"/>{decor(dec)}'
        f'<path d="M22 200Q26 138 100 138Q174 138 178 200Z" fill="{hf}" stroke="#111" stroke-width="3"/>'
        f'<path d="M78 140Q100 168 122 140" fill="none" stroke="#111" stroke-width="3"/>{neck(t["Chain"], hl)}'
        f'<rect x="55" y="22" width="90" height="120" rx="45" fill="#f6f6f6" stroke="#111" stroke-width="4"/>'
        f'<ellipse cx="100" cy="84" rx="14" ry="32" fill="#111"/><ellipse cx="100" cy="84" rx="6" ry="23" fill="#f6f6f6"/>'
        f'<g fill="{sh}" stroke="#111" stroke-width="2"><rect x="58" y="66" width="38" height="20"/><rect x="104" y="66" width="38" height="20"/><rect x="94" y="68" width="12" height="6"/></g>'
        f'<g fill="#fff"><rect x="63" y="70" width="6" height="4"/><rect x="109" y="70" width="6" height="4"/></g>{mouth}'
        f'{HANDS[t["Hand Item"]]}{HATS[t["Headwear"]]}</svg>')

def pick(d, i=-1):
    keys = list(d)
    w = [(v[i] if isinstance(v, tuple) else v) for v in d.values()]
    return random.choices(keys, w)[0]

cats = [("Background",BG),("Hoodie",HOOD),("Shades",SHADE),("Chain",CHAIN),("Hand Item",HAND),("Headwear",HEAD),("Expression",MOUTH)]
seen, items = set(), []
while len(items) < N:
    t = {k: pick(d) for k, d in cats}
    key = tuple(t.values())
    if key in seen: continue
    seen.add(key); items.append(t)

os.makedirs(f"{OUT}/images", exist_ok=True); os.makedirs(f"{OUT}/metadata", exist_ok=True)
for n, t in enumerate(items, 1):
    cairosvg.svg2png(bytestring=svg(t).encode(), write_to=f"{OUT}/images/{n}.png", output_width=SIZE, output_height=SIZE)
    meta = {"name": f"ZeroCash #{n}",
            "description": "ZeroCash: 2,222 chill, pixel-shaded legends. One zero, no stress.",
            "image": f"{IPFS}/{n}.png",
            "attributes": [{"trait_type": k, "value": v} for k, v in t.items()]}
    json.dump(meta, open(f"{OUT}/metadata/{n}.json", "w"), indent=2)

with open(f"{OUT}/rarity.csv", "w", newline="") as f:
    w = csv.writer(f); w.writerow(["trait_type", "value", "count", "percent"])
    for k, _ in cats:
        for v, c in Counter(t[k] for t in items).most_common():
            w.writerow([k, v, c, f"{c/N*100:.1f}%"])

sheet = Image.new("RGB", (6*200, 4*200), "#111")
for i in range(24):
    im = Image.open(f"{OUT}/images/{i+1}.png").convert("RGB").resize((200, 200))
    sheet.paste(im, ((i%6)*200, (i//6)*200))
sheet.save("preview.png")
print("done", len(items), "unique")
