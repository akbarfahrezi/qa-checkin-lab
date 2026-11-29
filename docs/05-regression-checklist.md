# Checklist Regresi

Checklist ini dipakai sebelum perubahan dianggap selesai dan sebelum rilis. Semua item di bawah sudah diverifikasi pada 28 November 2026.

## 1. Persiapan

- [x] Dependency terpasang dengan `npm install`.
- [x] Build lulus dengan `npm run build` tanpa error TypeScript.
- [x] Server lokal berjalan di `http://127.0.0.1:4173`.
- [x] `localStorage` dibersihkan sebelum skenario dimulai.

## 2. Smoke test

| Item | Langkah | Hasil |
| --- | --- | --- |
| [x] Halaman terbuka | Buka URL utama | Judul dan formulir tampil, tidak ada layar kosong |
| [x] Data awal | Amati penghitung peserta | 108 peserta terdaftar, 0 hadir, empty state terlihat |
| [x] Check-in dasar | Check-in `QR-2026-0001` | 1 baris, status sukses, hadir 1 |
| [x] Validasi dasar | Submit kode kosong | Status error, tidak ada baris baru |
| [x] Reload | Muat ulang setelah check-in | Data tetap ada |
| [x] Reset | Reset lalu konfirmasi | Data terhapus, empty state kembali |

## 3. Regresi per bug

### BUG-001: kegagalan penyimpanan lokal

- [x] `writeList` mengembalikan nilai boolean.
- [x] Check-in dengan `setItem` yang melempar error menampilkan status error.
- [x] Tidak ada pesan sukses palsu saat penyimpanan gagal.
- [x] Setelah reload, data yang gagal disimpan memang tidak ada.
- [x] Jalur sinkronisasi juga menampilkan error jika penyimpanan gagal.
- [x] TC-012 lulus.

### BUG-002: toggle offline saat sinkronisasi

- [x] Toggle offline nonaktif selama sinkronisasi.
- [x] Toggle aktif kembali setelah sinkronisasi selesai.
- [x] Status akhir tidak bertentangan.
- [x] TC-013 lulus.
- [x] TC-006 dan TC-011 tetap lulus.

### BUG-003: robots.txt

- [x] `GET /robots.txt` mengembalikan status 200.
- [x] Isi file berisi `User-agent` dan `Allow`.
- [x] Lighthouse SEO 100 tanpa kegagalan robots.
- [x] File ikut tersalin ke hasil build.

## 4. Fungsional

- [x] Check-in kode valid menambah tepat satu baris.
- [x] Pencocokan kode tidak membedakan huruf besar dan kecil.
- [x] Kode kosong ditolak.
- [x] Kode tidak dikenal ditolak.
- [x] Kode ganda ditolak dengan status warning.
- [x] Check-in saat offline masuk antrean.
- [x] Sinkronisasi mengosongkan antrean dan menandai baris tersinkron.
- [x] Tombol sinkron nonaktif saat antrean kosong atau offline.
- [x] Penghitung hadir dan antrean sesuai jumlah baris.
- [x] Metrik respons terakhir dan rata-rata terisi.
- [x] Target 2 detik ditampilkan dengan benar.
- [x] Reset dengan Batal tidak mengubah data.
- [x] Reset dengan OK menghapus data.

## 5. Ketahanan dan keamanan input

- [x] Data bertahan setelah reload.
- [x] Status tersinkron bertahan setelah reload.
- [x] Input 100 karakter dipotong pada tampilan pesan.
- [x] Tag HTML pada input tidak dieksekusi.
- [x] Tidak ada error console atau pageerror pada alur utama.
- [x] Tidak ada data pribadi nyata di repo.

## 6. Responsif dan aksesibilitas

- [x] Tidak ada overflow horizontal pada 320, 360, 375, 414, 768, dan 1024 piksel.
- [x] Tabel berubah menjadi kartu pada lebar 640 piksel ke bawah.
- [x] Target sentuh tombol minimal 40 piksel.
- [x] Skip link tersedia.
- [x] Status memakai `role="status"` dan `aria-live`.
- [x] Fokus keyboard terlihat.
- [x] Tema gelap dan terang berfungsi.
- [x] Preferensi tema bertahan setelah reload.
- [x] Lighthouse Accessibility 100.
- [x] Lighthouse Best Practices 100.

## 7. Perintah verifikasi

```bash
npm run build
npm test
```

Hasil yang diharapkan: build sukses dan 13 tes lulus.

## 8. Kriteria tanda tangan

| Kriteria | Status |
| --- | --- |
| Semua tes otomatis lulus | Ya |
| Tidak ada bug High atau Medium terbuka | Ya |
| Semua bug yang diperbaiki punya verifikasi | Ya |
| Dokumentasi diperbarui | Ya |
| Siap untuk demo publik | Ya |

| Peran | Nama | Tanggal |
| --- | --- | --- |
| QA Engineer | Muhammad Akbar Fahrezi | 28 November 2026 |
