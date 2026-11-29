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

Dokumen ini menjelaskan cara pengujian aplikasi demo check-in PIR 2026. Fokusnya:

1. Cek alur check-in utama sesuai kebutuhan.
2. Uji validasi input dan cegah data ganda.
3. Uji penyimpanan lokal, mode offline, dan sinkronisasi.
4. Cari bug, perbaiki, lalu pasang tes regresi supaya tidak muncul lagi.
5. Cek tampilan responsif, aksesibilitas, dan console.

## 3. Ruang lingkup

### 3.1 Yang diuji

- Check-in dengan kode QR valid, tidak valid, kosong, dan duplikat.
- Pencocokan kode tanpa membedakan huruf besar dan kecil.
- Penyimpanan ke `localStorage` dan ketahanan setelah halaman dimuat ulang.
- Simulasi offline, antrean sinkronisasi, dan sinkronisasi manual.
- Reset data latihan dengan dialog konfirmasi.
- Umpan balik status, penghitung kehadiran, dan metrik waktu respons.
- Tampilan responsif pada lebar 320 sampai 1024 piksel.
- Audit aksesibilitas, praktik terbaik, dan SEO dengan Lighthouse.
- Penanganan kegagalan penyimpanan dan input berbahaya.

### 3.2 Yang tidak diuji

- Backend, API, basis data, dan sinkronisasi cloud sungguhan. Sinkronisasi cuma simulasi di memori dan `localStorage`.
- Pemindaian kamera dan pembacaan QR fisik. Kode dimasukkan manual atau dipilih dari daftar.
- Autentikasi, otorisasi, dan manajemen pengguna.
- Uji beban, stres, dan keamanan menyeluruh.
- Browser selain Chromium dan Chrome.
- Perangkat fisik.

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

### 6.1 Tes otomatis

Tes end-to-end Playwright jalan di Chromium dengan viewport desktop. Empat berkas spec mencakup alur utama, validasi, offline dan sinkronisasi, serta regresi. Tes memakai `data-testid` supaya tidak mudah rusak saat gaya diubah.

Perintah:

```bash
npm test
```

### 6.2 Eksplorasi manual

Eksplorasi dipakai untuk mencari kondisi tepi yang belum kena tes otomatis, antara lain:

- `localStorage.setItem` gagal karena kuota penuh.
- Toggle offline diubah tepat saat sinkronisasi jalan.
- Input sangat panjang dan karakter HTML.
- Tampilan pada beberapa lebar layar.
- Dialog reset: batal dan konfirmasi.
- Tema terang dan gelap, termasuk setelah reload.

Semua temuan dicatat sebagai bug report, diperbaiki, lalu diberi tes regresi.

### 6.3 Pengujian non-fungsional

- **Responsif:** bandingkan `scrollWidth` dengan `innerWidth` pada 320, 360, 375, 414, 768, dan 1024 piksel.
- **Aksesibilitas dan SEO:** audit Lighthouse pada build yang disajikan server lokal.
- **Kebersihan runtime:** pasang pendengar `console` dan `pageerror` selama alur utama.

### 6.4 Tingkat prioritas

| Prioritas | Arti |
| --- | --- |
| P1 | Alur utama. Kalau gagal, check-in tidak jalan |
| P2 | Validasi dan integritas data |
| P3 | Kenyamanan, tampilan, dan optimasi |

## 7. Sebelum mulai

- Aplikasi bisa dijalankan dengan `npm run dev`.
- Build TypeScript lulus tanpa error.
- Data peserta 108 baris tersedia di aplikasi.
- Playwright dan browser siap.

## 8. Selesai jika

- Semua tes otomatis lulus.
- Tidak ada bug High atau Medium yang belum diperbaiki.
- Tiap bug yang diperbaiki punya tes regresi atau bukti verifikasi.
- Tidak ada error console pada alur utama.
- Lighthouse aksesibilitas dan praktik terbaik bernilai 100.
- Dokumentasi dan traceability matrix lengkap.

## 9. Peran dan tanggung jawab

| Peran | Tanggung jawab |
| --- | --- |
| QA Engineer | Susun rencana, tulis test case, jalankan tes, laporkan bug, cek perbaikan |
| Developer | Perbaiki bug dan siapkan build |
| Pemilik produk | Tentukan prioritas dan terima hasil |

Di proyek portofolio ini, ketiganya dijalankan satu orang supaya alurnya lengkap.

## 10. Jadwal pelaksanaan

| Fase | Aktivitas | Tanggal |
| --- | --- | --- |
| Perencanaan | Menyusun test plan, skenario, dan test case | 28 November 2026 |
| Eksekusi awal | 11 tes otomatis dan sesi eksplorasi | 28 November 2026 |
| Pelaporan | Mencatat 3 bug dengan bukti | 28 November 2026 |
| Perbaikan | Memperbaiki bug di aplikasi | 28 November 2026 |
| Regresi | Menambah TC-012 dan TC-013, menjalankan 13 tes | 28 November 2026 |
| Penutupan | Laporan hasil dan publikasi repo | 28 November 2026 |

## 11. Risiko dan mitigasi

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| `localStorage` tidak tersedia atau penuh | Data hilang tanpa peringatan | Tangani kegagalan tulis dan tampilkan status error, dicek TC-012 |
| Sinkronisasi palsu memberi rasa aman berlebih | Pengguna mengira data aman | Perjelas di UI dan docs bahwa cloud cuma simulasi |
| Tes rapuh terhadap perubahan UI | Hasil tidak stabil | Pakai `data-testid` dan assertion berbasis peran atau teks |
| Perbedaan browser | Perilaku beda di luar Chrome | Batasi klaim ke Chromium dan Chrome, jalankan CI di Chromium |
| Data peserta disamarkan | Bisa disalahartikan sebagai data asli | Pakai nama fiktif, organisasi umum, dan disclaimer di UI serta docs |
| Waktu respons bergantung perangkat | Target 2 detik tidak konsisten | Ukur di perangkat, tampilkan metrik, jangan jadikan syarat mutlak lintas mesin |

## 12. Yang diserahkan

- Aplikasi demo dan data peserta yang disamarkan.
- 13 tes otomatis Playwright.
- Test plan, skenario, test case CSV dan Markdown.
- 3 bug report dengan bukti tangkapan layar atau log.
- Checklist regresi dan traceability matrix.
- Laporan hasil pengujian.
- Workflow CI dan laporan HTML Playwright.
