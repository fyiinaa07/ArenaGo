# ArenaGo – Aplikasi Penyewaan Lapangan

## 1. Deskripsi
ArenaGo adalah aplikasi berbasis web untuk mengelola penyewaan lapangan olahraga. Aplikasi ini memiliki tiga jenis pengguna, yaitu penyewa, petugas, dan admin.

## 2. Teknologi yang Digunakan
- Frontend: React dan Vite
- Backend: Node.js dan Express
- Database: MySQL
- Autentikasi: JSON Web Token (JWT)

## 3. Fitur Aplikasi

### Penyewa
- Registrasi dan login.
- Melihat daftar lapangan dan jadwal.
- Melakukan booking lapangan.
- Melihat riwayat booking.
- Membatalkan booking yang masih menunggu pembayaran.
- Melihat dan mencetak bukti booking.

### Petugas
- Login dan logout.
- Melihat jadwal lapangan.
- Membuat booking untuk penyewa.
- Melihat daftar booking.
- Mengonfirmasi pembayaran.
- Membatalkan booking dan menyelesaikan booking.
- Melihat dan mencetak bukti booking.

### Admin
- Login dan logout.
- Mengelola data lapangan dan tarif.
- Mengelola data pengguna.
- Melihat rekap pendapatan.
- Mengekspor laporan ke Excel.
- Melihat audit log aktivitas.

## 4. Cara Menjalankan Aplikasi

### Persiapan
Pastikan perangkat sudah memiliki:
- Node.js dan npm.
- MySQL.
- Database MySQL.

### Menyiapkan Database
1. Jalankan MySQL.
2. Gunakan database `sewa_lapangan` sesuai konfigurasi backend.
3. Import file `skema.sql`.
4. Pastikan data awal pengguna dan lapangan sudah tersedia.

### Menjalankan Backend
1. Buka terminal di folder backend.
2. Jalankan `npm install`.
3. Pastikan konfigurasi database dan JWT_SECRET sudah diatur.
4. Jalankan `npm run dev`.

### Menjalankan Frontend
1. Buka terminal baru di folder frontend.
2. Jalankan `npm install`.
3. Jalankan `npm run dev`.
4. Buka alamat lokal yang ditampilkan Vite di terminal.

## 5. Akun Pengujian

Akun berikut tersedia pada database:

| Role | Username | Password |
|---|---|---|
| Admin | admin@gmail.com | pass123 |
| Petugas | petugas@gmail.com | pass123 |
| Penyewa | nna@gmail.com | pass123 |
| Penyewa | naa@gmail.com | pass123 |

Catatan: Password diisi menggunakan password asli saat akun dibuat, bukan password hash yang tersimpan di database.

## 6. Aturan Booking
- Penyewa memilih lapangan, tanggal, jam mulai, dan jam selesai.
- Durasi dan biaya booking dihitung oleh backend.
- Tarif dihitung berdasarkan tarif per jam lapangan.
- Satu lapangan tidak boleh memiliki booking pada tanggal dan waktu yang bertabrakan.
- Booking baru memiliki status `menunggu_pembayaran`.

## 7. Bug atau Kekurangan yang Diketahui
Pengembangan tampilan dan fitur aplikasi masih dapat dilakukan lebih lanjut. Pengujian dilakukan menggunakan akun dan data dummy.

## 8. Struktur Database
Database `sewa_lapangan` menggunakan empat tabel utama:
- `users`
- `lapangan`
- `booking`
- `audit_log`
