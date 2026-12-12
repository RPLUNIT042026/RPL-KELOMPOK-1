const express = require('express');
const pool = require('../config/db');
const { authenticateToken } = require('../middleware/authMiddleware');
const { sanitizeAvatarConfig } = require('../utils/avatar');
const { getFullUserProfile } = require('./auth');

const router = express.Router();

// PUT /api/users/avatar - Simpan konfigurasi avatar user yang sedang login
router.put('/avatar', authenticateToken, async (req, res, next) => {
  try {
    const config = sanitizeAvatarConfig(req.body && (req.body.avatar_config || req.body));
    if (!config) {
      return res.status(400).json({
        success: false,
        message: 'Konfigurasi avatar tidak valid. Wajib berisi skin, expression, hair, outfit, accessory.',
      });
    }

    const [result] = await pool.query('UPDATE users SET avatar_config = ? WHERE id = ?', [
      JSON.stringify(config),
      req.user.id,
    ]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Pengguna tidak ditemukan.' });
    }

    const user = await getFullUserProfile(req.user.id);
    return res.json({
      success: true,
      message: 'Penampilan avatar berhasil disimpan.',
      avatar_config: user.avatar_config,
      user,
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
