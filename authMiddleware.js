const jwt = require('jsonwebtoken');

function cekLogin(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'Silakan login terlebih dahulu'
    });
  }

  const token = authHeader.slice(7);

  try {
    const secret = process.env.JWT_SECRET || 'rahasia_ukk_lapangan_2026';

    const decoded = jwt.verify(token, secret);

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      message: 'Sesi login tidak valid atau sudah kedaluwarsa'
    });
  }
}

function cekRole(...bolehRole) {
  return (req, res, next) => {
    if (!req.user || !bolehRole.includes(req.user.role)) {
      return res.status(403).json({
        message: 'Anda tidak memiliki izin untuk mengakses fitur ini'
      });
    }

    next();
  };
}

module.exports = {
  cekLogin,
  cekRole
};
