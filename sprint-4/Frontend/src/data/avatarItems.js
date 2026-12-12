// Katalog item avatar chibi + logika unlock anti "pura-pura bisa".
// Setiap item: { id, category, name, rarity, color?, isDefault?, unlock?, unlockHint? }
// rarity: 'basic' | 'common' | 'rare' | 'epic'
// unlock:
//   - { type: 'skill', group }
//   - { type: 'barter', count, minRating? }

export const AVATAR_CATEGORIES = ['skin', 'expression', 'hair', 'outfit', 'accessory', 'frame'];

export const SKILL_GROUPS = {
  tech: {
    label: 'Tech/Coding',
    keywords: ['react', 'python', 'js', 'web', 'coding', 'data', 'sql', 'programming', 'it'],
  },
  creative: {
    label: 'Desain/Kreatif',
    keywords: ['figma', 'ui', 'ux', 'dkv', 'desain', 'design', 'video', 'foto', 'ilustrasi'],
  },
  business: {
    label: 'Bahasa/Bisnis',
    keywords: ['ielts', 'inggris', 'english', 'speaking', 'bahasa', 'bisnis', 'marketing', 'manajemen'],
  },
};

const skill = (group) => ({ type: 'skill', group });
const barter = (count, minRating = 0) => ({ type: 'barter', count, minRating });

export const AVATAR_ITEMS = [
  // ---- SKIN (basic) ----
  { id: 'skin-light', category: 'skin', name: 'Kulit Cerah', rarity: 'basic', color: '#FFDDBF', isDefault: true },
  { id: 'skin-tan', category: 'skin', name: 'Kulit Sawo', rarity: 'basic', color: '#EDB88B', isDefault: true },
  { id: 'skin-brown', category: 'skin', name: 'Kulit Cokelat', rarity: 'basic', color: '#B97A57', isDefault: true },
  { id: 'skin-dark', category: 'skin', name: 'Kulit Gelap', rarity: 'basic', color: '#7D4B33', isDefault: true },

  // ---- EXPRESSION ----
  { id: 'expr-smile', category: 'expression', name: 'Senyum', rarity: 'basic', isDefault: true },
  { id: 'expr-grin', category: 'expression', name: 'Cengiran', rarity: 'basic', isDefault: true },
  {
    id: 'expr-wink', category: 'expression', name: 'Kedip', rarity: 'common',
    unlock: barter(1), unlockHint: 'Selesaikan 1 barter skill.',
  },
  {
    id: 'expr-starry', category: 'expression', name: 'Mata Bintang', rarity: 'epic',
    unlock: barter(3, 4.5), unlockHint: 'Selesaikan 3 barter dengan rating ≥ 4.5 untuk membuka.',
  },

  // ---- HAIR ----
  { id: 'hair-short', category: 'hair', name: 'Rambut Pendek', rarity: 'basic', color: '#5B3A29', isDefault: true },
  { id: 'hair-messy', category: 'hair', name: 'Rambut Acak', rarity: 'basic', color: '#1E293B', isDefault: true },
  {
    id: 'hair-bob', category: 'hair', name: 'Rambut Bob', rarity: 'common', color: '#C2410C',
    unlock: skill('creative'), unlockHint: 'Tambahkan skill Desain/Kreatif (mis. Figma, UI/UX).',
  },
  {
    id: 'hair-wave', category: 'hair', name: 'Rambut Gelombang', rarity: 'common', color: '#A855F7',
    unlock: skill('creative'), unlockHint: 'Tambahkan skill Desain/Kreatif (mis. Video, Foto).',
  },
  {
    id: 'hair-spike-blue', category: 'hair', name: 'Rambut Spike Biru', rarity: 'rare', color: '#3B82F6',
    unlock: barter(2, 4.0), unlockHint: 'Selesaikan 2 barter dengan rating ≥ 4.0 untuk membuka.',
  },

  // ---- OUTFIT ----
  { id: 'outfit-tee', category: 'outfit', name: 'Kaos Polos', rarity: 'basic', color: '#F8FAFC', isDefault: true },
  {
    id: 'outfit-hoodie-tech', category: 'outfit', name: 'Hoodie Tech', rarity: 'common', color: '#6366F1',
    unlock: skill('tech'), unlockHint: 'Tambahkan skill Tech/Coding (mis. React, Python, SQL).',
  },
  {
    id: 'outfit-blazer', category: 'outfit', name: 'Blazer + Dasi', rarity: 'common', color: '#334155',
    unlock: skill('business'), unlockHint: 'Tambahkan skill Bahasa/Bisnis (mis. English, Marketing).',
  },
  {
    id: 'outfit-creator', category: 'outfit', name: 'Jaket Kreator', rarity: 'rare', color: '#FB7185',
    unlock: barter(2, 4.0), unlockHint: 'Selesaikan 2 barter dengan rating ≥ 4.0 untuk membuka.',
  },

  // ---- ACCESSORY ----
  { id: 'acc-none', category: 'accessory', name: 'Tanpa Aksesori', rarity: 'basic', isDefault: true },
  {
    id: 'acc-round-glasses', category: 'accessory', name: 'Kacamata Bulat', rarity: 'common',
    unlock: skill('tech'), unlockHint: 'Tambahkan skill Tech/Coding.',
  },
  {
    id: 'acc-beret', category: 'accessory', name: 'Topi Baret', rarity: 'common',
    unlock: skill('creative'), unlockHint: 'Tambahkan skill Desain/Kreatif.',
  },
  {
    id: 'acc-ribbon', category: 'accessory', name: 'Pita Rambut', rarity: 'common',
    unlock: skill('creative'), unlockHint: 'Tambahkan skill Desain/Kreatif (mis. Ilustrasi).',
  },
  {
    id: 'acc-scarf', category: 'accessory', name: 'Syal Leher', rarity: 'common',
    unlock: skill('business'), unlockHint: 'Tambahkan skill Bahasa/Bisnis.',
  },
  {
    id: 'acc-square-glasses', category: 'accessory', name: 'Kacamata Kotak', rarity: 'common',
    unlock: skill('business'), unlockHint: 'Tambahkan skill Bahasa/Bisnis (mis. IELTS, Bisnis).',
  },
  {
    id: 'acc-baseball-cap', category: 'accessory', name: 'Topi Baseball', rarity: 'common',
    unlock: barter(1), unlockHint: 'Selesaikan 1 barter skill.',
  },
  {
    id: 'acc-headphones', category: 'accessory', name: 'Headphone Pro', rarity: 'rare',
    unlock: barter(2, 4.0), unlockHint: 'Selesaikan 2 barter dengan rating ≥ 4.0 untuk membuka.',
  },
  {
    id: 'acc-mini-crown', category: 'accessory', name: 'Mahkota Mini', rarity: 'epic',
    unlock: barter(3, 4.5), unlockHint: 'Selesaikan 3 barter dengan rating ≥ 4.5 untuk membuka.',
  },

  // ---- FRAME (Bingkai Avatar) ----
  {
    id: 'frame_basic', category: 'frame', name: 'Bingkai Basic', rarity: 'basic',
    color: '#0F172A', isDefault: true,
  },
  {
    id: 'frame_mint', category: 'frame', name: 'Bingkai Mint', rarity: 'common',
    color: '#34D399', unlock: barter(1), unlockHint: 'Selesaikan 1 barter skill untuk membuka.',
  },
  {
    id: 'frame_gold', category: 'frame', name: 'Bingkai Emas', rarity: 'rare',
    color: '#FBBF24', unlock: barter(2, 4.0),
    unlockHint: 'Selesaikan 2 barter dengan rating ≥ 4.0 untuk membuka.',
  },
  {
    id: 'frame_prism', category: 'frame', name: 'Bingkai Prism', rarity: 'epic',
    color: '#8B5CF6', unlock: barter(3, 4.5),
    unlockHint: 'Selesaikan 3 barter dengan rating ≥ 4.5 untuk membuka.',
  },
];

