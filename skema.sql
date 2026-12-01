
CREATE DATABASE IF NOT EXISTS sewa_lapangan;
USE sewa_lapangan;

-- =====================================
-- TABEL USERS
-- =====================================

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'petugas', 'penyewa')
    NOT NULL DEFAULT 'penyewa',
  no_hp VARCHAR(15) NULL
);

-- =====================================
-- TABEL LAPANGAN
-- =====================================

CREATE TABLE IF NOT EXISTS lapangan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(50) NOT NULL,
  gambar VARCHAR(255) NULL,
  jenis VARCHAR(30) NOT NULL,
  tarif_per_jam DECIMAL(10,0) NOT NULL,
  jam_buka TIME NOT NULL,
  jam_tutup TIME NOT NULL,
  status ENUM('aktif', 'nonaktif')
    NOT NULL DEFAULT 'aktif'
);

-- =====================================
-- TABEL BOOKING
-- =====================================

CREATE TABLE IF NOT EXISTS booking (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  lapangan_id INT NOT NULL,
  tanggal DATE NOT NULL,
  jam_mulai TIME NOT NULL,
  jam_selesai TIME NOT NULL,
  durasi_jam INT NOT NULL,
  total_biaya DECIMAL(10,0) NOT NULL,
  status ENUM(
    'menunggu_pembayaran',
    'dibayar',
    'selesai',
    'dibatalkan'
  ) NOT NULL DEFAULT 'menunggu_pembayaran',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_booking_user
    FOREIGN KEY (user_id) REFERENCES users(id),

  CONSTRAINT fk_booking_lapangan
    FOREIGN KEY (lapangan_id) REFERENCES lapangan(id),

  INDEX idx_booking_jadwal (
    lapangan_id,
    tanggal,
    status,
    jam_mulai,
    jam_selesai
  ),

  INDEX idx_booking_user (user_id, created_at)
);

-- =====================================
-- TABEL AUDIT LOG
-- =====================================

CREATE TABLE IF NOT EXISTS audit_log (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  aksi VARCHAR(50) NOT NULL,
  booking_id INT NULL,
  waktu TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_audit_user
    FOREIGN KEY (user_id) REFERENCES users(id),

  CONSTRAINT fk_audit_booking
    FOREIGN KEY (booking_id) REFERENCES booking(id),

  INDEX idx_audit_waktu (waktu)
);
