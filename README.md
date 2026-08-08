# Situs Web CV Marina Indo Tani

Situs korporat statis untuk CV Marina Indo Tani — galangan/produsen kapal dan
perahu FRP serta general contractor di Luwuk, Kabupaten Banggai, Sulawesi Tengah.

**Teknologi:** HTML5 + CSS + JavaScript murni. Tanpa build step, tanpa npm,
tanpa framework, tanpa CDN eksternal. Seluruh folder bisa langsung diunggah
(drag-and-drop) ke layanan hosting statis dan diedit dengan editor teks biasa.

> **Sebelum dipublikasikan:** lengkapi seluruh data berpenanda `ISI:` sesuai
> [CHECKLIST-KONTEN.md](CHECKLIST-KONTEN.md).

## Struktur

```
index.html            Beranda
kapabilitas.html      Fasilitas, proses produksi FRP, kapasitas, QC
legalitas.html        Legalitas, TKDN, jalur BKI, MoU Untad
proyek.html           Rekam jejak pekerjaan
litbang.html          Divisi Litbang
kontak.html           Kontak + formulir penawaran
produk/index.html     Katalog (filter kategori & LOA)
produk/detail.html    Detail produk, dirender dari produk.json via ?id=
data/produk.json      SATU-SATUNYA sumber data produk
data/i18n.json        Terjemahan ID/EN
assets/css|js|img|docs
sitemap.xml, robots.txt
```

## Cara menambah produk baru

Tidak perlu menyentuh HTML sama sekali.

1. Buka `data/produk.json`.
2. Salin salah satu entri di dalam array `"produk"` (dari `{` sampai `}`,
   perhatikan koma pemisah antarentri).
3. Ganti nilainya:
   - `id` — unik, huruf kecil dan tanda hubung, contoh `kif-20`. ID ini menjadi
     alamat halaman: `produk/detail.html?id=kif-20`.
   - `kategori` — harus salah satu `slug` yang terdaftar di `meta.kategori`.
   - `spesifikasi` — isi seluruh field; field dimensi (`loa_m` dll.) diisi angka
     dengan titik desimal (contoh `12.5`) agar filter LOA dan satuan otomatis
     berfungsi.
   - `gambar` — daftar foto (lihat bagian berikut).
   - `file_spesifikasi_pdf` — arahkan ke PDF di `assets/docs/`.
4. Simpan, lalu periksa hasilnya di `produk/index.html`.
5. Tambahkan satu baris URL produk baru di `sitemap.xml`.

Validasi cepat bila katalog tiba-tiba kosong (biasanya koma/kurung JSON):
buka `data/produk.json` di https://jsonlint.com atau jalankan
`python3 -m json.tool data/produk.json`.

## Cara mengganti / menambah gambar

1. Siapkan foto maksimal **200 KB** per file, dalam dua format: WebP (utama)
   dan JPG (cadangan). Konversi bisa memakai https://squoosh.app (gratis,
   berjalan di browser). Ukuran piksel yang disarankan: lebar 1200 px.
2. Beri nama sesuai pola `id-produk-nomor`, contoh: `kif-10-1.webp` dan
   `kif-10-1.jpg`, lalu letakkan di `assets/img/produk/`.
3. Daftarkan di entri produk pada `data/produk.json`:

   ```json
   "gambar": [
     {
       "webp": "assets/img/produk/kif-10-1.webp",
       "jpg": "assets/img/produk/kif-10-1.jpg",
       "alt": "Kapal ikan FRP seri 10 meter tampak samping"
     }
   ]
   ```

   Field `alt` wajib diisi (aksesibilitas dan SEO). Bila file foto belum ada,
   situs otomatis menampilkan gambar pengganti (`placeholder.svg`).

## Cara mengubah teks halaman

- Teks bahasa Indonesia: langsung di file HTML masing-masing halaman.
- Terjemahan Inggris: `data/i18n.json`. Setiap elemen HTML ber-atribut
  `data-i18n="kunci"` mengambil terjemahan dari kunci yang sama di bagian
  `"en"`. Jika mengubah teks ID di HTML, ubah juga nilai kunci itu di bagian
  `"id"` agar toggle bahasa tetap konsisten.

## Cara deploy

### Cloudflare Pages (disarankan — gratis, cepat di Indonesia)

1. Buka https://dash.cloudflare.com → **Workers & Pages** → **Create** →
   **Pages** → **Upload assets**.
2. Beri nama proyek (mis. `marina-indo-tani`), lalu tarik-lepas seluruh isi
   folder situs ini (bukan foldernya, tetapi isinya — `index.html` harus berada
   di akar unggahan).
3. Klik **Deploy**. Situs langsung aktif di `nama-proyek.pages.dev`.
4. Hubungkan domain resmi melalui menu **Custom domains**, lalu perbarui
   `sitemap.xml`, `robots.txt`, dan JSON-LD di `index.html` (lihat checklist).
5. Untuk pembaruan berikutnya: buka proyek → **Create new deployment** →
   unggah ulang seluruh isi folder.

### Netlify (alternatif)

1. Buka https://app.netlify.com/drop.
2. Tarik-lepas folder situs ke halaman tersebut. Selesai — Netlify memberi
   alamat `*.netlify.app`.
3. Domain resmi dapat dihubungkan melalui **Domain settings**.

Kedua layanan otomatis menyajikan HTTPS. Tidak ada proses build yang perlu
dikonfigurasi — pilih "no build command" bila ditanya.

## Pemeriksaan sebelum publikasi

1. Semua `ISI:` telah diganti (`grep -rn "ISI:" .`).
2. `python3 -m json.tool data/produk.json` dan `data/i18n.json` tidak error.
3. Klik seluruh menu dan tombol pada ponsel dan komputer.
4. Uji "Salin Tabel Spesifikasi" lalu tempel ke Word/Google Docs.
5. Uji tombol WhatsApp: pesan pre-filled harus menyebut nama produk dan ID.
