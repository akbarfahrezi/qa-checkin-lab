# Skenario Pengujian

Dokumen ini menghubungkan kebutuhan aplikasi dengan skenario pengujian. Rincian langkah dan hasil ada di [03-test-cases.md](03-test-cases.md) dan [03-test-cases.csv](03-test-cases.csv).

## Ringkasan skenario

| ID | Skenario | Tujuan | Prioritas | Test case |
| --- | --- | --- | --- | --- |
| TS-01 | Check-in valid | Memastikan kode peserta yang sah mencatat kehadiran dengan benar | P1 | TC-001, TC-002, TC-M01, TC-M04 |
| TS-02 | Validasi input | Menolak input kosong, tidak dikenal, terlalu panjang, dan berbahaya | P1 | TC-003, TC-004, TC-M05 |
| TS-03 | Duplikat dan integritas daftar | Mencegah satu peserta tercatat dua kali, termasuk setelah reload | P2 | TC-005, TC-010 |
| TS-04 | Persistensi data | Memastikan data bertahan setelah reload dan kegagalan penyimpanan terdeteksi | P1 | TC-008, TC-009, TC-012 |
| TS-05 | Mode offline dan antrean | Memastikan check-in tetap dicatat saat offline dan masuk antrean | P1 | TC-006 |
| TS-06 | Sinkronisasi | Memastikan sinkronisasi manual berjalan dan tidak dapat diganggu di tengah proses | P1 | TC-006, TC-007, TC-013 |
| TS-07 | Reset data | Memastikan reset hanya menghapus data setelah konfirmasi | P2 | TC-M02, TC-M03 |
| TS-08 | Responsif | Memastikan layout tetap rapi dari ponsel sampai desktop | P2 | TC-M07 |
| TS-09 | Aksesibilitas dan tema | Memastikan audit aksesibilitas bersih dan tema berfungsi | P2 | TC-M06, TC-M08 |
| TS-10 | Kualitas teknis dan SEO | Memastikan tidak ada error runtime dan metadata dasar valid | P3 | TC-011, TC-M09 |

## Detail skenario

### TS-01 Check-in valid

**Tujuan:** kode peserta yang terdaftar menambah satu baris kehadiran, memperbarui penghitung, dan menampilkan umpan balik sukses.

**Pendekatan:** masukkan kode valid, lalu periksa status, baris tabel, penghitung hadir, penghitung antrean, dan metrik waktu respons. Variasi huruf besar dan kecil diuji terpisah.

**Hasil:** lulus. Waktu respons tercatat 0 sampai 1 ms pada mesin pengujian, jauh di bawah target 2 detik.

### TS-02 Validasi input

**Tujuan:** input yang tidak sah tidak boleh membuat baris kehadiran atau mengubah penghitung.

**Pendekatan:** submit tanpa kode, kode yang tidak ada di daftar, kode sangat panjang berisi tag HTML, dan pengiriman lewat tombol Enter.

**Hasil:** lulus. Kode panjang dipotong pada 40 karakter dengan elipsis, dan tag HTML ditampilkan sebagai teks biasa karena aplikasi memakai `textContent`.

### TS-03 Duplikat dan integritas daftar

**Tujuan:** satu peserta hanya boleh memiliki satu catatan kehadiran, dan jumlah peserta terdaftar tidak berubah karena aktivitas check-in.

**Pendekatan:** check-in kode yang sama dua kali, lalu ulangi setelah reload.

**Hasil:** lulus. Pemindaian kedua menghasilkan status warning dan tidak menambah baris. Jumlah peserta tetap 108.

### TS-04 Persistensi data

**Tujuan:** data kehadiran dan status sinkronisasi bertahan setelah halaman dimuat ulang. Kegagalan menulis ke penyimpanan harus terlihat oleh pengguna.

**Pendekatan:** check-in, reload, sinkronkan, reload. Skenario kegagalan dilakukan dengan memodifikasi `Storage.prototype.setItem` agar melempar `QuotaExceededError`.

**Hasil:** lulus setelah perbaikan BUG-001. Sebelum perbaikan, aplikasi menampilkan pesan sukses meskipun data gagal disimpan dan hilang setelah reload.

### TS-05 Mode offline dan antrean

**Tujuan:** saat mode offline aktif, check-in tetap dicatat di perangkat dan masuk antrean sinkronisasi.

**Pendekatan:** aktifkan toggle offline, lakukan dua check-in, periksa status antrean dan badge baris.

**Hasil:** lulus. Kedua baris berstatus Menunggu, antrean 2, dan tombol sinkron nonaktif selama offline.

### TS-06 Sinkronisasi

**Tujuan:** sinkronisasi manual mengirim seluruh antrean, menandai baris sebagai tersinkron, dan mengosongkan antrean. Proses tidak boleh diganggu perubahan mode di tengah jalan.

**Pendekatan:** check-in, klik Sinkronkan, amati status proses, lalu verifikasi hasil. Uji juga tombol saat antrean kosong.

**Hasil:** lulus setelah perbaikan BUG-002. Sebelum perbaikan, toggle offline masih bisa diubah saat sinkronisasi berjalan sehingga status bisa saling bertentangan.

### TS-07 Reset data

**Tujuan:** reset menghapus data kehadiran hanya setelah konfirmasi, dan pembatalan tidak mengubah apa pun.

**Pendekatan:** buka dialog reset, pilih Batal, lalu ulangi dan pilih OK.

**Hasil:** lulus. Batal mempertahankan 1 baris; OK memuat ulang halaman dengan 0 baris.

### TS-08 Responsif

**Tujuan:** tidak ada overflow horizontal dan tabel tetap terbaca pada layar sempit.

**Pendekatan:** ukur `document.documentElement.scrollWidth` dibanding `window.innerWidth` pada 320, 360, 375, 414, 768, dan 1024 piksel. Pada lebar 640 piksel ke bawah, tabel berubah menjadi kartu bertumpuk.

**Hasil:** lulus. Semua lebar menghasilkan scrollWidth sama dengan innerWidth.

### TS-09 Aksesibilitas dan tema

**Tujuan:** halaman dapat digunakan pembaca layar dan keyboard, serta tema terang dan gelap berfungsi.

**Pendekatan:** audit Lighthouse, uji tombol tema, dan verifikasi persistensi tema setelah reload.

**Hasil:** lulus. Accessibility 100, Best Practices 100, tema bertahan setelah reload.

### TS-10 Kualitas teknis dan SEO

**Tujuan:** tidak ada error runtime dan metadata dasar halaman valid.

**Pendekatan:** pantau console dan pageerror selama alur utama, lalu audit Lighthouse untuk SEO dan robots.txt.

**Hasil:** lulus setelah perbaikan BUG-003. Sebelum perbaikan, `robots.txt` tidak ada sehingga skor SEO 80. Setelah file ditambahkan, skor SEO 100.
