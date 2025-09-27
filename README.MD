
## Cara Deploy ke Vercel

1. Push kode Anda ke GitHub
2. Hubungkan repositori GitHub Anda ke Vercel
3. Konfigurasi pengaturan build:
   - Build Command: `npm run build` (jika menggunakan build process)
   - Output Directory: `.` (karena ini adalah proyek statis)
4. Klik Deploy

## Tantangan & Solusi

1. **Tantangan**: Menangani error saat fetch data dari API
   **Solusi**: Menggunakan try-catch untuk menangani error dan menampilkan pesan yang ramah kepada pengguna.

2. **Tantangan**: Menyimpan preferensi pengguna
   **Solusi**: Menggunakan localStorage untuk menyimpan kategori terakhir yang dipilih dan resep favorit.

3. **Tantangan**: Membuat UI yang responsif
   **Solusi**: Menggunakan Bootstrap dan CSS custom untuk memastikan tampilan yang baik di berbagai ukuran layar.

4. **Tantangan**: Mengoptimalkan pencarian
   **Solusi**: Menggunakan teknik debounce untuk mengurangi jumlah request ke API saat pengguna mengetik.

5. **Tantangan**: Menampilkan detail resep dengan struktur data yang kompleks
   **Solusi**: Menggunakan loop untuk mengekstrak bahan-bahan dari objek resep yang memiliki properti dinamis.