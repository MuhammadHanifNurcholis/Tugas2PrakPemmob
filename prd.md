# Product Requirements Document (PRD)
## Sistem Jadwal Kuliah — Tugas Praktikum Pemrograman Mobile

**Versi:** 1.0
**Tanggal:** 28 Juni 2026
**Status:** Draft

---

## 1. Pendahuluan

### 1.1 Tujuan Dokumen
Dokumen ini menjadi acuan teknis dan fungsional pengembangan aplikasi Sistem Jadwal Kuliah sebagai tugas praktikum mata kuliah Pemrograman Mobile, topik Handling Lists & Data Rendering.

### 1.2 Ruang Lingkup
Satu proyek React Native (Expo) dengan tiga halaman utama, seluruh data hardcode (array statis), navigasi antar halaman menggunakan React Navigation, dan target platform Android/iOS via Expo Go.

---

## 2. Tujuan Produk

### 2.1 Tujuan Pembelajaran
Mahasiswa mampu:
1. Menggunakan `.map()` untuk merender array data menjadi komponen UI.
2. Mengimplementasikan `FlatList` dengan 4 props wajib.
3. Mengimplementasikan `SectionList` dengan section header bervisual berbeda.
4. Mendefinisikan dan mengelola data statis dalam proyek React Native.
5. Membangun navigasi multi-halaman dengan React Navigation.

---

## 3. Spesifikasi Fitur

| ID | Fitur | Deskripsi | Prioritas | Halaman |
|----|-------|-----------|-----------|---------|
| F-01 | Ringkasan Matkul | Menampilkan semua matkul menggunakan `.map()` | Wajib | H-1 |
| F-02 | Item Matkul | Nama, kode, SKS, dosen · key unik | Wajib | H-1 |
| F-03 | Daftar Pertemuan | FlatList min. 10 item dari semua matkul | Wajib | H-2 |
| F-04 | keyExtractor | Key unik per item pertemuan | Wajib | H-2 |
| F-05 | ItemSeparatorComponent | Pemisah visual antar item | Wajib | H-2 |
| F-06 | ListHeaderComponent | Judul/ringkasan di atas daftar | Wajib | H-2 |
| F-07 | ListEmptyComponent | Fallback saat data kosong | Wajib | H-2 |
| F-08 | Jadwal per Hari | SectionList dikelompokkan per hari | Wajib | H-3 |
| F-09 | Item Jadwal | Nama matkul, ruangan, jam mulai–selesai | Wajib | H-3 |
| F-10 | Section Header | Header hari berbeda secara visual dari item | Wajib | H-3 |
| F-11 | Data Statis | Semua data dari array hardcode | Wajib | Semua |
| F-12 | Navigasi Tab | Bottom Tab Navigator antar 3 halaman | Opsional | Semua |

---

## 4. Spesifikasi Halaman

### Halaman 1 — Ringkasan Mata Kuliah (`map()`)

**Ketentuan:**
- Array statis diiterasi dengan `.map()`
- Prop `key` unik per item (gunakan kode matkul, bukan index)
- Setiap item menampilkan: nama matkul, kode, SKS, nama dosen

**Contoh data:**
```js
const mataKuliah = [
  { id: 'mk-01', kode: 'IF-401', nama: 'Pemrograman Mobile',       sks: 3, dosen: 'Dr. Ahmad Fauzi' },
  { id: 'mk-02', kode: 'IF-312', nama: 'Basis Data Lanjut',        sks: 3, dosen: 'Dr. Sari Dewi' },
  { id: 'mk-03', kode: 'IF-405', nama: 'Kecerdasan Buatan',        sks: 3, dosen: 'Dr. Rizal Hakim' },
  { id: 'mk-04', kode: 'IF-308', nama: 'Jaringan Komputer',        sks: 2, dosen: 'Dr. Putri Indah' },
  { id: 'mk-05', kode: 'IF-402', nama: 'Rekayasa Perangkat Lunak', sks: 3, dosen: 'Dr. Hendra Putra' },
];
```

---

### Halaman 2 — Daftar Pertemuan (`FlatList`)

**Ketentuan:**
- Minimal 10 item pertemuan
- 4 props wajib berfungsi dengan benar

| Props | Keterangan |
|-------|------------|
| `keyExtractor` | `(item) => item.id` — gunakan field id, bukan index |
| `ItemSeparatorComponent` | Garis pemisah horizontal antar item |
| `ListHeaderComponent` | Contoh: `"Total 20 pertemuan · Semester Ganjil"` |
| `ListEmptyComponent` | Tampil saat array `pertemuan` kosong |

