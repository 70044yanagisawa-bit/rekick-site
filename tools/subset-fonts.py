#!/usr/bin/env python3
"""サイトで使っている文字だけを含む軽いフォント（woff2）を作る。

ページの文章を変えて新しい漢字などが増えたら、これを実行し直す。
  pip install fonttools brotli
  python3 tools/subset-fonts.py
Google Fonts から元のフォントを取ってきて、public/assets/fonts/ に書き出す。
（入っていない文字は、ヒラギノ明朝・游明朝などで表示される）
"""
import pathlib, re, subprocess, sys, tempfile, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public/assets/fonts"
UA = {"User-Agent": "Mozilla/5.0"}
FONTS = [  # (Google Fonts の family, 太さ, 出力名, 日本語を含むか)
    ("Shippori+Mincho", 500, "shippori-500", True),
    ("Shippori+Mincho", 600, "shippori-600", True),
    ("Shippori+Mincho", 700, "shippori-700", True),
    ("Cormorant+Garamond", 500, "cormorant-500", False),
    ("Cormorant+Garamond", 600, "cormorant-600", False),
]

def site_text():
    chars = set(chr(c) for c in range(0x20, 0x7F))
    chars |= set("　、。・「」『』（）【】〈〉《》ー〜―…‥！？：；％＆＋－＝／×÷→←↑↓○●◎△□■※々〆ヶヵ＃＠“”‘’–—·")
    for p in (ROOT / "public").rglob("*"):
        if p.suffix in (".html", ".js", ".css"):
            t = p.read_text(encoding="utf-8")
            t = re.sub(r"<[^>]+>", " ", t) if p.suffix == ".html" else t
            chars |= set(t)
    # 半角・全角のかなは全部入れておく（文章を少し直しても欠けにくいように）
    chars |= set(chr(c) for c in range(0x3041, 0x3097))
    chars |= set(chr(c) for c in range(0x30A1, 0x30FB))
    return "".join(sorted(c for c in chars if ord(c) >= 0x20))

def fetch_ttf(family, weight):
    css = urllib.request.urlopen(urllib.request.Request(
        f"https://fonts.googleapis.com/css2?family={family}:wght@{weight}", headers=UA)).read().decode()
    url = re.search(r"url\((https://[^)]+)\)", css).group(1)
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA)).read()

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    jp = site_text()
    latin = "".join(chr(c) for c in range(0x20, 0x7F)) + "–—‘’“”·…"
    with tempfile.TemporaryDirectory() as d:
        for family, w, name, is_jp in FONTS:
            src = pathlib.Path(d) / f"{name}.ttf"
            src.write_bytes(fetch_ttf(family, w))
            txt = pathlib.Path(d) / f"{name}.txt"
            txt.write_text(jp if is_jp else latin, encoding="utf-8")
            subprocess.run([sys.executable, "-m", "fontTools.subset", str(src),
                            f"--text-file={txt}", "--flavor=woff2", "--layout-features=*",
                            f"--output-file={OUT / (name + '.woff2')}"], check=True)
            print(name, (OUT / (name + ".woff2")).stat().st_size)

if __name__ == "__main__":
    main()
