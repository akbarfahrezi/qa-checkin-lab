# Data Peserta (Disamarkan)

## 1. Tujuan

Dataset ini berasal dari daftar pendaftaran PIR 2026 berisi 108 baris. Data asli memuat NIK, email, nomor HP, domisili, dan instansi. Repo ini publik, jadi seluruh identitas langsung dibuang sebelum data masuk ke aplikasi.

Yang dipertahankan hanya jumlah peserta dan sebaran pekerjaan. Nama, organisasi, dan kode dibuat ulang.

## 2. Apa yang diubah

| Data asli | Perlakuan |
| --- | --- |
| Nama lengkap | Diganti nama fiktif. 36 nama depan dan 36 nama belakang diacak menjadi 108 nama unik. |
| NIK | Dihapus. |
| Email | Dihapus. |
| Nomor HP | Dihapus. |
| Domisili | Diringkas menjadi kota atau wilayah. Alamat jalan dibuang. |
| Instansi | Digeneralisasi menjadi jenis fasilitas dan kota, misalnya `Rumah Sakit Samarinda`. |
| Pekerjaan | Dinormalisasi ke lima kategori. |

Tidak ada satu pun nilai asli dari kolom NIK, email, nomor HP, atau alamat yang tersimpan di repo.

## 3. Komposisi

| Atribut | Nilai |
| --- | --- |
| Jumlah peserta | 108 |
| Peran | `Peserta` untuk semua baris |
| Organisasi unik | 23 |
| Format kode | `QR-2026-0001` sampai `QR-2026-0108` |
| Sumber utama | `src/data/participants.json` |
| Salinan CSV | `data/participants.csv` |

Sebaran pekerjaan:

| Pekerjaan | Jumlah |
| --- | --- |
| Dokter Umum | 69 |
| Residen/Mahasiswa Kedokteran | 18 |
| Tidak Disebutkan | 10 |
| Perawat | 9 |
| Dokter Spesialis | 2 |

Sebaran jenis organisasi:

| Jenis | Jumlah |
| --- | --- |
| Rumah Sakit | 49 |
| Kampus | 16 |
| Fasilitas Kesehatan | 16 |
| Peserta Mandiri | 15 |
| Klinik | 6 |
| Puskesmas | 6 |

Angka pada tabel jenis organisasi mengikuti kategori hasil generalisasi. Peserta tanpa instansi menjadi `Peserta Mandiri`.

## 4. Struktur data

| Field | Tipe | Contoh | Keterangan |
| --- | --- | --- | --- |
| `id` | string | `P-001` | ID internal peserta |
| `name` | string | `Adi Anggraini` | Nama fiktif |
| `organization` | string | `Rumah Sakit Samarinda` | Jenis fasilitas dan kota |
| `code` | string | `QR-2026-0001` | Kode check-in, unik |
| `role` | string | `Peserta` | Selalu `Peserta` |
| `job` | string | `Dokter Umum` | Pekerjaan hasil normalisasi |

## 5. Contoh data

| ID | Nama | Organisasi | Kode | Pekerjaan |
| --- | --- | --- | --- | --- |
| P-001 | Adi Anggraini | Rumah Sakit Samarinda | QR-2026-0001 | Dokter Umum |
| P-002 | Agus Astuti | Rumah Sakit Samarinda | QR-2026-0002 | Dokter Umum |
| P-003 | Aisyah Cahyani | Puskesmas Balikpapan | QR-2026-0003 | Dokter Umum |
| P-004 | Andi Darmawan | Rumah Sakit Balikpapan | QR-2026-0004 | Dokter Umum |
| P-005 | Anisa Fauzi | Rumah Sakit Kutai Barat | QR-2026-0005 | Dokter Umum |
| P-006 | Arif Firmansyah | Rumah Sakit Luar Kaltim | QR-2026-0006 | Dokter Spesialis |
| P-007 | Ayu Hakim | Rumah Sakit Balikpapan | QR-2026-0007 | Dokter Umum |
| P-008 | Bayu Handayani | Rumah Sakit Kalimantan Utara | QR-2026-0008 | Dokter Umum |
| P-009 | Bima Hartono | Rumah Sakit Samarinda | QR-2026-0009 | Dokter Umum |
| P-010 | Budi Hidayat | Rumah Sakit Samarinda | QR-2026-0010 | Dokter Umum |

Daftar lengkap ada di [data/participants.csv](../data/participants.csv).

## 6. Daftar organisasi

1. Rumah Sakit Samarinda
2. Rumah Sakit Balikpapan
3. Rumah Sakit Kutai Kartanegara
4. Rumah Sakit Luar Kaltim
5. Rumah Sakit Kalimantan Utara
6. Rumah Sakit Berau
7. Rumah Sakit Bontang
8. Rumah Sakit Kalimantan Timur
9. Rumah Sakit Kutai Barat
10. Kampus Samarinda
11. Puskesmas Samarinda
12. Puskesmas Balikpapan
13. Puskesmas Kutai Kartanegara
14. Puskesmas Penajam Paser Utara
15. Klinik Samarinda
16. Klinik Balikpapan
17. Fasilitas Kesehatan Samarinda
18. Fasilitas Kesehatan Balikpapan
19. Fasilitas Kesehatan Kutai Kartanegara
20. Fasilitas Kesehatan Kutai Timur
21. Fasilitas Kesehatan Kalimantan Utara
22. Fasilitas Kesehatan Luar Kaltim
23. Peserta Mandiri

Nama kota hanya dipakai untuk memberi konteks wilayah. Tidak ada nama rumah sakit, kampus, atau klinik asli yang ditampilkan.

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

## 9. Aturan saat memperbarui data

1. Jangan menyalin nama, NIK, email, nomor HP, atau alamat asli ke repo.
2. Ganti nama dengan nama fiktif dan pastikan tetap unik.
3. Ringkas instansi menjadi jenis dan kota.
4. Jaga format kode `QR-2026-NNNN` dan pastikan unik.
5. Perbarui `src/data/participants.json` dan `data/participants.csv` bersamaan.
6. Jalankan `npm test` untuk memastikan jumlah peserta dan alur check-in tetap sesuai.
