# Test Plan: qa-checkin-lab

## 1. Informasi dokumen

| Atribut | Nilai |
| --- | --- |
| Nama proyek | qa-checkin-lab |
| Jenis dokumen | Test plan |
| Versi | 1.0 |
| Tanggal | 28 November 2026 |
| Penulis | Muhammad Akbar Fahrezi |
| Peran | QA Engineer |
| Status | Final |

## 2. Tujuan

Dokumen ini menjelaskan pendekatan pengujian untuk aplikasi demo check-in peserta PIR 2026. Tujuan pengujian:

1. Memastikan alur check-in utama berjalan sesuai kebutuhan.
2. Memverifikasi validasi input dan pencegahan data ganda.
3. Menguji ketahanan data lokal, mode offline, dan sinkronisasi.
4. Menemukan cacat nyata, memperbaikinya, lalu memverifikasi perbaikan lewat tes regresi.
5. Menjaga kualitas non-fungsional dasar: responsif, aksesibilitas, dan tidak ada error console.

## 3. Ruang lingkup

### 3.1 Termasuk

- Check-in dengan kode QR valid, tidak valid, kosong, dan duplikat.
- Pencocokan kode tanpa membedakan huruf besar dan kecil.
- Penyimpanan ke `localStorage` dan ketahanan setelah halaman dimuat ulang.
- Simulasi offline, antrean sinkronisasi, dan sinkronisasi manual.
- Reset data latihan dengan dialog konfirmasi.
- Umpan balik status, penghitung kehadiran, dan metrik waktu respons.
- Tampilan responsif pada lebar 320 sampai 1024 piksel.
- Audit aksesibilitas, praktik terbaik, dan SEO dengan Lighthouse.
- Penanganan kegagalan penyimpanan dan input berbahaya.

### 3.2 Tidak termasuk

- Backend, API, basis data, dan sinkronisasi cloud nyata. Sinkronisasi disimulasikan di memori dan `localStorage`.
- Pemindaian kamera dan pembacaan QR fisik. Kode dimasukkan manual atau dipilih dari daftar.
- Autentikasi, otorisasi, dan manajemen pengguna.
- Pengujian beban, stres, dan keamanan menyeluruh.
- Pengujian lintas browser selain Chromium dan Chrome.
- Pengujian perangkat fisik nyata.

## 4. Referensi

- `README.md`
- `docs/02-test-scenarios.md`
- `docs/03-test-cases.csv`
- `docs/04-bug-reports.md`
- `docs/06-traceability-matrix.md`

## 5. Lingkungan pengujian

| Komponen | Nilai |
| --- | --- |
| Sistem operasi | Windows (win32) |
| Node.js | 24.22.1 |
| npm | 11.19.1 |
| TypeScript | 7.0.2 |
| Vite | 8.4.0 |
| Playwright | 1.65.1 |
| Browser lokal | Google Chrome terpasang, `channel: "chrome"` |
| Browser CI | Chromium bawaan Playwright |
| URL lokal | `http://127.0.0.1:4173` |
| Penyimpanan | `localStorage` peramban |

## 6. Strategi pengujian

### 6.1 Pengujian otomatis

Tes end-to-end Playwright dijalankan pada Chromium dengan viewport desktop. Empat berkas spec mencakup alur utama, validasi, offline dan sinkronisasi, serta regresi. Tes memakai `data-testid` agar stabil terhadap perubahan gaya.

Perintah:

```bash
npm test
```

### 6.2 Pengujian eksplorasi manual

Sesi eksplorasi dilakukan untuk mencari kondisi tepi yang tidak tercakup tes otomatis, antara lain:

- Kegagalan `localStorage.setItem` karena kuota penuh.
- Perubahan toggle offline tepat saat sinkronisasi berjalan.
- Input sangat panjang dan karakter HTML.
- Layout pada beberapa lebar layar.
- Dialog reset: batal dan konfirmasi.
- Tema terang dan gelap beserta persistensinya.