export const DEFAULT_AVATAR_CONFIG = {
  skin: 'skin-light',
  expression: 'expr-smile',
  hair: 'hair-short',
  outfit: 'outfit-tee',
  accessory: 'acc-none',
  frame: 'frame_basic',
};

export const getItemsByCategory = (category) =>
  AVATAR_ITEMS.filter((item) => item.category === category);

export const getItemById = (id) => AVATAR_ITEMS.find((item) => item.id === id);

const skillToText = (s) => {
  if (!s) return '';
  if (typeof s === 'string') return s;
  return s.name || s.skill || s.skillName || s.title || '';
};

// Keyword pendek (<=3 huruf) dicocokkan per-kata agar "it" tidak cocok dengan "writing".
const matchesKeyword = (text, keyword) => {
  if (keyword.length <= 3) {
    return text.split(/[^a-z0-9]+/).includes(keyword);
  }
  return text.includes(keyword);
};

export const getSkillGroups = (userSkills = []) => {
  const texts = (userSkills || []).map((s) => skillToText(s).toLowerCase()).filter(Boolean);
  return Object.keys(SKILL_GROUPS).filter((group) =>
    texts.some((t) => SKILL_GROUPS[group].keywords.some((k) => matchesKeyword(t, k)))
  );
};

export function getUnlockedItemIds(userSkills = [], completedBarters = 0, averageRating = 0) {
  const groups = getSkillGroups(userSkills);
  const barters = Number(completedBarters) || 0;
  const rating = Number(averageRating) || 0;

  return AVATAR_ITEMS.filter((item) => {
    if (item.isDefault || item.rarity === 'basic') return true;
    if (!item.unlock) return false;

    // Item rare/epic tidak boleh terbuka hanya dari input skill
    const isHighTier = item.rarity === 'rare' || item.rarity === 'epic';
    if (item.unlock.type === 'skill') {
      return !isHighTier && groups.includes(item.unlock.group);
    }
    if (item.unlock.type === 'barter') {
      const minRating = Number(item.unlock.minRating) || 0;
      return barters >= item.unlock.count && rating >= minRating;
    }
    return false;
  }).map((item) => item.id);
}
