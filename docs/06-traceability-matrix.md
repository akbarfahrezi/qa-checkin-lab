# Traceability Matrix

Matriks ini menghubungkan kebutuhan, skenario, test case, dan bug. Tujuannya memastikan tidak ada kebutuhan yang lolos tanpa pengujian.

## 1. Kebutuhan ke test case

| ID | Kebutuhan | Skenario | Test case | Bug terkait | Status |
| --- | --- | --- | --- | --- | --- |
| R-01 | Pengguna dapat check-in dengan kode peserta yang valid | TS-01 | TC-001, TC-002, TC-M04 | - | Tertutup |
| R-02 | Sistem menolak kode kosong atau tidak dikenal | TS-02 | TC-003, TC-004 | - | Tertutup |
| R-03 | Sistem menolak input sangat panjang dan tidak mengeksekusi HTML | TS-02 | TC-M05 | - | Tertutup |
| R-04 | Satu peserta hanya dapat tercatat sekali | TS-03 | TC-005, TC-010 | - | Tertutup |
| R-05 | Jumlah peserta terdaftar tetap 108 | TS-03 | TC-M01, TC-010 | - | Tertutup |
| R-06 | Data kehadiran bertahan setelah halaman dimuat ulang | TS-04 | TC-008, TC-009 | BUG-001 | Tertutup |
| R-07 | Kegagalan penyimpanan lokal terlihat oleh pengguna | TS-04 | TC-012 | BUG-001 | Tertutup |
| R-08 | Check-in tetap dicatat saat offline dan masuk antrean | TS-05 | TC-006 | - | Tertutup |
| R-09 | Sinkronisasi manual mengirim antrean dan memperbarui status | TS-06 | TC-006, TC-007 | - | Tertutup |
| R-10 | Mode tidak dapat diubah di tengah sinkronisasi | TS-06 | TC-013 | BUG-002 | Tertutup |
| R-11 | Reset hanya menghapus data setelah konfirmasi | TS-07 | TC-M02, TC-M03 | - | Tertutup |
| R-12 | Layout responsif tanpa overflow horizontal | TS-08 | TC-M07 | - | Tertutup |
| R-13 | Halaman memenuhi audit aksesibilitas dasar | TS-09 | TC-M08 | - | Tertutup |
| R-14 | Tema gelap dan terang berfungsi serta bertahan | TS-09 | TC-M06 | - | Tertutup |
| R-15 | Tidak ada error runtime pada alur utama | TS-10 | TC-011 | - | Tertutup |
| R-16 | Metadata SEO dasar valid, termasuk robots.txt | TS-10 | TC-M09 | BUG-003 | Tertutup |

## 2. Test case ke kebutuhan

| Test case | Tipe | Kebutuhan | Hasil |
| --- | --- | --- | --- |
| TC-001 | Otomatis | R-01 | Lulus |
| TC-002 | Otomatis | R-01 | Lulus |
| TC-003 | Otomatis | R-02 | Lulus |
| TC-004 | Otomatis | R-02 | Lulus |
| TC-005 | Otomatis | R-04 | Lulus |
| TC-006 | Otomatis | R-08, R-09 | Lulus |
| TC-007 | Otomatis | R-09 | Lulus |
| TC-008 | Otomatis | R-06 | Lulus |
| TC-009 | Otomatis | R-06 | Lulus |
| TC-010 | Otomatis | R-04, R-05 | Lulus |
| TC-011 | Otomatis | R-15 | Lulus |
| TC-012 | Otomatis | R-07 | Lulus |
| TC-013 | Otomatis | R-10 | Lulus |
| TC-M01 | Manual | R-05 | Lulus |
| TC-M02 | Manual | R-11 | Lulus |
| TC-M03 | Manual | R-11 | Lulus |
| TC-M04 | Manual | R-01 | Lulus |
| TC-M05 | Manual | R-03 | Lulus |
| TC-M06 | Manual | R-14 | Lulus |
| TC-M07 | Manual | R-12 | Lulus |
| TC-M08 | Manual | R-13 | Lulus |
| TC-M09 | Manual | R-16 | Lulus |

## 3. Bug ke test case

| Bug | Kebutuhan terdampak | Tes regresi | Status verifikasi |
| --- | --- | --- | --- |
| BUG-001 | R-06, R-07 | TC-012 | Lulus |
| BUG-002 | R-10 | TC-013 | Lulus |
| BUG-003 | R-16 | TC-M09 | Lulus |

## 4. Ringkasan cakupan

| Metrik | Nilai |
| --- | --- |
| Total kebutuhan | 16 |
| Kebutuhan tertutup | 16 |
| Kebutuhan tanpa test case | 0 |
| Total test case | 22 |
| Test case otomatis | 13 |
| Test case manual | 9 |
| Test case lulus | 22 |
| Bug ditemukan | 3 |
| Bug terbuka | 0 |
| Cakupan kebutuhan | 100% |

## 5. Catatan

- Setiap bug yang ditemukan sudah dipetakan ke minimal satu kebutuhan dan satu tes regresi atau bukti audit.
- Kebutuhan non-fungsional seperti performa beban dan keamanan menyeluruh sengaja tidak dimasukkan karena berada di luar ruang lingkup. Lihat [01-test-plan.md](01-test-plan.md) bagian 3.2.