Temuan dari sesi ini dicatat sebagai bug report, diperbaiki, lalu dijadikan tes regresi permanen.

### 6.3 Pengujian non-fungsional

- **Responsif:** pengukuran `scrollWidth` dibanding `innerWidth` pada 320, 360, 375, 414, 768, dan 1024 piksel.
- **Aksesibilitas dan SEO:** audit Lighthouse pada build yang disajikan server lokal.
- **Kebersihan runtime:** pendengar `console` dan `pageerror` selama alur utama.

### 6.4 Tingkat prioritas

| Prioritas | Arti |
| --- | --- |
| P1 | Alur utama, kegagalan menghalangi check-in |
| P2 | Validasi penting dan integritas data |
| P3 | Kenyamanan, tampilan, dan optimasi |

## 7. Kriteria masuk

- Aplikasi dapat dijalankan dengan `npm run dev`.
- Build TypeScript lulus tanpa error.
- Data peserta 108 baris tersedia di aplikasi.
- Lingkungan Playwright dan browser siap.

## 8. Kriteria keluar

- Seluruh tes otomatis lulus.
- Tidak ada bug terbuka dengan tingkat High atau Medium.
- Setiap bug yang diperbaiki memiliki tes regresi atau bukti verifikasi.
- Tidak ada error console pada alur utama.
- Lighthouse aksesibilitas dan praktik terbaik bernilai 100.
- Dokumentasi dan traceability matrix lengkap.

## 9. Peran dan tanggung jawab

| Peran | Tanggung jawab |
| --- | --- |
| QA Engineer | Menyusun rencana, menulis test case, mengeksekusi, melaporkan bug, memverifikasi perbaikan |
| Developer | Memperbaiki bug dan menyiapkan build |
| Pemilik produk | Menentukan prioritas dan menerima hasil |

Pada proyek portofolio ini, ketiga peran dijalankan oleh penulis agar alur kerja tetap utuh.

## 10. Jadwal pelaksanaan

| Fase | Aktivitas | Tanggal |
| --- | --- | --- |
| Perencanaan | Menyusun test plan, skenario, dan test case | 28 November 2026 |
| Eksekusi awal | 11 tes otomatis dan sesi eksplorasi | 28 November 2026 |
| Pelaporan | Mencatat 3 bug dengan bukti | 28 November 2026 |
| Perbaikan | Memperbaiki bug di aplikasi | 28 November 2026 |
| Regresi | Menambah TC-012 dan TC-013, menjalankan 13 tes | 28 November 2026 |
| Penutupan | Test summary report dan publikasi repo | 28 November 2026 |

## 11. Risiko dan mitigasi

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| `localStorage` tidak tersedia atau penuh | Data hilang tanpa peringatan | Tangani kegagalan tulis dan tampilkan status error, diuji TC-012 |
| Sinkronisasi palsu memberi rasa aman berlebih | Pengguna mengira data aman | Perjelas bahwa cloud hanya simulasi di dokumentasi dan UI |
| Tes rapuh terhadap perubahan UI | Hasil tidak stabil | Gunakan `data-testid` dan assertion berbasis peran atau teks |
| Perbedaan browser | Perilaku berbeda di luar Chrome | Batasi klaim ke Chromium dan Chrome, jalankan CI di Chromium |
| Data peserta disamarkan | Salah tafsir | Pakai nama fiktif, organisasi umum, dan disclaimer di UI serta dokumentasi |
| Waktu respons bergantung perangkat | Target 2 detik tidak konsisten | Ukur di perangkat, tampilkan metrik, jangan jadikan syarat mutlak lintas mesin |

## 12. Deliverable

- Aplikasi demo dan data peserta yang disamarkan.
- 13 tes otomatis Playwright.
- Test plan, skenario, test case CSV dan Markdown.
- 3 bug report dengan bukti tangkapan layar atau log.
- Checklist regresi dan traceability matrix.
- Test summary report.
- Workflow CI dan laporan HTML Playwright.
