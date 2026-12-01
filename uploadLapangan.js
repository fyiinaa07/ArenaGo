
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');

const folderGambar = path.join(
  __dirname,
  '../../frontend/public/images'
);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, folderGambar);
  },
  filename: (req, file, cb) => {
    const ekstensi = path.extname(file.originalname).toLowerCase();
    cb(null, `${crypto.randomUUID()}${ekstensi}`);
  }
});

const fileFilter = (req, file, cb) => {
  const tipeDiizinkan = [
    'image/jpeg',
    'image/png',
    'image/webp'
  ];

  if (tipeDiizinkan.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Format gambar harus JPG, PNG, atau WEBP.'));
  }
};

const uploadLapangan = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

module.exports = uploadLapangan;
