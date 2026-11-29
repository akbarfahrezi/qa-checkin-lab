# Test Summary Report

## 1. Informasi dokumen

| Atribut | Nilai |
| --- | --- |
| Proyek | qa-checkin-lab |
| Dokumen | Test summary report |
| Versi | 1.0 |
| Tanggal | 28 November 2026 |
| Penulis | Muhammad Akbar Fahrezi |
| Status | Final |

## 2. Ringkasan eksekutif

Pengujian mencakup alur check-in, validasi, duplikat, persistensi, offline dan sinkronisasi, reset, responsif, aksesibilitas, serta kualitas teknis. Sebanyak 22 test case dijalankan: 13 otomatis dan 9 manual. Setelah perbaikan tiga bug, seluruh test case lulus.

Temuan utama berasal dari sesi eksplorasi, bukan dari tes otomatis awal. Dua bug fungsional nyata ditemukan pada penanganan kegagalan penyimpanan dan penguncian kontrol saat sinkronisasi. Keduanya kini dilindungi tes regresi permanen.

## 3. Lingkup yang dieksekusi

- Check-in kode valid, tidak valid, kosong, duplikat, dan variasi huruf.
- Penyimpanan lokal, reload, dan kegagalan menulis.
- Mode offline, antrean, dan sinkronisasi manual.
- Reset data dengan Batal dan OK.
- Layout pada 320, 360, 375, 414, 768, dan 1024 piksel.
- Audit Lighthouse untuk aksesibilitas, praktik terbaik, dan SEO.
- Pemantauan console dan pageerror.

Tidak dieksekusi: backend nyata, pemindaian kamera, autentikasi, uji beban, dan uji keamanan menyeluruh. Alasannya dijelaskan di [01-test-plan.md](01-test-plan.md).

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

Catatan: eksekusi pertama sebelum perbaikan menjalankan 11 tes dan semuanya lulus. Tes tersebut tidak menangkap BUG-001 dan BUG-002 karena keduanya berada di jalur kegagalan dan race condition. Setelah perbaikan, TC-012 dan TC-013 ditambahkan sehingga total menjadi 13.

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

Sebelum perbaikan BUG-003, skor SEO adalah 80 karena `robots.txt` tidak tersedia. Laporan sebelum perbaikan disimpan di [evidence/lighthouse-seo-80-sebelum-perbaikan.json](evidence/lighthouse-seo-80-sebelum-perbaikan.json).

### Responsif

| Lebar | scrollWidth | innerWidth | Overflow |
| --- | --- | --- | --- |
| 320 | 320 | 320 | Tidak |
| 360 | 360 | 360 | Tidak |
| 375 | 375 | 375 | Tidak |
| 414 | 414 | 414 | Tidak |
| 768 | 768 | 768 | Tidak |
| 1024 | 1024 | 1024 | Tidak |

## 8. Cacat

| ID | Tingkat | Ringkasan | Status |
| --- | --- | --- | --- |
| BUG-001 | High | Kegagalan penyimpanan lokal tertutup pesan sukses, data hilang setelah reload | Fixed, Verified |
| BUG-002 | Medium | Toggle offline dapat diubah saat sinkronisasi berjalan | Fixed, Verified |
| BUG-003 | Low | robots.txt tidak tersedia, SEO 80 | Fixed, Verified |

Tidak ada cacat terbuka. Rincian ada di [04-bug-reports.md](04-bug-reports.md).

## 9. Metrik

| Metrik | Nilai |
| --- | --- |
| Test case dirancang | 22 |
| Test case dieksekusi | 22 |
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

- Sinkronisasi cloud hanya simulasi memakai `localStorage`. Tidak ada jaringan, server, atau basis data nyata.
- Pemindaian QR fisik dan kamera tidak diuji. Kode dimasukkan manual atau dipilih dari daftar.
- Pengujian browser terbatas pada Chromium dan Chrome. Safari, Firefox, dan perangkat fisik belum diuji.
- Performa diukur di satu mesin, sehingga angka milidetik bukan patokan lintas perangkat.
- Uji beban, stres, dan keamanan menyeluruh berada di luar ruang lingkup.

## 11. Kesimpulan

Aplikasi demo memenuhi kebutuhan fungsional yang ditetapkan dan siap dipakai sebagai bahan portofolio QA. Tiga bug nyata ditemukan, diperbaiki, dan diverifikasi. Dua di antaranya sekarang memiliki tes regresi otomatis. Dokumentasi, traceability, dan bukti audit tersedia dan dapat diperiksa ulang.

Rekomendasi untuk pengembangan berikutnya:

1. Tambahkan pengujian lintas browser dengan Firefox dan WebKit.
2. Pisahkan lapisan penyimpanan agar mudah diganti dengan API nyata.
3. Tambahkan uji aksesibilitas otomatis seperti axe pada pipeline.
4. Tambahkan pengujian waktu respons dengan ambang yang disesuaikan per lingkungan.

## 12. Artefak

- Kode aplikasi dan tes di repo.
- Laporan HTML Playwright setelah `npm test`.
- Tangkapan layar di [evidence/](evidence/).
- Test case CSV di [03-test-cases.csv](03-test-cases.csv).
- Workflow CI di `.github/workflows/qa.yml`.

## 13. Tanda tangan

| Peran | Nama | Tanggal |
| --- | --- | --- |
| QA Engineer | Muhammad Akbar Fahrezi | 28 November 2026 |
