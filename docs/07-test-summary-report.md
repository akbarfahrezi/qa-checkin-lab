# Test Summary Report

## 1. Informasi dokumen

| Atribut | Nilai |
| --- | --- |
| Proyek | qa-checkin-lab |
| Dokumen | Laporan hasil pengujian |
| Versi | 1.0 |
| Tanggal | 28 November 2026 |
| Penulis | Muhammad Akbar Fahrezi |
| Status | Final |

## 2. Ringkasan

Pengujian mencakup check-in, validasi, duplikat, persistensi, offline dan sinkronisasi, reset, responsif, aksesibilitas, serta kualitas teknis. Ada 22 test case: 13 otomatis dan 9 manual. Setelah tiga bug diperbaiki, semuanya lulus.

Bug lebih dulu ketemu dari sesi eksplorasi, bukan dari tes otomatis awal. Dua di antaranya ada pada penanganan kegagalan penyimpanan dan penguncian kontrol saat sinkronisasi. Keduanya sekarang punya tes regresi permanen.

## 3. Yang diuji

- Check-in kode valid, tidak valid, kosong, duplikat, dan variasi huruf.
- Penyimpanan lokal, reload, dan kegagalan menulis.
- Mode offline, antrean, dan sinkronisasi manual.
- Reset data dengan Batal dan OK.
- Tampilan pada 320, 360, 375, 414, 768, dan 1024 piksel.
- Audit Lighthouse untuk aksesibilitas, praktik terbaik, dan SEO.
- Pemantauan console dan pageerror.

Yang tidak diuji: backend sungguhan, pemindaian kamera, autentikasi, uji beban, dan uji keamanan menyeluruh. Alasannya ada di [01-test-plan.md](01-test-plan.md).

## 4. Lingkungan

| Komponen | Nilai |
| --- | --- |
| Sistem operasi | Windows (win32) |
| Node.js | 24.22.1 |
| npm | 11.19.1 |
| TypeScript | 7.0.2 |
| Vite | 8.4.0 |
| Playwright | 1.65.1 |
| Browser | Google Chrome lokal, Chromium di CI |
| URL | `http://127.0.0.1:4173` |

## 5. Hasil otomatis

Perintah: `npx playwright test`

| Berkas | Fokus | Jumlah | Lulus | Gagal |
| --- | --- | --- | --- | --- |
| `01-checkin-valid.spec.ts` | Check-in valid dan pencocokan kode | 2 | 2 | 0 |
| `02-validation.spec.ts` | Input kosong, kode salah, duplikat | 3 | 3 | 0 |
| `03-offline-sync.spec.ts` | Antrean offline dan sinkronisasi | 2 | 2 | 0 |
| `04-regression.spec.ts` | Persistensi, console, regresi bug | 6 | 6 | 0 |
| **Total** | | **13** | **13** | **0** |

Durasi total: 8,7 detik dengan 4 worker.

Eksekusi awal sebelum perbaikan menjalankan 11 tes, semuanya lulus. 11 tes itu tidak menangkap BUG-001 dan BUG-002 karena keduanya ada di jalur kegagalan dan race condition. Setelah perbaikan, TC-012 dan TC-013 ditambahkan sehingga total menjadi 13.

## 6. Hasil manual

| Pemeriksaan | Hasil |
| --- | --- |
| Empty state dan 108 peserta terdaftar | Lulus |
| Reset dengan Batal mempertahankan data | Lulus |
| Reset dengan OK menghapus data | Lulus |
| Enter mengirim formulir | Lulus |
| Input panjang dipotong, HTML tidak dieksekusi | Lulus |
| Tema gelap berubah dan bertahan setelah reload | Lulus |
| Tidak ada overflow horizontal pada 6 lebar layar | Lulus |
| Lighthouse Accessibility dan Best Practices 100 | Lulus |
| robots.txt valid dan SEO 100 | Lulus |

## 7. Hasil non-fungsional

### Lighthouse setelah perbaikan

| Kategori | Skor |
| --- | --- |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

Sebelum BUG-003 diperbaiki, skor SEO 80 karena `robots.txt` tidak tersedia. Laporan lamanya ada di [evidence/lighthouse-seo-80-sebelum-perbaikan.json](evidence/lighthouse-seo-80-sebelum-perbaikan.json).

### Responsif

| Lebar | scrollWidth | innerWidth | Overflow |
| --- | --- | --- | --- |
| 320 | 320 | 320 | Tidak |
| 360 | 360 | 360 | Tidak |
| 375 | 375 | 375 | Tidak |
| 414 | 414 | 414 | Tidak |
| 768 | 768 | 768 | Tidak |
| 1024 | 1024 | 1024 | Tidak |

## 8. Bug

| ID | Tingkat | Ringkasan | Status |
| --- | --- | --- | --- |
| BUG-001 | High | Penyimpanan gagal, tapi pesannya sukses. Data hilang setelah reload | Diperbaiki, terverifikasi |
| BUG-002 | Medium | Toggle offline bisa diubah saat sinkronisasi jalan | Diperbaiki, terverifikasi |
| BUG-003 | Low | robots.txt tidak ada, SEO 80 | Diperbaiki, terverifikasi |

Tidak ada bug terbuka. Rincian ada di [04-bug-reports.md](04-bug-reports.md).

## 9. Metrik

| Metrik | Nilai |
| --- | --- |
| Test case dirancang | 22 |
| Test case dijalankan | 22 |
| Test case lulus | 22 |
| Test case gagal | 0 |
| Tingkat kelulusan setelah perbaikan | 100% |
| Tes otomatis | 13 |
| Tes manual | 9 |
| Bug ditemukan | 3 |
| Bug diperbaiki | 3 |
| Bug terbuka | 0 |
| Kebutuhan tercakup | 16 dari 16 |
| Error console pada alur utama | 0 |

## 10. Keterbatasan

- Sinkronisasi cloud hanya simulasi memakai `localStorage`. Tidak ada jaringan, server, atau basis data sungguhan.
- QR fisik dan kamera tidak diuji. Kode dimasukkan manual atau dipilih dari daftar.
- Pengujian browser terbatas di Chromium dan Chrome. Safari, Firefox, dan perangkat fisik belum dicoba.
- Performa diukur di satu mesin, jadi angka milidetik bukan patokan lintas perangkat.
- Uji beban, stres, dan keamanan menyeluruh di luar ruang lingkup.

## 11. Kesimpulan

Aplikasi demo memenuhi kebutuhan yang ditetapkan dan layak dipakai sebagai contoh portofolio QA. Tiga bug ditemukan, diperbaiki, dan dicek ulang. Dua di antaranya sekarang punya tes regresi otomatis. Dokumentasi, matriks, dan bukti audit bisa diperiksa ulang.

Untuk pengembangan berikutnya:

1. Tambahkan pengujian lintas browser dengan Firefox dan WebKit.
2. Pisahkan lapisan penyimpanan supaya mudah diganti dengan API sungguhan.
3. Tambahkan uji aksesibilitas otomatis seperti axe di pipeline.
4. Tambahkan pengujian waktu respons dengan ambang yang disesuaikan per lingkungan.

## 12. Bukti

- Kode aplikasi dan tes ada di repo.
- Laporan HTML Playwright setelah `npm test`.
- Tangkapan layar di [evidence/](evidence/).
- Test case CSV di [03-test-cases.csv](03-test-cases.csv).
- Workflow CI di `.github/workflows/qa.yml`.

## 13. Tanda tangan

| Peran | Nama | Tanggal |
| --- | --- | --- |
| QA Engineer | Muhammad Akbar Fahrezi | 28 November 2026 |
