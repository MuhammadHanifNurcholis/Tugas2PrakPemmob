# Sistem Jadwal Kuliah — Tugas Praktikum Pemrograman Mobile

Aplikasi React Native (Expo) untuk menampilkan jadwal kuliah mahasiswa dengan 3 halaman utama menggunakan teknik rendering list berbeda: `.map()`, `FlatList`, dan `SectionList`.

---

## 📱 Screenshots

| Ringkasan Mata Kuliah | Daftar Pertemuan | Jadwal Mingguan |
|:---------------------:|:----------------:|:---------------:|
| `.map()` rendering | `FlatList` 4 props | `SectionList` per hari |

---

## 🚀 Cara Menjalankan

### Prasyarat
- Node.js 18+
- Expo CLI (`npm install -g @expo/cli`)
- Expo Go app di smartphone (SDK 54)

### Instalasi & Menjalankan
```bash
# 1. Clone / buka folder project
cd Tugas2PrakPemmob

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Jalankan development server
npm start
# atau
npx expo start --port 8082

# 4. Buka di perangkat
# - Scan QR code dengan Expo Go (Android/iOS)
# - Tekan 'a' untuk Android emulator
# - Tekan 'i' untuk iOS simulator
# - Tekan 'w' untuk web browser
```

---

## 📁 Struktur Proyek

```
Tugas2PrakPemmob/
├── App.js                          # Entry point + Bottom Tab Navigator
├── app.json                        # Expo config (SDK 54)
├── babel.config.js                 # Babel preset Expo
├── package.json                    # Dependencies & scripts
├── README.md                       # Dokumentasi ini
└── src/
    ├── data/
    │   ├── mataKuliah.js          # 8 mata kuliah (hardcode)
    │   ├── pertemuan.js           # 10 item pertemuan (hardcode)
    │   └── jadwal.js              # Jadwal 5 hari (Senin-Jum'at)
    └── screens/
        ├── RingkasanScreen.js     # Halaman 1: .map()
        ├── PertemuanScreen.js     # Halaman 2: FlatList
        └── JadwalScreen.js        # Halaman 3: SectionList
```

---

## ✨ Fitur Utama

### 1. Halaman Ringkasan Mata Kuliah (`.map()`)
- Menampilkan **8 mata kuliah** dari array statis
- Setiap card: nama, kode, SKS, dosen (dengan gelar akademik)
- Color bar unik per mata kuliah
- Summary card menampilkan total mata kuliah

### 2. Halaman Daftar Pertemuan (`FlatList`)
- **10 item pertemuan** dari semua mata kuliah
- 4 props wajib diimplementasikan:
  - `keyExtractor` — key unik dari `item.id`
  - `ItemSeparatorComponent` — garis pemisah antar item
  - `ListHeaderComponent` — header dengan statistik
  - `ListEmptyComponent` — fallback saat data kosong
- Badge warna per pertemuan (P1, P2, P3)
- Info: mata kuliah, topik, tanggal

### 3. Halaman Jadwal Mingguan (`SectionList`)
- Dikelompokkan per hari (Senin, Selasa, Rabu, Kamis, Jumat)
- Section header dengan color dot per hari
- Timeline visual: jam mulai → garis → jam selesai
- Info: mata kuliah, ruangan, waktu

### 4. Navigasi
- **Bottom Tab Navigator** 3 tab
- Ringk
- Icon emoji + label di setiap tab
- Active/inactive state dengan warna berbeda

---

## 📊 Data Statis (Hardcode)

### `src/data/mataKuliah.js` — 8 Mata Kuliah
| Kode | Nama | SKS | Dosen |
|------|------|-----|-------|
| IF-401 | Pemrograman Mobile | 3 | Ahmad Fauzi, S.Kom., M.T. |
| IF-312 | Basis Data Lanjut | 3 | Sari Dewi, S.Kom., M.Kom. |
| IF-405 | Kecerdasan Buatan | 3 | Rizal Hakim, S.T., M.Kom. |
| IF-308 | Jaringan Komputer | 2 | Putri Indah, S.Kom., M.T. |
| IF-402 | Rekayasa Perangkat Lunak | 3 | Hendra Putra, S.T., M.Kom. |
| IF-410 | Keamanan Informasi | 2 | Rina Sari, S.Kom., M.T. |
| IF-315 | Pemrograman Web Lanjut | 3 | Budi Santoso, S.Kom., M.Kom. |
| IF-320 | Sistem Operasi Lanjut | 3 | Maya Putri, S.T., M.T. |

