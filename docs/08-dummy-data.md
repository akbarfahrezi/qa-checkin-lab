# Data Dummy

## 1. Tujuan

Data dummy dipakai agar aplikasi dapat didemokan dan diuji tanpa menyentuh data pribadi nyata. Seluruh nama orang, organisasi, dan kode peserta adalah fiktif.

## 2. Disclaimer

- Nama orang pada dataset adalah kombinasi nama umum yang dibuat untuk latihan.
- Organisasi memakai nama rekaan. Kemiripan dengan lembaga atau perusahaan nyata tidak disengaja.
- Tidak ada NIK, nomor telepon, email, alamat, atau data pribadi lain.
- Kode QR hanya string contoh, bukan kode dari sistem nyata.

## 3. Komposisi

| Atribut | Nilai |
| --- | --- |
| Jumlah peserta | 50 |
| Peran Peserta | 45 orang |
| Peran Panitia | 5 orang |
| Organisasi unik | 16 |
| Format kode | `QR-2026-0001` sampai `QR-2026-0050` |
| Sumber utama | `src/data/participants.json` |
| Salinan CSV | `data/participants.csv` |

Lima peserta terakhir memakai organisasi `Panitia Lokal` dengan peran `Panitia`. Sisanya adalah peserta umum dari berbagai kampus, sekolah, perusahaan, komunitas, dan instansi fiktif.

## 4. Struktur data

| Field | Tipe | Contoh | Keterangan |
| --- | --- | --- | --- |
| `id` | string | `P-001` | ID internal peserta |
| `name` | string | `Budi Santoso` | Nama fiktif |
| `organization` | string | `Universitas Cendana Nusantara` | Organisasi fiktif |
| `code` | string | `QR-2026-0001` | Kode check-in, unik |
| `role` | string | `Peserta` | `Peserta` atau `Panitia` |

## 5. Contoh data

| ID | Nama | Organisasi | Kode | Peran |
| --- | --- | --- | --- | --- |
| P-001 | Budi Santoso | Universitas Cendana Nusantara | QR-2026-0001 | Peserta |
| P-002 | Siti Rahmawati | Politeknik Bahari Nusantara | QR-2026-0002 | Peserta |
| P-003 | Andi Pratama | SMK Teknologi Nusantara | QR-2026-0003 | Peserta |
| P-004 | Dewi Lestari | Institut Digital Mahakam | QR-2026-0004 | Peserta |
| P-005 | Rizky Ramadhan | Universitas Rimba Raya | QR-2026-0005 | Peserta |
| P-006 | Nur Aisyah | PT Arunika Digital | QR-2026-0006 | Peserta |
| P-007 | Fajar Nugroho | PT Cakra Media Nusantara | QR-2026-0007 | Peserta |
| P-008 | Putri Handayani | CV Bumi Kreatif | QR-2026-0008 | Peserta |
| P-009 | Agus Setiawan | Komunitas Linux Mahakam | QR-2026-0009 | Peserta |
| P-010 | Maya Sari | Dinas Pendidikan Provinsi Nusantara | QR-2026-0010 | Peserta |

Daftar lengkap ada di [data/participants.csv](../data/participants.csv).

## 6. Daftar organisasi fiktif

1. Universitas Cendana Nusantara
2. Politeknik Bahari Nusantara
3. SMK Teknologi Nusantara
4. Institut Digital Mahakam
5. Universitas Rimba Raya
6. PT Arunika Digital
7. PT Cakra Media Nusantara
8. CV Bumi Kreatif
9. Komunitas Linux Mahakam
10. Dinas Pendidikan Provinsi Nusantara
11. Yayasan Literasi Digital
12. PT Sanggar Teknologi
13. Akademi Data Nusantara
14. PT Vidya Interaktif
15. Rumah Produksi Cahaya Timur
16. Panitia Lokal

## 7. Cara memakai data

- Aplikasi memuat `src/data/participants.json` saat build.
- Kolom input kode QR menampilkan daftar saran dari seluruh kode peserta.
- Untuk pengujian cepat, gunakan `QR-2026-0001` sampai `QR-2026-0005`.
- Untuk menguji duplikat, check-in kode yang sama dua kali.
- Untuk menguji kode tidak dikenal, gunakan `QR-9999-TIDAK-ADA`.
- CSV dapat diimpor ke spreadsheet atau alat manajemen tes.

## 8. Reset data latihan

Tombol **Reset data latihan** di footer menghapus data kehadiran setelah konfirmasi, lalu memuat ulang halaman. Data peserta tidak berubah karena berasal dari file aplikasi, bukan dari `localStorage`.

Kunci penyimpanan yang dipakai:

| Kunci | Isi |
| --- | --- |
| `qa-checkin-lab.local.v1` | Daftar kehadiran di perangkat |
| `qa-checkin-lab.cloud.v1` | Salinan simulasi cloud |
| `qa-lab-theme` | Preferensi tema terang atau gelap |

Untuk membersihkan manual, buka DevTools lalu jalankan:

```js
localStorage.removeItem("qa-checkin-lab.local.v1");
localStorage.removeItem("qa-checkin-lab.cloud.v1");
location.reload();
```

## 9. Menjaga data tetap fiktif

Jika menambah peserta baru:

1. Gunakan nama dan organisasi rekaan.
2. Jangan memakai data dari acara nyata tanpa izin.
3. Jaga format kode `QR-2026-NNNN` dan pastikan unik.
4. Perbarui `src/data/participants.json` dan `data/participants.csv` bersamaan.
5. Jalankan `npm test` untuk memastikan jumlah peserta dan alur check-in tetap sesuai.
