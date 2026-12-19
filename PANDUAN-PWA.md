# Memasang PWA SMANPRO SATU (GitHub Pages)

PWA ini adalah "bingkai" yang membuka aplikasi Apps Script SMANPRO SATU. Isinya ikon sekolah, layar pembuka,
dan tombol **Pasang**. Data tetap diambil langsung dari Apps Script.

## 1. Isi tautan aplikasi
Buka `index.html`, cari baris:

    var URL_APLIKASI = 'https://script.google.com/macros/s/GANTI_DENGAN_ID_DEPLOYMENT/exec';

Ganti dengan tautan **/exec** dari **Terapkan → Kelola deployment** di Apps Script.

## 2. Unggah ke GitHub
1. Masuk ke **github.com** → **New repository** → nama `smanpro-satu` → **Public** → **Create repository**.
2. Klik **uploading an existing file**, lalu seret semua isi folder ini: `index.html`, `manifest.webmanifest`, `sw.js`,
   dan folder `icons` beserta 5 gambarnya. Klik **Commit changes**.
3. Buka **Settings → Pages**, lalu atur **Branch: main / (root)** → **Save**.
4. Tunggu 1–2 menit. Alamat PWA-nya menjadi: `https://NAMA-AKUN-GITHUB.github.io/smanpro-satu/`

## 3. Pasang di HP
- **Android (Chrome):** buka alamat tadi, ketuk **Pasang** di kotak yang muncul, atau menu ⋮ → **Instal aplikasi**.
- **iPhone (Safari):** ketuk **Bagikan** → **Tambah ke Layar Utama**.

## Catatan
- Kode Apps Script yang diperbarui (Versi baru di deployment yang sama) **tidak** perlu mengubah PWA, karena tautan /exec-nya tetap sama.
- Kalau membuat **deployment baru** (tautan /exec berubah), ganti `URL_APLIKASI` di `index.html` lalu unggah ulang.
- Setelah mengubah file PWA, naikkan `VERSI` di `sw.js` (misalnya `smanpro-satu-v2`) agar HP mengambil versi terbaru.
