
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const lapanganRoutes = require('./routes/lapanganRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

const folderGambar = path.join(
  __dirname,
  '../frontend/public/images'
);

if (!fs.existsSync(folderGambar)) {
  fs.mkdirSync(folderGambar, { recursive: true });
}

app.use(cors());
app.use(express.json());

// Menyajikan gambar yang sudah di-upload
app.use('/images', express.static(folderGambar));

app.get('/', (req, res) => {
  res.json({ message: 'Server API Sewa Lapangan aktif' });
});

app.use('/api/auth', authRoutes);
app.use('/api/lapangan', lapanganRoutes);
app.use('/api/booking', bookingRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
