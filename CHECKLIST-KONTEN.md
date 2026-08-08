# CHECKLIST-KONTEN — Data yang Harus Dilengkapi Manual

Seluruh angka teknis, nomor dokumen, tanggal, dan kontak pada situs ini
sengaja **tidak dikarang** dan ditandai dengan penanda `ISI:` (di JSON/HTML)
atau `GANTI-DOMAIN.example` (untuk domain). Cari penanda dengan:

```
grep -rn "ISI:" .
grep -rn "ISI-" data/
grep -rn "GANTI-DOMAIN" .
```

Centang setiap butir setelah diisi dengan data resmi perusahaan.

## 1. Kontak resmi (prioritas tertinggi — tombol WA/email tidak berfungsi sebelum ini diisi)

- [ ] `data/produk.json` → `meta.kontak.whatsapp` — ganti `ISI-NOMOR-WA-FORMAT-62` dengan nomor WhatsApp format internasional tanpa tanda plus, contoh format: `62xxxxxxxxxx`
- [ ] `data/produk.json` → `meta.kontak.email` — ganti `ISI-EMAIL-RESMI` dengan alamat email resmi
- [ ] Footer semua halaman (blok "Kontak"): `index.html`, `produk/index.html`, `produk/detail.html`, `kapabilitas.html`, `legalitas.html`, `proyek.html`, `litbang.html`, `kontak.html` — teks `ISI: email resmi` dan `ISI: nomor WhatsApp`
- [ ] `kontak.html` (bagian "Kanal Resmi"): alamat lengkap galangan, nomor WA, email, dan tautan Google Maps

## 2. Domain

- [ ] `sitemap.xml` — seluruh `https://GANTI-DOMAIN.example`
- [ ] `robots.txt` — baris `Sitemap:`
- [ ] `index.html` — JSON-LD (`@id` dan `url` pada blok Organization/LocalBusiness)

## 3. Spesifikasi teknis produk (`data/produk.json`)

Untuk **setiap** entri produk (`pnk-05`, `kif-10`, `kif-16`, `amb-12`,
`spb-08`, `spb-12`, `kpn-15`, `kkt-14`) lengkapi seluruh field
`spesifikasi` yang bernilai `ISI: …`:

- [ ] `loa_m`, `lwl_m`, `breadth_m`, `depth_m`, `draft_m` (angka desimal, gunakan titik: `12.5`) — filter LOA katalog baru berfungsi setelah `loa_m` berisi angka
- [ ] `material_lambung` (jenis resin dan serat), `tebal_laminasi_mm`
- [ ] `kapasitas_penumpang`, `kapasitas_palka_ton`
- [ ] `mesin_rekomendasi`, `daya_hp`
- [ ] `kecepatan_maks_knot`, `kecepatan_jelajah_knot`
- [ ] `kapasitas_bbm_liter`, `kapasitas_air_tawar_liter`, `jangkauan_nm`, `berat_kosong_ton`
- [ ] `standar_acuan`
- [ ] `tkdn_persen` per tipe (harus dalam rentang sertifikat 82,90–86,39)
- [ ] `opsi_kustomisasi` (butir berpenanda `ISI:`)
- [ ] `catatan_teknis`
- [ ] Tinjau `nama` dan `id` tiap seri — sesuaikan dengan penamaan lini produk resmi perusahaan bila berbeda

## 4. Foto produk dan file PDF

- [ ] Unggah foto tiap produk ke `assets/img/produk/` sesuai nama file pada field `gambar` di `data/produk.json` (mis. `kif-10-1.webp` **dan** `kif-10-1.jpg`). Format WebP dengan fallback JPG, maksimal 200 KB per file. Sebelum foto tersedia, situs otomatis menampilkan `placeholder.svg`.
- [ ] Unggah PDF spesifikasi ke `assets/docs/` sesuai daftar pada `assets/docs/BACA-DULU.txt`
- [ ] (Opsional) foto fasilitas galangan ke `assets/img/fasilitas/` dan pasang di `kapabilitas.html`

## 5. Halaman kapabilitas (`kapabilitas.html`)

- [ ] Tabel "Fasilitas Galangan": luas lahan, bengkel laminasi, cetakan, fasilitas peluncuran, gudang, tenaga kerja (6 baris `ISI:`)
- [ ] Tabel "Kapasitas Produksi": unit/tahun dan durasi pengerjaan per kelas ukuran (3 baris × 2 kolom `ISI:`)

## 6. Halaman legalitas (`legalitas.html`)

- [ ] Tabel dokumen: nomor akta + notaris, NIB, NPWP, nomor sertifikat TKDN + masa berlaku, KBLI/izin, dokumen kualifikasi lain (6 baris `ISI:`)
- [ ] Blok MoU Untad: nomor, tanggal, masa berlaku, lingkup (4 butir `ISI:`)

## 7. Halaman rekam jejak (`proyek.html`)

- [ ] Tabel daftar pekerjaan: tahun, pemberi kerja, uraian, unit, nilai (3 baris contoh `ISI:` — tambah baris sesuai kebutuhan; **cantumkan nilai hanya bila diizinkan pemberi kerja**)
- [ ] Lini masa: tahun dan ringkasan per tonggak (3 butir contoh `ISI:`)

## 8. Halaman litbang (`litbang.html`)

- [ ] Tabel kegiatan kolaborasi Untad: kegiatan, mitra, periode, keluaran (2 baris contoh `ISI:`)

## 9. Verifikasi akhir sebelum publikasi

- [ ] Jalankan kembali `grep -rn "ISI:" .` — hasil harus kosong (kecuali file checklist ini)
- [ ] Uji tombol "Minta Penawaran" dan formulir kontak: pastikan WA terbuka dengan pesan benar
- [ ] Uji "Salin Tabel Spesifikasi" dan tempel ke dokumen Word
- [ ] Periksa tiap PDF terunduh dengan benar
