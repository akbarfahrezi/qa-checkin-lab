# Test Case

Versi 1.0, 28 November 2026. Total 22 test case: 13 otomatis dan 9 manual. Semua berstatus **Lulus** pada eksekusi terakhir.

Versi mesin terbaca ada di [03-test-cases.csv](03-test-cases.csv).

## Ringkasan

| Tipe | Jumlah | Lulus | Gagal |
| --- | --- | --- | --- |
| Otomatis | 13 | 13 | 0 |
| Manual | 9 | 9 | 0 |
| **Total** | **22** | **22** | **0** |

## TS-01 Check-in valid

Prasyarat: aplikasi terbuka di `http://127.0.0.1:4173` dan `localStorage` kosong.

| ID | Judul | Langkah | Hasil diharapkan | Status |
| --- | --- | --- | --- | --- |
| TC-001 | QR valid mencatat kehadiran dan memenuhi target respons | Isi `QR-2026-0001`, klik Catat kehadiran | Status sukses berisi Adi Anggraini; 1 baris; hadir 1; antrean 1; target respons terpenuhi; respons kurang dari 2000 ms | Lulus |
| TC-002 | Kode dicocokkan tanpa membedakan huruf besar dan kecil | Isi `qr-2026-0005`, submit | Anisa Fauzi tercatat dengan kode `QR-2026-0005` | Lulus |
| TC-M01 | Keadaan awal menampilkan empty state dan 108 peserta | Amati papan kehadiran dan penghitung peserta | Empty state terlihat; peserta terdaftar 108; hadir 0 | Lulus |
| TC-M04 | Tombol Enter mengirim formulir | Isi `QR-2026-0002`, tekan Enter | Kehadiran tercatat tanpa klik tombol | Lulus |

## TS-02 Validasi input

Prasyarat: aplikasi terbuka dan `localStorage` kosong.

| ID | Judul | Langkah | Hasil diharapkan | Status |
| --- | --- | --- | --- | --- |
| TC-003 | Kode kosong ditolak | Klik Catat kehadiran tanpa mengisi kode | Status error berisi belum diisi; 0 baris; hadir 0 | Lulus |
| TC-004 | QR tidak valid ditolak | Isi `QR-9999-TIDAK-ADA`, submit | Status error berisi tidak dikenali; 0 baris; hadir 0 | Lulus |
| TC-M05 | Input panjang dipotong dan HTML tidak dieksekusi | Isi kode berisi `<img src=x onerror=alert(1)>` dan 100 karakter, submit | Pesan error memuat kode dipotong dengan elipsis; tidak ada elemen img dibuat; tidak ada alert | Lulus |

## TS-03 Duplikat dan integritas daftar

Prasyarat: aplikasi terbuka dan `localStorage` kosong.

| ID | Judul | Langkah | Hasil diharapkan | Status |
| --- | --- | --- | --- | --- |
| TC-005 | Pemindaian ganda tidak menambah baris | Check-in `QR-2026-0002`, lalu ulangi kode yang sama | Status warning berisi sudah tercatat; tetap 1 baris; hadir 1 | Lulus |
| TC-010 | Daftar peserta stabil dan duplikat tetap ditolak setelah reload | Cek jumlah peserta, check-in `QR-2026-0009`, reload, check-in kode yang sama | Peserta tetap 108; pemindaian kedua warning; tetap 1 baris | Lulus |

## TS-04 Persistensi data

Prasyarat: aplikasi terbuka dan `localStorage` kosong, kecuali TC-012 yang memakai penyimpanan rusak.

| ID | Judul | Langkah | Hasil diharapkan | Status |
| --- | --- | --- | --- | --- |
| TC-008 | Kehadiran dan antrean bertahan setelah halaman dimuat ulang | Check-in `QR-2026-0007`, muat ulang | 1 baris Ayu Hakim; hadir 1; antrean 1; tombol sinkron aktif | Lulus |
| TC-009 | Status tersinkron tetap tersimpan | Check-in `QR-2026-0008`, sinkronkan, muat ulang | Baris tetap Tersinkron; antrean 0 | Lulus |
| TC-012 | Kegagalan penyimpanan memunculkan error, bukan sukses | Modifikasi `Storage.prototype.setItem` agar melempar `QuotaExceededError` untuk kunci `qa-checkin-lab.*`, check-in `QR-2026-0001`, amati status, muat ulang | Status error berisi gagal disimpan ke perangkat; tidak ada klaim menunggu sinkronisasi; setelah reload 0 baris | Lulus |

