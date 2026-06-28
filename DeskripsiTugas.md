I. Deskripsi Tugas
Mahasiswa diminta membuat Sistem Jadwal Kuliah menggunakan React Native (Expo) dengan data statis.
Sistem ini menampilkan informasi jadwal perkuliahan mahasiswa secara terstruktur dan memanfaatkan
berbagai teknik rendering list yang telah dipelajari, yaitu .map(), FlatList, dan SectionList, semuanya dalam
satu proyek.

II. Ketentuan Implementasi
A. Halaman Ringkasan Mata Kuliah map()
• Buat halaman yang menampilkan ringkasan seluruh mata kuliah yang diambil semester ini
menggunakan .pada array statis.
• Setiap item wajib menampilkan: nama mata kuliah, kode matkul, jumlah SKS, dan nama dosen
pengampu.
• Gunakan key yang unik pada setiap item yang dirender.

B. Halaman Daftar Pertemuan FlatList
• Buat halaman yang menampilkan daftar seluruh pertemuan (minimal 10 item) dari semua mata
kuliah.
• Setiap item menampilkan: nama mata kuliah, pertemuan ke-, topik pertemuan, dan tanggal.
• Wajib mengimplementasikan keempat props berikut:
• keyExtractor — menghasilkan key unik per item pertemuan.
• ItemSeparatorComponent — pemisah visual antar item.
• ListHeaderComponent — judul halaman di atas daftar.
• ListEmptyComponent — tampilan yang muncul jika data pertemuan kosong.

C. Halaman Jadwal per Hari SectionList
• Buat halaman yang menampilkan jadwal kuliah dikelompokkan berdasarkan hari.
• Setiap item menampilkan: nama mata kuliah, ruangan, dan jam mulai–selesai..
• Header setiap seksi wajib memiliki gaya berbeda dari item biasa agar nama hari terlihat jelas.

III. Fitur yang Wajib Ada
1. Halaman ringkasan mata kuliah yang dirender
2. Halaman daftar pertemuan menggunakan FlatList dengan keempat props pendukung yang
berfungsi dengan benar.
3. Halaman jadwal per hari menggunakan SectionList dengan header hari yang terbedakan secara
visual.
4. Data seluruh aplikasi bersumber dari array statis (hardcode) yang didefinisikan di dalam proyek.