**Contoh data:**
```js
const pertemuan = [
  { id: 'p-01-1', namaMatkul: 'Pemrograman Mobile', pertemuanKe: 1, topik: 'Pengenalan React Native',  tanggal: '4 Sep 2025' },
  { id: 'p-02-1', namaMatkul: 'Basis Data Lanjut',  pertemuanKe: 1, topik: 'Review SQL Dasar',         tanggal: '5 Sep 2025' },
  { id: 'p-03-1', namaMatkul: 'Kecerdasan Buatan',  pertemuanKe: 1, topik: 'Intro AI & ML',            tanggal: '6 Sep 2025' },
  { id: 'p-01-2', namaMatkul: 'Pemrograman Mobile', pertemuanKe: 2, topik: 'Komponen & Props',         tanggal: '11 Sep 2025' },
  { id: 'p-02-2', namaMatkul: 'Basis Data Lanjut',  pertemuanKe: 2, topik: 'Relasi & Join',            tanggal: '12 Sep 2025' },
  { id: 'p-03-2', namaMatkul: 'Kecerdasan Buatan',  pertemuanKe: 2, topik: 'Algoritma Pencarian',      tanggal: '13 Sep 2025' },
  { id: 'p-04-1', namaMatkul: 'Jaringan Komputer',  pertemuanKe: 1, topik: 'Model OSI',                tanggal: '16 Sep 2025' },
  { id: 'p-05-1', namaMatkul: 'Rekayasa PL',        pertemuanKe: 1, topik: 'SDLC & Agile',            tanggal: '17 Sep 2025' },
  { id: 'p-01-3', namaMatkul: 'Pemrograman Mobile', pertemuanKe: 3, topik: 'State & useState',         tanggal: '18 Sep 2025' },
  { id: 'p-04-2', namaMatkul: 'Jaringan Komputer',  pertemuanKe: 2, topik: 'TCP/IP & Subnetting',     tanggal: '23 Sep 2025' },
];
```

---

### Halaman 3 — Jadwal per Hari (`SectionList`)

**Ketentuan:**
- Data dalam format `sections` yang dibutuhkan `SectionList`
- Section header wajib berbeda visual dari item (warna background, ukuran teks, dll.)

**Contoh data:**
```js
const jadwalMingguan = [
  {
    title: 'Senin',
    data: [
      { id: 'j-1', namaMatkul: 'Pemrograman Mobile',       ruangan: 'Ruang A201',   jamMulai: '08.00', jamSelesai: '10.30' },
      { id: 'j-2', namaMatkul: 'Kecerdasan Buatan',        ruangan: 'Ruang B102',   jamMulai: '13.00', jamSelesai: '15.30' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: 'j-3', namaMatkul: 'Basis Data Lanjut',        ruangan: 'Ruang C301',   jamMulai: '09.00', jamSelesai: '11.30' },
      { id: 'j-4', namaMatkul: 'Jaringan Komputer',        ruangan: 'Lab Jaringan', jamMulai: '13.00', jamSelesai: '14.40' },
    ],
  },
  {
    title: 'Rabu',
    data: [
      { id: 'j-5', namaMatkul: 'Rekayasa Perangkat Lunak', ruangan: 'Ruang A301',   jamMulai: '10.00', jamSelesai: '12.30' },
    ],
  },
];
```

---

## 5. Skema Data Statis

### Array `mataKuliah`

| Field | Tipe | Keterangan |
|-------|------|------------|
| `id` | string | Key unik, contoh: `"mk-01"` |
| `kode` | string | Kode resmi, contoh: `"IF-401"` |
| `nama` | string | Nama mata kuliah |
| `sks` | number | Jumlah SKS |
| `dosen` | string | Nama dosen pengampu |

### Array `pertemuan`

| Field | Tipe | Keterangan |
|-------|------|------------|
| `id` | string | Key unik untuk `keyExtractor` |
| `namaMatkul` | string | Nama matkul (denormalisasi untuk tampilan) |
| `pertemuanKe` | number | Nomor urut pertemuan |
| `topik` | string | Topik pertemuan |
| `tanggal` | string | Format: `"DD Mon YYYY"` |

### Array `jadwalMingguan`

| Field | Tipe | Keterangan |
|-------|------|------------|
| `title` | string | Nama hari, menjadi judul seksi |
| `data` | array | Array item jadwal hari tersebut |
| `data[].id` | string | Key unik item jadwal |
| `data[].namaMatkul` | string | Nama mata kuliah |
| `data[].ruangan` | string | Nama/kode ruangan |
| `data[].jamMulai` | string | Contoh: `"08.00"` |
| `data[].jamSelesai` | string | Contoh: `"10.30"` |

---

## 6. Struktur Proyek

```
/
├── app.json
├── App.js                        ← entry point, setup navigator
└── src/
    ├── data/
    │   ├── mataKuliah.js
    │   ├── pertemuan.js
    │   └── jadwal.js
    └── screens/
        ├── RingkasanScreen.js    ← Halaman 1, .map()
        ├── PertemuanScreen.js    ← Halaman 2, FlatList
        └── JadwalScreen.js       ← Halaman 3, SectionList
```

---

## 7. Ketentuan Teknis

- **Framework:** React Native via Expo (SDK 50+)
- **Bahasa:** JavaScript (JSX), functional component
- **Navigasi:** React Navigation — Bottom Tab atau Stack
- **Styling:** StyleSheet API bawaan React Native
- **Data:** Array statis hardcode, tidak boleh menggunakan API eksternal
- **Key:** Tidak boleh menggunakan index array sebagai key

---

## 8. Kriteria Penerimaan

- [ ] Halaman 1 — `.map()` dengan key unik + 4 info wajib per item
- [ ] Halaman 2 — FlatList min. 10 item + 4 props berfungsi benar
- [ ] Halaman 3 — SectionList per hari + section header berbeda visual
- [ ] Semua data dari array statis (hardcode)
- [ ] Proyek berjalan di Expo Go tanpa error fatal
- [ ] Link repository GitHub public tersedia

---

## 9. Ketentuan Pengumpulan

| Item | Detail |
|------|--------|
| Format | Link repository GitHub (public) |
| Batas Waktu | 1 minggu setelah tugas diberikan |
| Yang Diperiksa | Kode sumber + aplikasi berjalan via Expo Go |