### `src/data/pertemuan.js` — 10 Pertemuan
| ID | Mata Kuliah | Pertemuan ke- | Topik | Tanggal |
|----|-------------|---------------|-------|---------|
| p-01-1 | Pemrograman Mobile | 1 | Pengenalan React Native | 4 Sep 2025 |
| p-02-1 | Basis Data Lanjut | 1 | Review SQL Dasar | 5 Sep 2025 |
| p-03-1 | Kecerdasan Buatan | 1 | Intro AI & ML | 6 Sep 2025 |
| p-01-2 | Pemrograman Mobile | 2 | Komponen & Props | 11 Sep 2025 |
| p-02-2 | Basis Data Lanjut | 2 | Relasi & Join | 12 Sep 2025 |
| p-03-2 | Kecerdasan Buatan | 2 | Algoritma Pencarian | 13 Sep 2025 |
| p-04-1 | Jaringan Komputer | 1 | Model OSI | 16 Sep 2025 |
| p-05-1 | Rekayasa PL | 1 | SDLC & Agile | 17 Sep 2025 |
| p-01-3 | Pemrograman Mobile | 3 | State & useState | 18 Sep 2025 |
| p-04-2 | Jaringan Komputer | 2 | TCP/IP & Subnetting | 23 Sep 2025 |

### `src/data/jadwal.js` — 3 Hari (Senin–Rabu)
- **Senin**: 2 matkul (Pemrograman Mobile, Kecerdasan Buatan)
- **Selasa**: 2 matkul (Basis Data Lanjut, Jaringan Komputer)
- **Rabu**: 1 matkul (Rekayasa Perangkat Lunak)

---

## 🛠️ Tech Stack

| Kategori | Teknologi |
|----------|-----------|
| Framework | React Native (Expo SDK 54) |
| Language | JavaScript (ES6+) |
| Navigation | React Navigation v7 (Bottom Tabs) |
| List Rendering | `.map()`, `FlatList`, `SectionList` |
| Styling | StyleSheet API (React Native) |
| State Management | React Hooks (useState, useEffect) |
| Platform | Android, iOS, Web via Expo Go |

---

## 📋 Ketentuan Praktikum (Sesuai PRD)

| ID | Fitur | Status |
|----|-------|--------|
| F-01 | Ringkasan Matkul dengan `.map()` | ✅ |
| F-02 | Item: nama, kode, SKS, dosen + key unik | ✅ |
| F-03 | FlatList min. 10 item pertemuan | ✅ |
| F-04 | keyExtractor pakai `item.id` | ✅ |
| F-05 | ItemSeparatorComponent | ✅ |
| F-06 | ListHeaderComponent | ✅ |
| F-07 | ListEmptyComponent | ✅ |
| F-08 | SectionList per hari | ✅ |
| F-09 | Item: nama matkul, ruangan, jam | ✅ |
| F-10 | Section header beda visual | ✅ |
| F-11 | Semua data hardcode | ✅ |
| F-12 | Bottom Tab Navigator | ✅ |

---

## 🔧 Troubleshooting

### Port 8081 sudah dipakai
```bash
npx expo start --port 8082
```

### Cache bermasalah
```bash
npx expo start --clear
```

### Dependency error
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Metro bundler tidak start
```bash
npx expo start --dev-client
```

---

## 📦 Dependencies Utama

```json
{
  "expo": "~54.0.0",
  "react": "19.1.0",
  "react-native": "0.81.5",
  "@react-navigation/native": "^7.0.0",
  "@react-navigation/bottom-tabs": "^7.0.0",
  "react-native-screens": "~4.16.0",
  "react-native-safe-area-context": "~5.6.0",
  "expo-status-bar": "~3.0.9"
}
```

---

## 👨‍💻 Developer

**Mata Kuliah**: Pemrograman Mobile  
**Semester**: 6  
**Tugas**: Praktikum Handling Lists & Data Rendering  
**Tahun**: 2026

---

## 📄 Lisensi

Project ini dibuat untuk keperluan tugas praktikum mata kuliah Pemrograman Mobile.