# Bug Report

Tiga bug dari sesi eksplorasi 28 November 2026. Semua sudah diperbaiki dan dicek ulang. Tidak ada bug yang terbuka.

| ID | Tingkat | Prioritas | Status | Verifikasi |
| --- | --- | --- | --- | --- |
| BUG-001 | High | P1 | Diperbaiki, terverifikasi | TC-012 |
| BUG-002 | Medium | P2 | Diperbaiki, terverifikasi | TC-013 |
| BUG-003 | Low | P3 | Diperbaiki, terverifikasi | Lighthouse SEO 100 |

---

## BUG-001: Penyimpanan gagal, tapi pesannya sukses dan data hilang

| Atribut | Nilai |
| --- | --- |
| ID | BUG-001 |
| Judul | Kegagalan `localStorage.setItem` tetap menampilkan status sukses |
| Tingkat | High |
| Prioritas | P1 |
| Status | Diperbaiki, terverifikasi |
| Ditemukan | 28 November 2026 |
| Komponen | `src/main.ts`, fungsi `writeList` dan `handleCheckIn` |
| Lingkungan | Chrome, Windows, aplikasi lokal port 4173 |

### Ringkasan

Saat penyimpanan lokal gagal menulis, aplikasi tetap bilang kehadiran tercatat dan menunggu sinkronisasi. Baris memang muncul di layar, tapi hilang setelah reload. Pengguna tidak tahu datanya tidak aman.

### Langkah reproduksi

1. Buka aplikasi.
2. Ubah `Storage.prototype.setItem` agar melempar `QuotaExceededError` untuk kunci yang diawali `qa-checkin-lab.`.
3. Isi `QR-2026-0001` dan klik Catat kehadiran.
4. Lihat pesan status.
5. Muat ulang halaman.

### Seharusnya

Ada pesan error yang jelas: data gagal disimpan dan bisa hilang setelah reload.

### Yang terjadi

Pesan sukses muncul: "Adi Anggraini tercatat. Menunggu sinkronisasi ke cloud." Satu baris tampil. Setelah reload, 0 baris.

### Bukti

Log sebelum perbaikan:

```json
{
  "status": "Adi Anggraini tercatat. Menunggu sinkronisasi ke cloud.",
  "rows": 1,
  "rowsAfterReload": 0
}
```

Tangkapan layar setelah perbaikan, pesan errornya sudah benar: [07-storage-error-setelah-perbaikan.png](evidence/07-storage-error-setelah-perbaikan.png).

### Penyebab

`writeList` menangkap exception lalu memanggil `setStatus`, tetapi pemanggilnya tidak tahu penulisan gagal. `handleCheckIn` selalu menimpa status dengan pesan sukses setelah `writeList` dipanggil. Exception juga tidak pernah sampai ke pengguna.

### Perbaikan

- `writeList` sekarang mengembalikan `boolean` sebagai tanda berhasil atau gagal.
- `handleCheckIn` memeriksa hasilnya. Kalau gagal, status error ditampilkan dan klaim menunggu sinkronisasi tidak dipakai.
- Jalur sinkronisasi juga memeriksa hasil tulis ke penyimpanan lokal dan cloud, lalu menampilkan error kalau gagal.

### Verifikasi

- TC-012 lulus: status error muncul, tidak ada klaim sukses, dan 0 baris setelah reload.
- Ke-13 tes otomatis tetap lulus.
- Tangkapan layar bukti perbaikan ada di `docs/evidence/`.

---

## BUG-002: Toggle offline masih bisa diubah saat sinkronisasi jalan

| Atribut | Nilai |
| --- | --- |
| ID | BUG-002 |
| Judul | Mode offline dapat diaktifkan di tengah proses sinkronisasi |
| Tingkat | Medium |
| Prioritas | P2 |
| Status | Diperbaiki, terverifikasi |
| Ditemukan | 28 November 2026 |
| Komponen | `src/main.ts`, fungsi `syncPending` dan kontrol offline |
| Lingkungan | Chrome, Windows, aplikasi lokal port 4173 |

### Ringkasan

Saat sinkronisasi jalan, tombol Sinkronkan dinonaktifkan, tetapi toggle Simulasi offline masih aktif. Pengguna bisa mengaktifkan offline di tengah proses. Status akhirnya jadi bertentangan: pesan sukses bilang catatan tersinkron, sementara teks sinkronisasi bilang mode offline dan check-in hanya disimpan di perangkat.

