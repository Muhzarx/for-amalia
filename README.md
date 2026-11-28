# 💌 Untuk Amalia

Halaman kecil dari Hafizz buat sayang tercinta, **Amalia Lutfiana Dewi**.
Dimulai sejak **10 November 2025**.

## 🔗 Live demo

**https://foraliayangg.github.io/for-amalia/**

Bisa langsung dibuka di HP maupun laptop. Tidak perlu install apa-apa.

## Isi halaman

1. Pertanyaan pembuka dengan tombol "Tidak" yang kabur-kabur.
2. Hitungan waktu sejak jadian, jalan terus tiap detik.
3. Kartu alasan Hafizz sayang, dibuka satu-satu.
4. Surat penutup dengan efek ketik.

## Cara deploy ke GitHub Pages

```bash
git init
git add .
git commit -m "Untuk Amalia"
git branch -M main
git remote add origin https://github.com/foraliayangg/for-amalia.git
git push -u origin main
```

Lalu di GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
Tunggu 1-2 menit, link live demo di atas langsung aktif.

> Nama repo harus `for-amalia` supaya link di atas sesuai. Kalau pakai nama lain, ganti link live demo ini.

## Mau ubah isi?

Semua teks (tanggal, alasan, surat) ada di bagian `CONFIG` paling atas file `script.js`.

## Struktur

```
index.html   → kerangka halaman
style.css    → tampilan
script.js    → interaksi + isi teks (CONFIG)
```

Dibuat dengan 💗 oleh Hafizz.
