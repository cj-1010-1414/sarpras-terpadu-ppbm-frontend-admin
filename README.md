# Portal Administrasi Sarpras — PP. Baitul Mukhlasin Malang

Antarmuka multipage **Sarpras PP. Baitul Mukhlasin Malang** (*“Elek siji, elek kabeh”*) dibangun menggunakan **Vite**, **Tailwind CSS v4.1**, dan **DaisyUI v5.0** dengan 15 halaman HTML berdiri sendiri (*standalone*) tanpa injeksi template melalui JavaScript agar mudah diintegrasikan ke backend **Nette 3 / Latte**.

## Teknologi
- **Vite** (multipage build dengan 15 *entry point* di `vite.config.js`)
- **Tailwind CSS v4.1** (`@tailwindcss/vite`)
- **DaisyUI v5.0** dengan dua tema kustom: `ppbm-light` dan `ppbm-dark`
- **HTML & SVG murni** dengan JavaScript ringan (`src/mode.js` dan `src/js/main.js`) khusus untuk interaksi UI

## Menjalankan Proyek
```bash
npm install
npm run dev
```

Untuk build produksi:
```bash
npm run build
npm run preview
```

## Daftar 15 Halaman HTML
1. `index.html` — Dasbor
2. `notifications.html` — Notifikasi
3. `profile.html` — Profil Saya (foto maks. 200 KB, sapaan opsional: Mas/Cak/Pak/Abah/Mr., nama panggilan, nama lengkap, nomor HP nonaktif)
4. `admins/index.html` — Daftar Pengurus & Peran (dua tingkat: Super Power Admin & Admin, izin 7 modul, koordinator ruang)
5. `blog/index.html` — Laporan Kerja Bakti (daftar dengan *author locking*)
6. `blog/form.html` — Laporan Kerja Bakti (formulir)
7. `necessity/index.html` — Laporan Kebutuhan (daftar dengan urgensi: `Urgen`, `Perlu`, `Jangka menengah` dan status: `Menunggu`, `Selesai`)
8. `necessity/form.html` — Laporan Kebutuhan (formulir)
9. `rooms/index.html` — Ruang & Area (daftar)
10. `rooms/form.html` — Ruang & Area (formulir)
11. `equipment/index.html` — Peralatan & Perlengkapan (daftar dengan cakupan koordinator lokasi)
12. `equipment/form.html` — Peralatan & Perlengkapan (formulir dengan pratinjau kunci lokasi otomatis)
13. `work-programs/index.html` — Program Kerja (daftar + modal tambah/sunting berisi bidang aktivitas, sifat, skala, dan status kegiatan)
14. `divisions/index.html` — Divisi (daftar)
15. `divisions/form.html` — Divisi (formulir)

## Tema Warna (`src/style.css`)
| Token | `ppbm-light` | `ppbm-dark` |
| --- | --- | --- |
| `--color-base-100` | `oklch(99% 0.004 155)` | `oklch(21% 0.018 165)` |
| `--color-primary` | `oklch(43% 0.105 164)` | `oklch(69% 0.12 164)` |
| `--color-secondary` | `oklch(44% 0.065 215)` | `oklch(70% 0.075 215)` |
| `--color-accent` | `oklch(60% 0.115 72)` | `oklch(76% 0.115 76)` |

## Alamat Instansi
Jl. Wringin Songo No. 40, Dusun Cokro, Desa Sukoanyar, Kecamatan Pakis, Kabupaten Malang, Jawa Timur 65154.

## Catatan Integrasi Nette 3 / Latte
- Setiap halaman menggunakan markup sidebar, navbar, footer, dan modal `<dialog>` secara langsung sehingga bisa dipotong ke `@layout.latte` dan *partial template* tanpa membongkar kode JS.
- Baris tabel dan angka statistik diberi komentar `<!-- Nette/Latte: ... -->` sebagai penanda tempat perulangan `{foreach}` atau pengisian data nyata.
- Seluruh formulir memakai atribut `data-demo-form` agar aman diuji secara statis; hapus atribut tersebut dan arahkan `action` / `n:name` saat terhubung ke Presenter Nette.