### Langkah reproduksi

1. Buka aplikasi dan check-in satu peserta.
2. Klik Sinkronkan.
3. Segera aktifkan toggle Simulasi offline sebelum proses selesai.
4. Tunggu selesai lalu lihat statusnya.

### Seharusnya

Kontrol yang mengubah kondisi koneksi tidak bisa diubah selama sinkronisasi berlangsung.

### Yang terjadi

Sinkronisasi tetap selesai dan menampilkan "1 catatan tersinkron ke cloud.", sementara teks sinkronisasi menampilkan "Offline: check-in tetap dicatat di perangkat." Toggle tetap aktif.

### Bukti

Log sesi eksplorasi sebelum perbaikan:

```json
{
  "offline": true,
  "queue": "0",
  "status": "1 catatan tersinkron ke cloud.",
  "syncState": "Offline: check-in tetap dicatat di perangkat.",
  "syncedRows": 1
}
```

### Penyebab

`syncPending` hanya menonaktifkan `syncButton`. `offlineToggle` tidak dikunci, jadi perubahan mode tetap diterima saat operasi asinkron jalan.

### Perbaikan

- `offlineToggle.disabled = true` sebelum proses tunggu dimulai.
- Toggle diaktifkan kembali setelah proses selesai, termasuk di jalur kegagalan penyimpanan.

### Verifikasi

- TC-013 lulus: toggle nonaktif selama sinkronisasi dan aktif lagi setelah antrean 0.
- TC-006 dan TC-011 tetap lulus.

---

## BUG-003: robots.txt tidak ada, skor SEO 80

| Atribut | Nilai |
| --- | --- |
| ID | BUG-003 |
| Judul | `robots.txt` tidak ditemukan pada build |
| Tingkat | Low |
| Prioritas | P3 |
| Status | Diperbaiki, terverifikasi |
| Ditemukan | 28 November 2026 |
| Komponen | `public/robots.txt` |
| Lingkungan | Chrome Lighthouse, aplikasi lokal port 4173 |

### Ringkasan

Audit Lighthouse memberi skor SEO 80 dengan kegagalan "robots.txt is not valid". Aplikasi belum menyediakan `robots.txt`, jadi perayap tidak mendapat arahan dasar.

### Langkah reproduksi

1. Jalankan aplikasi.
2. Buka Lighthouse di Chrome DevTools atau alat audit setara.
3. Jalankan kategori SEO.
4. Lihat bagian kegagalan.

### Seharusnya

`robots.txt` tersedia dan valid, skor SEO 100.

### Yang terjadi

Permintaan `/robots.txt` tidak menghasilkan file yang valid. Skor SEO 80 dengan satu kegagalan `robots-txt`.

### Bukti

Laporan Lighthouse sebelum perbaikan: [lighthouse-seo-80-sebelum-perbaikan.json](evidence/lighthouse-seo-80-sebelum-perbaikan.json).

Ringkasan skor sebelum perbaikan:

| Kategori | Skor |
| --- | --- |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 80 |

### Penyebab

Folder `public/` belum punya `robots.txt`, jadi Vite tidak menyalin file itu ke hasil build.

### Perbaikan

Menambahkan `public/robots.txt`:

```text
User-agent: *
Allow: /
```

### Verifikasi

- `GET /robots.txt` mengembalikan isi di atas dengan status 200.
- Audit Lighthouse setelah perbaikan: Accessibility 100, Best Practices 100, SEO 100, tanpa kegagalan.

---

## Ringkasan perbaikan

| Bug | Ditemukan lewat | Diperbaiki | Diverifikasi | Tes regresi |
| --- | --- | --- | --- | --- |
| BUG-001 | Eksplorasi kegagalan penyimpanan | `writeList` mengembalikan status, pesan error ditampilkan | Log dan tangkapan layar | TC-012 |
| BUG-002 | Eksplorasi sinkronisasi dan toggle offline | Toggle dikunci selama sinkronisasi | Log dan tes otomatis | TC-013 |
| BUG-003 | Audit Lighthouse | `public/robots.txt` ditambahkan | Lighthouse SEO 100 | TC-M09 |
