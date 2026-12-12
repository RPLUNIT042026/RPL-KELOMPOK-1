const AVATAR_KEYS = ['skin', 'expression', 'hair', 'outfit', 'accessory'];

/** Parse kolom avatar_config (TEXT/JSON) menjadi objek, atau null jika kosong/tidak valid. */
function parseAvatarConfig(raw) {
  if (raw === null || raw === undefined || raw === '') return null;
  if (typeof raw === 'object') return raw;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch (_err) {
    return null;
  }
}

/** Validasi & bersihkan input avatar dari client. Return objek bersih atau null jika tidak valid. */
function sanitizeAvatarConfig(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const clean = {};
  for (const key of AVATAR_KEYS) {
    const value = input[key];
    if (typeof value !== 'string' || !/^[a-z0-9-]{1,50}$/.test(value)) return null;
    clean[key] = value;
  }
  return clean;
}

module.exports = { AVATAR_KEYS, parseAvatarConfig, sanitizeAvatarConfig };
