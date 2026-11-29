# qa-checkin-lab

[![QA](https://github.com/akbarfahrezi/qa-checkin-lab/actions/workflows/qa.yml/badge.svg)](https://github.com/akbarfahrezi/qa-checkin-lab/actions/workflows/qa.yml)

Lab QA untuk alur check-in peserta PIR 2026. Repo ini berisi aplikasi demo dengan 108 peserta yang disamarkan, dokumentasi pengujian lengkap, dan otomasi end-to-end memakai Playwright.

Tujuannya bukan sekadar mengumpulkan test case, tetapi menunjukkan alur kerja QA dari perencanaan, eksekusi, penemuan bug, perbaikan, sampai verifikasi ulang.

## Isi repo

- Aplikasi demo check-in berbasis Vite dan TypeScript, tanpa backend.
- 108 peserta dengan nama, organisasi, dan pekerjaan yang sudah disamarkan.
- 13 tes otomatis Playwright yang semuanya lulus.
- Dokumen QA: test plan, skenario, test case, bug report, checklist regresi, traceability matrix, dan test summary report.
- 3 bug beserta bukti dan verifikasi perbaikannya.

## Screenshot

| Desktop, ada kehadiran | Mobile 375 px |
| --- | --- |
| ![Papan kehadiran desktop](docs/evidence/02-desktop-populated.png) | ![Tampilan mobile](docs/evidence/05-mobile-375-populated.png) |

Bukti lain ada di [`docs/evidence/`](docs/evidence/).

## Menjalankan

Prasyarat: Node.js 20 atau lebih baru dan npm.

```bash
npm install
npm run dev
```

Aplikasi berjalan di `http://127.0.0.1:4173`.

Perintah lain:

```bash
npm run build        # typecheck TypeScript lalu build produksi
npm test             # jalankan 13 tes Playwright
npm run test:headed  # jalankan tes dengan browser terlihat
npm run report       # buka laporan HTML Playwright
```

Secara default tes lokal memakai Google Chrome yang terpasang (`channel: "chrome"`). Jika Chrome tidak tersedia, pasang Chromium bawaan Playwright lalu jalankan tes dalam mode CI:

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
| [01-test-plan](docs/01-test-plan.md) | Tujuan, ruang lingkup, strategi, kriteria masuk dan keluar, risiko |
| [02-test-scenarios](docs/02-test-scenarios.md) | 10 skenario pengujian dan hubungannya dengan test case |
| [03-test-cases](docs/03-test-cases.md) | 22 test case dalam bentuk tabel yang mudah dibaca |
| [03-test-cases.csv](docs/03-test-cases.csv) | Versi CSV untuk diimpor ke alat manajemen tes |
| [04-bug-reports](docs/04-bug-reports.md) | 3 bug dengan langkah reproduksi, bukti, dan verifikasi |
| [05-regression-checklist](docs/05-regression-checklist.md) | Checklist regresi dan smoke test |
| [06-traceability-matrix](docs/06-traceability-matrix.md) | Keterlacakan kebutuhan ke test case dan bug |
| [07-test-summary-report](docs/07-test-summary-report.md) | Ringkasan eksekusi, metrik, dan kesimpulan |
| [08-data-peserta](docs/08-data-peserta.md) | Asal data, proses penyamaran, dan cara reset |

## Cakupan otomasi

| File | Fokus | Jumlah |
| --- | --- | --- |
| `tests/01-checkin-valid.spec.ts` | Check-in valid dan pencocokan kode | 2 |
| `tests/02-validation.spec.ts` | Input kosong, kode salah, duplikat | 3 |
| `tests/03-offline-sync.spec.ts` | Antrean offline dan sinkronisasi | 2 |
| `tests/04-regression.spec.ts` | Persistensi, error console, regresi bug | 6 |
| **Total** | | **13** |

Hasil terakhir: **13 dari 13 lulus** dalam 8,7 detik.

## Temuan bug

| ID | Tingkat | Ringkasan | Status |
| --- | --- | --- | --- |
| BUG-001 | High | Kegagalan penyimpanan lokal tertutup pesan sukses, data hilang setelah reload | Diperbaiki, diverifikasi TC-012 |
| BUG-002 | Medium | Toggle offline masih bisa diubah saat sinkronisasi berjalan | Diperbaiki, diverifikasi TC-013 |
| BUG-003 | Low | `robots.txt` tidak tersedia sehingga skor SEO Lighthouse 80 | Diperbaiki, diverifikasi Lighthouse SEO 100 |

Detail lengkap ada di [04-bug-reports.md](docs/04-bug-reports.md).

## Data peserta

Data berasal dari daftar pendaftaran PIR 2026. Nama, NIK, email, nomor HP, dan alamat tidak disertakan. Nama diganti nama fiktif, instansi diringkas menjadi jenis dan kota, dan pekerjaan dinormalisasi. Data aplikasi ada di `src/data/participants.json`, salinan CSV ada di `data/participants.csv`. Penjelasan lengkap ada di [08-data-peserta.md](docs/08-data-peserta.md).

## CI

Workflow [`.github/workflows/qa.yml`](.github/workflows/qa.yml) berjalan pada setiap push ke `main` dan setiap pull request. Langkahnya: instal dependency, pasang Chromium, build, jalankan tes, lalu unggah laporan Playwright sebagai artifact.

## Lisensi

MIT. Lihat [LICENSE](LICENSE).
