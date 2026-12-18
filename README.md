# Portfolio — Kiki Noviandi

AI Engineer & Full Stack Developer · IT Technical Lead

**Live:** https://noviandipakuan.github.io · **Versi Vue.js:** https://noviandipakuan.github.io/spa/

![Preview](assets/img/og-image.jpg)

Halaman portfolio statis yang di-host di GitHub Pages. Tidak memakai build step, jadi setiap `git push` ke `main` langsung tayang dalam 1–2 menit.

## Struktur

```
index.html              Versi utama (HTML + CSS + JavaScript + jQuery)
spa/                    Versi SPA (Vue.js 3), memakai data & CSS yang sama
assets/css/style.css    Stylesheet bersama
assets/js/main.js       Logika versi utama
assets/vendor/          jQuery 3.7.1 & Vue 3.5 (disimpan lokal)
assets/cv/              CV dalam PDF (tombol "Unduh CV")
assets/img/             Favicon, ikon, gambar Open Graph
data/content.js         Teks profil & antarmuka (ID/EN). Edit di sini
data/projects.js        Data project, DIHASILKAN dari Excel. Jangan diedit manual
projects/               Screenshot, video demo, dan Excel daftar aset
tools/                  Script pembangun data & metadata modul
```

## Menambah atau mengubah project

1. Taruh file screenshot (`.png`) atau video (`.mp4`) di `projects/<nama-modul>/`.
2. Tambahkan barisnya di `projects/portfolio-assets-baru.xlsx` (kolom: No, Modul, Jenis, Relative Path, Judul, Keterangan).
3. *(Opsional)* Tambahkan terjemahan bahasa Inggris di `tools/translations-en.json`. Atur kategori, ringkasan, tag, dan urutan modul di `tools/modules.json`.
4. Jalankan:
   ```bash
   pip install pillow           # sekali saja
   python3 tools/build_data.py  # membuat thumbnail WebP + data/projects.js
   ```
5. Commit & push:
   ```bash
   git add -A && git commit -m "Update project" && git push
   ```

Modul baru yang belum ada di `modules.json` tetap tampil. Ringkasannya diambil dari keterangan video demo, dan teks EN memakai teks ID bila terjemahannya belum ada.

## Menjalankan secara lokal

Cukup buka `index.html` di browser, atau jalankan server lokal:

```bash
python3 -m http.server 8000   # lalu buka http://localhost:8000
```

## Fitur

- Dwibahasa ID/EN. Bahasa terdeteksi dari browser, tersimpan otomatis, dan bisa dipaksa lewat `?lang=id`/`?lang=en`.
- Kartu project dengan filter kategori. Thumbnail berganti otomatis saat kartu di-hover.
- Dialog viewer untuk video demo dan screenshot. Navigasi dengan keyboard (← → Esc), swipe di ponsel, layar penuh, dan link langsung per aset, misalnya `#p/hris/3`.
- Gambar dioptimalkan ke WebP (thumbnail 640px, dialog 1600px), dan video baru dimuat saat dibuka.
- Meta SEO, Open Graph, schema.org `Person`, aksesibilitas keyboard, dan dukungan `prefers-reduced-motion`.

## Deploy (GitHub Pages)

Repo: `noviandipakuan.github.io` → **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.**

File `.nojekyll` membuat GitHub Pages menyajikan file apa adanya, tanpa diproses Jekyll.