## TS-05 Mode offline dan antrean

Prasyarat: aplikasi terbuka dan `localStorage` kosong.

| ID | Judul | Langkah | Hasil diharapkan | Status |
| --- | --- | --- | --- | --- |
| TC-006 | Check-in offline masuk antrean lalu tersinkron | Aktifkan offline, check-in `QR-2026-0003` dan `QR-2026-0004`, matikan offline, klik Sinkronkan | 2 baris Menunggu; antrean 2; tombol sinkron nonaktif saat offline; setelah sinkron antrean 0 dan kedua baris Tersinkron | Lulus |

## TS-06 Sinkronisasi

Prasyarat: aplikasi terbuka dan `localStorage` kosong.

| ID | Judul | Langkah | Hasil diharapkan | Status |
| --- | --- | --- | --- | --- |
| TC-007 | Tombol sinkronkan tidak aktif saat antrean kosong | Amati tombol, lalu check-in `QR-2026-0006` | Nonaktif saat antrean 0; aktif setelah check-in; status antrean 1 | Lulus |
| TC-013 | Toggle offline tidak bisa diubah selama sinkronisasi | Check-in `QR-2026-0002`, klik Sinkronkan, amati toggle selama proses, tunggu selesai | Toggle nonaktif selama sinkronisasi dan aktif kembali setelah antrean 0 | Lulus |

## TS-07 Reset data

Prasyarat: aplikasi terbuka dengan 1 kehadiran.

| ID | Judul | Langkah | Hasil diharapkan | Status |
| --- | --- | --- | --- | --- |
| TC-M02 | Membatalkan reset tidak menghapus data | Klik Reset data latihan, pilih Batal | Dialog muncul; 1 baris tetap ada | Lulus |
| TC-M03 | Mengonfirmasi reset menghapus data | Klik Reset data latihan, pilih OK | Halaman dimuat ulang; 0 baris; hadir 0; empty state terlihat | Lulus |

## TS-08 Responsif

Prasyarat: aplikasi terbuka dengan 1 kehadiran.

| ID | Judul | Langkah | Hasil diharapkan | Status |
| --- | --- | --- | --- | --- |
| TC-M07 | Layout tidak meluber pada 320 sampai 1024 piksel | Buka pada 320, 360, 375, 414, 768, dan 1024 piksel; bandingkan `scrollWidth` dengan `innerWidth` | Semua lebar sama; tidak ada overflow horizontal | Lulus |

## TS-09 Aksesibilitas dan tema

Prasyarat: aplikasi berjalan di server lokal.

| ID | Judul | Langkah | Hasil diharapkan | Status |
| --- | --- | --- | --- | --- |
| TC-M06 | Tema gelap berubah dan bertahan setelah reload | Klik Tema gelap, muat ulang | `data-theme` menjadi dark; setelah reload tetap dark; label menjadi Tema terang | Lulus |
| TC-M08 | Lighthouse aksesibilitas dan praktik terbaik 100 | Jalankan audit Lighthouse | Accessibility 100; Best Practices 100; tidak ada kegagalan | Lulus |

## TS-10 Kualitas teknis dan SEO

Prasyarat: aplikasi berjalan di server lokal dengan `public/robots.txt`.

| ID | Judul | Langkah | Hasil diharapkan | Status |
| --- | --- | --- | --- | --- |
| TC-011 | Tidak ada error console selama alur utama | Check-in `QR-2026-0010`, aktifkan offline, check-in `QR-2026-0011`, matikan offline, sinkronkan | Tidak ada console error maupun pageerror | Lulus |
| TC-M09 | robots.txt valid dan SEO 100 | Minta `/robots.txt`, jalankan Lighthouse | File berisi User-agent dan Allow; SEO 100; tidak ada kegagalan robots | Lulus |

## Catatan eksekusi

- Tes otomatis dijalankan dengan `npx playwright test` pada 28 November 2026 dan selesai dalam 8,7 detik.
- Tes manual dijalankan lewat skrip Playwright sementara dan audit Lighthouse pada server lokal yang sama.
- Skrip manual tidak disimpan di repo karena hanya alat bantu verifikasi. Hasilnya dicatat di dokumen ini dan di [07-test-summary-report.md](07-test-summary-report.md).
- TC-012 dan TC-013 adalah tes regresi yang ditambahkan setelah BUG-001 dan BUG-002 diperbaiki.
