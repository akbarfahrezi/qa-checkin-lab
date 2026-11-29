# qa-checkin-lab

[![QA](https://github.com/akbarfahrezi/qa-checkin-lab/actions/workflows/qa.yml/badge.svg)](https://github.com/akbarfahrezi/qa-checkin-lab/actions/workflows/qa.yml)

Lab QA untuk alur check-in PIR 2026. Isinya aplikasi demo dengan 108 peserta yang disamarkan, dokumentasi pengujian, dan 13 tes otomatis Playwright.

Di repo ini alur QA dijalankan dari awal: susun rencana, tulis test case, cari bug, perbaiki, lalu cek ulang lewat regresi.

## Isi repo

- Aplikasi demo check-in berbasis Vite dan TypeScript, tanpa backend.
- 108 peserta dengan nama, instansi, dan pekerjaan yang sudah disamarkan.
- 13 tes Playwright, semuanya lulus.
- Dokumen QA: test plan, skenario, test case, bug report, checklist regresi, traceability matrix, dan laporan hasil.
- 3 bug, lengkap dengan bukti dan verifikasi perbaikannya.

## Screenshot

| Desktop, ada kehadiran | Mobile 375 px |
| --- | --- |
| ![Papan kehadiran desktop](docs/evidence/02-desktop-populated.png) | ![Tampilan mobile](docs/evidence/05-mobile-375-populated.png) |

Bukti lain ada di [`docs/evidence/`](docs/evidence/).

## Menjalankan

Butuh Node.js 20 ke atas dan npm.

```bash
npm install
npm run dev
```

Aplikasi terbuka di `http://127.0.0.1:4173`.

Perintah lain:

```bash
npm run build        # cek tipe TypeScript lalu build produksi
npm test             # jalankan 13 tes Playwright
npm run test:headed  # jalankan tes dengan browser terlihat
npm run report       # buka laporan HTML Playwright
```

Tes lokal memakai Google Chrome yang terpasang (`channel: "chrome"`). Kalau Chrome tidak ada, pasang Chromium bawaan Playwright lalu jalankan dengan mode CI:

```bash
npx playwright install chromium
# PowerShell
$env:CI=1; npx playwright test
```

## Struktur folder

```text
qa-checkin-lab/
├─ .github/workflows/qa.yml     # CI: build, tes, unggah laporan
├─ data/participants.csv        # data peserta dalam format CSV
├─ docs/                        # dokumentasi QA dan bukti
│  ├─ evidence/                 # tangkapan layar
│  ├─ 01-test-plan.md
│  ├─ 02-test-scenarios.md
│  ├─ 03-test-cases.csv
│  ├─ 03-test-cases.md
│  ├─ 04-bug-reports.md
│  ├─ 05-regression-checklist.md
│  ├─ 06-traceability-matrix.md
│  ├─ 07-test-summary-report.md
│  └─ 08-data-peserta.md
├─ public/robots.txt
├─ src/
│  ├─ data/participants.json    # sumber data peserta
│  ├─ main.ts                   # logika check-in, offline, sinkronisasi
│  └─ styles.css                # desain dan layout responsif
├─ tests/
│  ├─ 01-checkin-valid.spec.ts
│  ├─ 02-validation.spec.ts
│  ├─ 03-offline-sync.spec.ts
│  ├─ 04-regression.spec.ts
│  └─ helpers.ts
├─ index.html
└─ playwright.config.ts
```

## Dokumentasi QA

| Dokumen | Isi |
| --- | --- |
| [01-test-plan](docs/01-test-plan.md) | Tujuan, ruang lingkup, strategi, syarat mulai dan selesai, risiko |
| [02-test-scenarios](docs/02-test-scenarios.md) | 10 skenario pengujian dan kaitannya dengan test case |
| [03-test-cases](docs/03-test-cases.md) | 22 test case dalam tabel |
| [03-test-cases.csv](docs/03-test-cases.csv) | Versi CSV untuk diimpor ke alat manajemen tes |
| [04-bug-reports](docs/04-bug-reports.md) | 3 bug dengan langkah reproduksi, bukti, dan verifikasi |
| [05-regression-checklist](docs/05-regression-checklist.md) | Checklist regresi dan smoke test |
| [06-traceability-matrix](docs/06-traceability-matrix.md) | Hubungan kebutuhan, test case, dan bug |
| [07-test-summary-report](docs/07-test-summary-report.md) | Hasil eksekusi, metrik, dan kesimpulan |
| [08-data-peserta](docs/08-data-peserta.md) | Asal data, cara penyamaran, dan reset |

## Cakupan otomasi

| File | Fokus | Jumlah |
| --- | --- | --- |
| `tests/01-checkin-valid.spec.ts` | Check-in valid dan pencocokan kode | 2 |
| `tests/02-validation.spec.ts` | Input kosong, kode salah, duplikat | 3 |
| `tests/03-offline-sync.spec.ts` | Antrean offline dan sinkronisasi | 2 |
| `tests/04-regression.spec.ts` | Persistensi, error console, regresi bug | 6 |
| **Total** | | **13** |

Hasil terakhir: **13 dari 13 lulus** dalam 8,7 detik.

## Bug yang ditemukan

| ID | Tingkat | Ringkasan | Status |
| --- | --- | --- | --- |
| BUG-001 | High | Penyimpanan gagal, tapi pesannya sukses. Data hilang setelah reload | Diperbaiki, dicek TC-012 |
| BUG-002 | Medium | Toggle offline masih bisa diubah saat sinkronisasi jalan | Diperbaiki, dicek TC-013 |
| BUG-003 | Low | `robots.txt` tidak ada, skor SEO Lighthouse 80 | Diperbaiki, SEO jadi 100 |

Rincian ada di [04-bug-reports.md](docs/04-bug-reports.md).

## Data peserta

Datanya berasal dari pendaftaran PIR 2026. NIK, email, nomor HP, dan alamat tidak ikut. Nama diganti fiktif, instansi diringkas jadi jenis dan kota, pekerjaan diseragamkan. Data aplikasi ada di `src/data/participants.json`, salinan CSV ada di `data/participants.csv`. Penjelasannya ada di [08-data-peserta.md](docs/08-data-peserta.md).

## CI

Workflow [`.github/workflows/qa.yml`](.github/workflows/qa.yml) jalan tiap push ke `main` dan tiap pull request. Urutannya: pasang dependency, pasang Chromium, build, jalankan tes, lalu unggah laporan Playwright sebagai artifact.

## Lisensi

MIT. Lihat [LICENSE](LICENSE).
