#!/usr/bin/env python3
"""Bangun data portfolio dari Excel aset.

Membaca  projects/portfolio-assets-baru.xlsx
         tools/modules.json          (kategori, ringkasan ID/EN, tag, urutan)
         tools/translations-en.json  (judul & keterangan bahasa Inggris)
Menulis  data/projects.js            (dipakai index.html dan spa/)
         data/projects.json          (data yang sama, untuk keperluan lain)
         projects/<modul>/thumbs/*.webp  (640px, untuk card & filmstrip)
         projects/<modul>/web/*.webp     (1600px, untuk dialog)

Pemakaian:  python3 tools/build_data.py          (lewati gambar yang sudah ada)
            python3 tools/build_data.py --force  (buat ulang semua gambar)
Butuh: Pillow (pip install pillow). Excel dibaca tanpa openpyxl.
"""
import json
import sys
import zipfile
import xml.etree.ElementTree as ET
from datetime import date
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PROJECTS = ROOT / "projects"
XLSX = PROJECTS / "portfolio-assets-baru.xlsx"
NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
THUMB_W, WEB_W = 640, 1600
FORCE = "--force" in sys.argv


def read_xlsx(path):
    """Kembalikan baris sheet pertama sebagai list of dict (baris 1 = header)."""
    with zipfile.ZipFile(path) as z:
        shared = []
        if "xl/sharedStrings.xml" in z.namelist():
            root = ET.fromstring(z.read("xl/sharedStrings.xml"))
            for si in root.findall("m:si", NS):
                shared.append("".join(t.text or "" for t in si.iter(f"{{{NS['m']}}}t")))
        sheet = ET.fromstring(z.read("xl/worksheets/sheet1.xml"))

    def col_index(ref):
        letters = "".join(c for c in ref if c.isalpha())
        n = 0
        for c in letters:
            n = n * 26 + ord(c.upper()) - 64
        return n - 1

    rows = []
    for row in sheet.iter(f"{{{NS['m']}}}row"):
        vals = {}
        for c in row.findall("m:c", NS):
            t, v = c.get("t"), c.find("m:v", NS)
            if t == "s" and v is not None:
                val = shared[int(v.text)]
            elif t == "inlineStr":
                val = "".join(x.text or "" for x in c.iter(f"{{{NS['m']}}}t"))
            else:
                val = v.text if v is not None else ""
            vals[col_index(c.get("r"))] = (val or "").strip()
        if vals:
            rows.append([vals.get(i, "") for i in range(max(vals) + 1)])
    header, body = rows[0], rows[1:]
    return [dict(zip(header, r)) for r in body if any(r)]


def make_webp(src, dest, width, quality):
    if dest.exists() and not FORCE and dest.stat().st_mtime >= src.stat().st_mtime:
        return
    dest.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as im:
        im = im.convert("RGB")
        if im.width > width:
            im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        im.save(dest, "WEBP", quality=quality, method=6)


def main():
    meta = json.loads((ROOT / "tools/modules.json").read_text(encoding="utf-8"))["modules"]
    en = json.loads((ROOT / "tools/translations-en.json").read_text(encoding="utf-8"))
    rows = read_xlsx(XLSX)

    modules = {}
    for r in rows:
        rel = r["Relative Path"].replace("\\", "/")
        src = PROJECTS / rel
        if not src.exists():
            print(f"  ! file tidak ditemukan, dilewati: {rel}")
            continue
        slug = rel.split("/")[0]
        m = modules.setdefault(slug, {"slug": slug, "excelName": r["Modul"], "assets": []})
        title_en, caption_en = en.get(rel, [r["Judul"], r["Keterangan"]])
        asset = {
            "type": "video" if r["Jenis"].lower().startswith("video") else "image",
            "src": f"projects/{rel}",
            "title": {"id": r["Judul"], "en": title_en},
            "caption": {"id": r["Keterangan"], "en": caption_en},
        }
        if asset["type"] == "image":
            stem = src.stem
            thumb = src.parent / "thumbs" / f"{stem}.webp"
            web = src.parent / "web" / f"{stem}.webp"
            make_webp(src, thumb, THUMB_W, 78)
            make_webp(src, web, WEB_W, 84)
            asset["thumb"] = thumb.relative_to(ROOT).as_posix()
            asset["web"] = web.relative_to(ROOT).as_posix()
        m["assets"].append(asset)

    order = list(meta.keys())
    out = []
    for slug, m in sorted(modules.items(), key=lambda kv: order.index(kv[0]) if kv[0] in order else 999):
        info = meta.get(slug, {})
        images = [a for a in m["assets"] if a["type"] == "image"]
        videos = [a for a in m["assets"] if a["type"] == "video"]
        if not images:
            print(f"  ! modul {slug} tidak punya screenshot, dilewati")
            continue
        for v in videos:  # poster & thumbnail video = screenshot pertama
            v["thumb"], v["poster"] = images[0]["thumb"], images[0]["web"]
        demo = videos[0] if videos else None
        fallback = demo["caption"] if demo else images[0]["caption"]
        out.append({
            "slug": slug,
            "category": info.get("category", "platform"),
            "featured": bool(info.get("featured")),
            "wide": bool(info.get("wide")),
            "name": info.get("name", {"id": m["excelName"], "en": m["excelName"]}),
            "summary": info.get("summary", fallback),
            "tags": info.get("tags", []),
            "cover": images[0]["thumb"],
            "coverWeb": images[0]["web"],
            "previews": [a["thumb"] for a in images[:4]],
            "imageCount": len(images),
            "videoCount": len(videos),
            # video demo selalu tampil pertama di dialog
            "assets": videos + images,
        })

    data = {
        "generated": date.today().isoformat(),
        "stats": {
            "apps": sum(1 for m in out if m["category"] != "architecture"),
            "screenshots": sum(m["imageCount"] for m in out),
            "videos": sum(m["videoCount"] for m in out),
        },
        "modules": out,
    }
    (ROOT / "data").mkdir(exist_ok=True)
    payload = json.dumps(data, ensure_ascii=False, indent=1)
    (ROOT / "data/projects.json").write_text(payload + "\n", encoding="utf-8")
    (ROOT / "data/projects.js").write_text(
        "/* Dihasilkan oleh tools/build_data.py dari projects/portfolio-assets-baru.xlsx. Jangan diedit manual. */\n"
        f"window.PORTFOLIO_PROJECTS = {payload};\n",
        encoding="utf-8",
    )
    s = data["stats"]
    print(f"OK: {len(out)} modul, {s['apps']} aplikasi, {s['screenshots']} screenshot, {s['videos']} video")


if __name__ == "__main__":
    main()
