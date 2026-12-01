const bcrypt = require('bcryptjs');
const db = require('./config/db');

async function seed() {
  try {
    const passHash = await bcrypt.hash('pass123', 10);

    await db.query('SET FOREIGN_KEY_CHECKS = 0');
    await db.query('TRUNCATE TABLE audit_log');
    await db.query('TRUNCATE TABLE booking');
    await db.query('TRUNCATE TABLE lapangan');
    await db.query('TRUNCATE TABLE users');
    await db.query('SET FOREIGN_KEY_CHECKS = 1');

    await db.query(
      `INSERT INTO users (id, nama, username, password, role, no_hp) VALUES
      (1, 'Admin ArenaGo', 'admin@gmail.com', ?, 'admin', '081234567801'),
      (2, 'Petugas ArenaGo', 'petugas@gmail.com', ?, 'petugas', '081234567802'),
      (3, 'Penyewa Satu', 'penyewa@gmail.com', ?, 'penyewa', '081234567803'),
      (4, 'Penyewa Dua', 'penyewa2@gmail.com', ?, 'penyewa', '081234567804')`,
      [passHash, passHash, passHash, passHash]
    );

    await db.query(
      `INSERT INTO lapangan (id, nama, jenis, tarif_per_jam, jam_buka, jam_tutup, status) VALUES
      (1, 'Lapangan Futsal A', 'Futsal', 120000, '08:00:00', '22:00:00', 'aktif'),
      (2, 'Lapangan Badminton 1', 'Badminton', 50000, '07:00:00', '23:00:00', 'aktif'),
      (3, 'Lapangan Basket B', 'Basket', 150000, '08:00:00', '22:00:00', 'aktif')`
    );

    await db.query(
      `INSERT INTO booking (id, user_id, lapangan_id, tanggal, jam_mulai, jam_selesai, durasi_jam, total_biaya, status) VALUES
      (1, 3, 1, '2026-11-28', '09:00:00', '11:00:00', 2, 240000, 'dibayar'),
      (2, 4, 2, '2026-11-28', '13:00:00', '15:00:00', 2, 100000, 'menunggu_pembayaran')`
    );

    await db.query(
      `INSERT INTO audit_log (user_id, aksi, booking_id) VALUES
      (1, 'login', NULL),
      (3, 'booking', 1)`
    );

    console.log('Seed sukses! Akun: admin@gmail.com, petugas@gmail.com, penyewa@gmail.com, penyewa2@gmail.com (pass: pass123)');
    process.exit(0);
  } catch (err) {
    console.error('Gagal seed:', err);
    process.exit(1);
  }
}

seed();