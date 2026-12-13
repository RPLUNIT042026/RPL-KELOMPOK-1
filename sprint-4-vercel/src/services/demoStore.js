const STORAGE_KEY = 'skill_swap_vercel_demo_db_v1';
const DEMO_TOKEN_PREFIX = 'demo_token_user_';

function createInitialDb() {
  const now = new Date().toISOString();

  const users = [
    {
      id: 1,
      name: 'Alya Putri',
      email: 'alya@ui.ac.id',
      password: 'password123',
      university: 'Universitas Indonesia',
      major: 'Ilmu Komputer',
      semester: 5,
      bio: 'Antusias di pengembangan web React dan desain produk. Sedang persiapan beasiswa ke luar negeri sehingga ingin melatih TOEFL dan public speaking.',
      avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alya',
      avatar_config: {
        skin: 'skin-light',
        expression: 'expr-wink',
        hair: 'hair-spike-blue',
        outfit: 'outfit-hoodie-tech',
        accessory: 'acc-round-glasses',
        frame: 'frame_mint',
      },
      created_at: now,
    },
    {
      id: 2,
      name: 'Bima Pratama',
      email: 'bima@itb.ac.id',
      password: 'password123',
      university: 'Institut Teknologi Bandung',
      major: 'Desain Komunikasi Visual',
      semester: 6,
      bio: 'Product designer kampus yang suka eksplorasi micro-interaction di Figma. Lagi belajar coding frontend biar bisa bikin prototipe interaktif sendiri.',
      avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bima',
      avatar_config: {
        skin: 'skin-tan',
        expression: 'expr-grin',
        hair: 'hair-wave',
        outfit: 'outfit-creator',
        accessory: 'acc-beret',
        frame: 'frame_basic',
      },
      created_at: now,
    },
    {
      id: 3,
      name: 'Citra Dewi',
      email: 'citra@ugm.ac.id',
      password: 'password123',
      university: 'Universitas Gadjah Mada',
      major: 'Sastra Inggris',
      semester: 4,
      bio: 'Tutor bahasa Inggris paruh waktu dengan skor IELTS 8.0. Tertarik masuk ke dunia data analytics menggunakan Python dan SQL.',
      avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Citra',
      avatar_config: {
        skin: 'skin-brown',
        expression: 'expr-wink',
        hair: 'hair-short',
        outfit: 'outfit-blazer',
        accessory: 'acc-square-glasses',
        frame: 'frame_mint',
      },
      created_at: now,
    },
    {
      id: 4,
      name: 'Dimas Saputra',
      email: 'dimas@its.ac.id',
      password: 'password123',
      university: 'Institut Teknologi Sepuluh Nopember',
      major: 'Sistem Informasi',
      semester: 6,
      bio: 'Backend developer dan asisten lab basis data. Ingin memperdalam skill video editing dan desain antarmuka untuk portofolio proyek.',
      avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dimas',
      avatar_config: {
        skin: 'skin-dark',
        expression: 'expr-grin',
        hair: 'hair-spike-blue',
        outfit: 'outfit-hoodie-tech',
        accessory: 'acc-headphones',
        frame: 'frame_mint',
      },
      created_at: now,
    },
    {
      id: 5,
      name: 'Eka Larasati',
      email: 'eka@binus.ac.id',
      password: 'password123',
      university: 'Universitas Bina Nusantara',
      major: 'Manajemen Bisnis',
      semester: 5,
      bio: 'Aktif di himpunan kewirausahaan dan kompetisi business case. Siap berbagi tips pitch deck dan copywriting yang persuasif.',
      avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eka',
      avatar_config: {
        skin: 'skin-light',
        expression: 'expr-smile',
        hair: 'hair-short',
        outfit: 'outfit-blazer',
        accessory: 'acc-scarf',
        frame: 'frame_basic',
      },
      created_at: now,
    },
    {
      id: 6,
      name: 'Farhan Hakim',
      email: 'farhan@telkomuniversity.ac.id',
      password: 'password123',
      university: 'Telkom University',
      major: 'Teknik Telekomunikasi',
      semester: 7,
      bio: 'Content creator kampus dan frontend enthusiast. Sedang membangun SaaS kecil dan ingin belajar arsitektur backend Node.js.',
      avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Farhan',
      avatar_config: {
        skin: 'skin-tan',
        expression: 'expr-wink',
        hair: 'hair-messy',
        outfit: 'outfit-creator',
        accessory: 'acc-baseball-cap',
        frame: 'frame_mint',
      },
      created_at: now,
    },
  ];

  const skills = [
    { id: 1, name: 'React.js', category: 'Teknologi' },
    { id: 2, name: 'Node.js & Express', category: 'Teknologi' },
    { id: 3, name: 'Python Data Science', category: 'Teknologi' },
    { id: 4, name: 'SQL & Database', category: 'Teknologi' },
    { id: 5, name: 'Tailwind CSS', category: 'Teknologi' },
    { id: 6, name: 'JavaScript ES6+', category: 'Teknologi' },
    { id: 7, name: 'UI/UX Design', category: 'Desain' },
    { id: 8, name: 'Figma Prototyping', category: 'Desain' },
    { id: 9, name: 'Adobe Illustrator', category: 'Desain' },
    { id: 10, name: 'Video Editing', category: 'Desain' },
    { id: 11, name: 'Public Speaking', category: 'Bahasa & Komunikasi' },
    { id: 12, name: 'TOEFL & IELTS Prep', category: 'Bahasa & Komunikasi' },
    { id: 13, name: 'Academic Writing', category: 'Bahasa & Komunikasi' },
    { id: 14, name: 'Digital Marketing', category: 'Bisnis' },
    { id: 15, name: 'Copywriting', category: 'Bisnis' },
    { id: 16, name: 'Pitch Deck & Presentasi', category: 'Bisnis' },
    { id: 17, name: 'Excel Analisis Data', category: 'Akademik' },
  ];

  const user_skills = [
    { id: 1, user_id: 1, skill_id: 1, type: 'OFFERED', proficiency_level: 'Advanced' },
    { id: 2, user_id: 1, skill_id: 7, type: 'OFFERED', proficiency_level: 'Intermediate' },
    { id: 3, user_id: 1, skill_id: 3, type: 'OFFERED', proficiency_level: 'Intermediate' },
    { id: 4, user_id: 1, skill_id: 11, type: 'WANTED', proficiency_level: 'Beginner' },
    { id: 5, user_id: 1, skill_id: 12, type: 'WANTED', proficiency_level: 'Intermediate' },
    { id: 6, user_id: 1, skill_id: 8, type: 'WANTED', proficiency_level: 'Beginner' },

    { id: 7, user_id: 2, skill_id: 8, type: 'OFFERED', proficiency_level: 'Expert' },
    { id: 8, user_id: 2, skill_id: 9, type: 'OFFERED', proficiency_level: 'Advanced' },
    { id: 9, user_id: 2, skill_id: 11, type: 'OFFERED', proficiency_level: 'Advanced' },
    { id: 10, user_id: 2, skill_id: 1, type: 'WANTED', proficiency_level: 'Beginner' },
    { id: 11, user_id: 2, skill_id: 5, type: 'WANTED', proficiency_level: 'Beginner' },
    { id: 12, user_id: 2, skill_id: 6, type: 'WANTED', proficiency_level: 'Beginner' },

    { id: 13, user_id: 3, skill_id: 12, type: 'OFFERED', proficiency_level: 'Expert' },
    { id: 14, user_id: 3, skill_id: 13, type: 'OFFERED', proficiency_level: 'Advanced' },
    { id: 15, user_id: 3, skill_id: 11, type: 'OFFERED', proficiency_level: 'Intermediate' },
    { id: 16, user_id: 3, skill_id: 3, type: 'WANTED', proficiency_level: 'Beginner' },
    { id: 17, user_id: 3, skill_id: 4, type: 'WANTED', proficiency_level: 'Beginner' },
    { id: 18, user_id: 3, skill_id: 17, type: 'WANTED', proficiency_level: 'Beginner' },

    { id: 19, user_id: 4, skill_id: 4, type: 'OFFERED', proficiency_level: 'Expert' },
    { id: 20, user_id: 4, skill_id: 2, type: 'OFFERED', proficiency_level: 'Advanced' },
    { id: 21, user_id: 4, skill_id: 17, type: 'OFFERED', proficiency_level: 'Advanced' },
    { id: 22, user_id: 4, skill_id: 7, type: 'WANTED', proficiency_level: 'Beginner' },
    { id: 23, user_id: 4, skill_id: 10, type: 'WANTED', proficiency_level: 'Beginner' },
    { id: 24, user_id: 4, skill_id: 15, type: 'WANTED', proficiency_level: 'Beginner' },

    { id: 25, user_id: 5, skill_id: 14, type: 'OFFERED', proficiency_level: 'Advanced' },
    { id: 26, user_id: 5, skill_id: 15, type: 'OFFERED', proficiency_level: 'Advanced' },
    { id: 27, user_id: 5, skill_id: 16, type: 'OFFERED', proficiency_level: 'Expert' },
    { id: 28, user_id: 5, skill_id: 7, type: 'WANTED', proficiency_level: 'Beginner' },
    { id: 29, user_id: 5, skill_id: 10, type: 'WANTED', proficiency_level: 'Intermediate' },
    { id: 30, user_id: 5, skill_id: 1, type: 'WANTED', proficiency_level: 'Beginner' },

    { id: 31, user_id: 6, skill_id: 10, type: 'OFFERED', proficiency_level: 'Advanced' },
    { id: 32, user_id: 6, skill_id: 5, type: 'OFFERED', proficiency_level: 'Advanced' },
    { id: 33, user_id: 6, skill_id: 6, type: 'OFFERED', proficiency_level: 'Intermediate' },
    { id: 34, user_id: 6, skill_id: 2, type: 'WANTED', proficiency_level: 'Intermediate' },
    { id: 35, user_id: 6, skill_id: 16, type: 'WANTED', proficiency_level: 'Beginner' },
    { id: 36, user_id: 6, skill_id: 8, type: 'WANTED', proficiency_level: 'Beginner' },
  ];

  const swap_requests = [
    {
      id: 1,
      requester_id: 1,
      target_id: 3,
      offered_skill_id: 3,
      wanted_skill_id: 12,
      message: 'Halo Citra! Aku bisa bantu ajarin Python Pandas dasar untuk analisis data, boleh tukar dengan latihan speaking IELTS?',
      schedule_note: 'Rabu & Jumat malam via Zoom (19.30 WIB)',
      status: 'COMPLETED',
      requester_confirmed: true,
      target_confirmed: true,
      created_at: now,
      updated_at: now,
    },
    {
      id: 2,
      requester_id: 2,
      target_id: 1,
      offered_skill_id: 8,
      wanted_skill_id: 1,
      message: 'Hai Alya, aku lihat kamu cari Figma Prototyping. Aku bisa share workflow auto-layout & component di Figma, tukar belajar dasar React hooks ya!',
      schedule_note: 'Sabtu pagi jam 10.00 WIB via Google Meet',
      status: 'ACCEPTED',
      requester_confirmed: false,
      target_confirmed: false,
      created_at: now,
      updated_at: now,
    },
    {
      id: 3,
      requester_id: 6,
      target_id: 1,
      offered_skill_id: 5,
      wanted_skill_id: 7,
      message: 'Halo Alya! Mau barter belajar Tailwind CSS utility patterns dengan dasar-dasar UX Research & wireframe?',
      schedule_note: 'Fleksibel sore hari Senin-Kamis',
      status: 'PENDING',
      requester_confirmed: false,
      target_confirmed: false,
      created_at: now,
      updated_at: now,
    },
    {
      id: 4,
      requester_id: 4,
      target_id: 6,
      offered_skill_id: 2,
      wanted_skill_id: 10,
      message: 'Halo Farhan, yuk barter materi REST API Node.js + Express dengan teknik editing Premiere Pro / CapCut PC.',
      schedule_note: 'Minggu siang jam 13.00 WIB',
      status: 'COMPLETED',
      requester_confirmed: true,
      target_confirmed: true,
      created_at: now,
      updated_at: now,
    },
    {
      id: 5,
      requester_id: 5,
      target_id: 4,
      offered_skill_id: 15,
      wanted_skill_id: 4,
      message: 'Halo Dimas, aku bisa bantu copywriting untuk landing page portofoliomu, boleh ajarin aku query SQL dasar?',
      schedule_note: 'Selasa malam jam 20.00 WIB',
      status: 'PENDING',
      requester_confirmed: false,
      target_confirmed: false,
      created_at: now,
      updated_at: now,
    },
  ];

  const reviews = [
    {
      id: 1,
      swap_request_id: 1,
      reviewer_id: 1,
      reviewee_id: 3,
      rating: 5,
      comment: 'Citra sangat sabar dalam mengoreksi pronunciation dan struktur jawaban IELTS Speaking. Materinya terstruktur banget!',
      created_at: now,
    },
    {
      id: 2,
      swap_request_id: 1,
      reviewer_id: 3,
      reviewee_id: 1,
      rating: 5,
      comment: 'Penjelasan Alya tentang Python & Pandas gampang dipahami bahkan buat anak non-IT seperti saya. Recommended partner!',
      created_at: now,
    },
    {
      id: 3,
      swap_request_id: 4,
      reviewer_id: 4,
      reviewee_id: 6,
      rating: 4,
      comment: 'Farhan ngajarin shortcut dan alur color grading yang praktis. Langsung kepakai buat video demo tugas kuliah.',
      created_at: now,
    },
    {
      id: 4,
      swap_request_id: 4,
      reviewer_id: 6,
      reviewee_id: 4,
      rating: 5,
      comment: 'Dimas jago banget jelasin konsep middleware dan koneksi MySQL di Express. Kode langsung jalan tanpa error!',
      created_at: now,
    },
  ];

  return { users, skills, user_skills, swap_requests, reviews };
}

function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // ignore corrupted storage
  }
  const initial = createInitialDb();
  saveDb(initial);
  return initial;
}

function saveDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

export function resetDemoDb() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem('skill_swap_token');
  const fresh = createInitialDb();
  saveDb(fresh);
  return fresh;
}

function nextId(items) {
  return items.length ? Math.max(...items.map((item) => Number(item.id) || 0)) + 1 : 1;
}

function getCurrentUserId() {
  const token = localStorage.getItem('skill_swap_token') || '';
  if (!token.startsWith(DEMO_TOKEN_PREFIX)) return null;
  const parsed = Number(token.slice(DEMO_TOKEN_PREFIX.length));
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

function requireUser(db) {
  const userId = getCurrentUserId();
  if (!userId) {
    throw new Error('Silakan login terlebih dahulu.');
  }
  const user = db.users.find((u) => u.id === userId);
  if (!user) {
    throw new Error('Pengguna tidak ditemukan.');
  }
  return user;
}

function getUserSkillsHydrated(db, userId) {
  return db.user_skills
    .filter((us) => us.user_id === userId)
    .map((us) => {
      const skill = db.skills.find((s) => s.id === us.skill_id);
      if (!skill) return null;
      return {
        user_skill_id: us.id,
        type: us.type,
        proficiency_level: us.proficiency_level,
        skill_id: skill.id,
        name: skill.name,
        category: skill.category,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.type.localeCompare(b.type) || a.name.localeCompare(b.name));
}

function getUserRatingStats(db, userId) {
  const userReviews = db.reviews.filter((r) => r.reviewee_id === userId);
  const reviewCount = userReviews.length;
  const avgRating =
    reviewCount > 0
      ? Number((userReviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviewCount).toFixed(1))
      : 0;
  return { avg_rating: avgRating, review_count: reviewCount };
}

function getFullUserProfile(db, userId) {
  const user = db.users.find((u) => u.id === userId);
  if (!user) return null;
  const { password: _pwd, ...safeUser } = user;
  const stats = getUserRatingStats(db, userId);
  const skills = getUserSkillsHydrated(db, userId);
  const completedSwaps = db.swap_requests.filter(
    (sr) => (sr.requester_id === userId || sr.target_id === userId) && sr.status === 'COMPLETED'
  ).length;
  return {
    ...safeUser,
    avatar_config: safeUser.avatar_config || null,
    completed_swaps: completedSwaps,
    ...stats,
    offered_skills: skills.filter((s) => s.type === 'OFFERED'),
    wanted_skills: skills.filter((s) => s.type === 'WANTED'),
  };
}

function getAllPartnersWithSkills(db, excludeUserId = null) {
  return db.users
    .filter((u) => (excludeUserId ? u.id !== excludeUserId : true))
    .map((u) => {
      const profile = getFullUserProfile(db, u.id);
      const completedSwaps = db.swap_requests.filter(
        (sr) => (sr.requester_id === u.id || sr.target_id === u.id) && sr.status === 'COMPLETED'
      ).length;
      return {
        ...profile,
        completed_swaps: completedSwaps,
      };
    });
}

function computeBidirectionalMatch(mySkills, partner) {
  const myOfferedIds = new Set(mySkills.offered.map((s) => s.skill_id));
  const myWantedIds = new Set(mySkills.wanted.map((s) => s.skill_id));

  const skillsTheyTeachMe = partner.offered_skills.filter((s) => myWantedIds.has(s.skill_id));
  const skillsITeachThem = partner.wanted_skills.filter((s) => myOfferedIds.has(s.skill_id));

  const isMutualMatch = skillsTheyTeachMe.length > 0 && skillsITeachThem.length > 0;
  const hasPartialMatch = skillsTheyTeachMe.length > 0 || skillsITeachThem.length > 0;

  let matchScore = 0;
  if (isMutualMatch) matchScore = 100;
  else if (hasPartialMatch) matchScore = 60;

  return {
    ...partner,
    is_mutual_match: isMutualMatch,
    match_score: matchScore,
    match_details: {
      skills_they_teach_me: skillsTheyTeachMe,
      skills_i_teach_them: skillsITeachThem,
    },
  };
}

function hydrateSwap(db, sr, currentUserId) {
  const requester = db.users.find((u) => u.id === sr.requester_id) || {};
  const target = db.users.find((u) => u.id === sr.target_id) || {};
  const offeredSkill = db.skills.find((s) => s.id === sr.offered_skill_id) || {};
  const wantedSkill = db.skills.find((s) => s.id === sr.wanted_skill_id) || {};
  const hasReviewed = db.reviews.some(
    (r) => r.swap_request_id === sr.id && r.reviewer_id === currentUserId
  );

  return {
    ...sr,
    requester_name: requester.name,
    requester_university: requester.university,
    requester_major: requester.major,
    requester_avatar: requester.avatar_url,
    requester_avatar_config: requester.avatar_config || null,
    target_name: target.name,
    target_university: target.university,
    target_major: target.major,
    target_avatar: target.avatar_url,
    target_avatar_config: target.avatar_config || null,
    offered_skill_name: offeredSkill.name,
    offered_skill_category: offeredSkill.category,
    wanted_skill_name: wantedSkill.name,
    wanted_skill_category: wantedSkill.category,
    requester_confirmed: Boolean(sr.requester_confirmed),
    target_confirmed: Boolean(sr.target_confirmed),
    has_reviewed: hasReviewed,
    my_role: sr.requester_id === currentUserId ? 'REQUESTER' : 'TARGET',
  };
}

function hydrateReviews(db, revieweeId) {
  return db.reviews
    .filter((r) => r.reviewee_id === revieweeId)
    .sort((a, b) => b.id - a.id)
    .map((r) => {
      const reviewer = db.users.find((u) => u.id === r.reviewer_id) || {};
      return {
        ...r,
        reviewer_name: reviewer.name,
        reviewer_university: reviewer.university,
        reviewer_avatar: reviewer.avatar_url,
      };
    });
}

function parseBody(options) {
  if (!options?.body) return {};
  try {
    return JSON.parse(options.body);
  } catch {
    return {};
  }
}

export async function handleDemoRequest(endpoint, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const [path, queryString = ''] = endpoint.split('?');
  const params = new URLSearchParams(queryString);
  const body = parseBody(options);
  const db = loadDb();

  // AUTH
  if (path === '/auth/login' && method === 'POST') {
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    if (!email || !password) {
      throw new Error('Email dan password wajib diisi.');
    }
    const found = db.users.find((u) => u.email.toLowerCase() === email);
    if (!found || found.password !== password) {
      throw new Error('Email atau password salah.');
    }
    return {
      success: true,
      message: 'Login berhasil.',
      token: `${DEMO_TOKEN_PREFIX}${found.id}`,
      user: getFullUserProfile(db, found.id),
    };
  }

  if (path === '/auth/register' && method === 'POST') {
    const { name, email, password, university, major, semester = 1, bio = '' } = body;
    if (!name || !email || !password || !university || !major) {
      throw new Error('Nama, email, password, universitas, dan jurusan wajib diisi.');
    }
    if (String(password).length < 6) {
      throw new Error('Password minimal 6 karakter.');
    }
    const normalizedEmail = String(email).trim().toLowerCase();
    if (db.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      throw new Error('Email sudah terdaftar. Silakan login.');
    }
    const seedName = encodeURIComponent(String(name).trim().split(' ')[0] || 'Student');
    const newUser = {
      id: nextId(db.users),
      name: String(name).trim(),
      email: normalizedEmail,
      password: String(password),
      university: String(university).trim(),
      major: String(major).trim(),
      semester: Math.max(1, Math.min(14, Number(semester) || 1)),
      bio: String(bio || '').trim(),
      avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${seedName}`,
      created_at: new Date().toISOString(),
    };
    db.users.push(newUser);
    saveDb(db);
    return {
      success: true,
      message: 'Registrasi berhasil! Selamat datang di Skill Swap.',
      token: `${DEMO_TOKEN_PREFIX}${newUser.id}`,
      user: getFullUserProfile(db, newUser.id),
    };
  }

  if (path === '/auth/me' && method === 'GET') {
    const user = requireUser(db);
    return { success: true, user: getFullUserProfile(db, user.id) };
  }

  if (path === '/auth/profile' && method === 'PUT') {
    const currentUser = requireUser(db);
    const { name, university, major, semester, bio, avatar_url } = body;
    if (!name || !university || !major) {
      throw new Error('Nama, universitas, dan jurusan wajib diisi.');
    }
    currentUser.name = String(name).trim();
    currentUser.university = String(university).trim();
    currentUser.major = String(major).trim();
    currentUser.semester = Math.max(1, Math.min(14, Number(semester) || 1));
    currentUser.bio = String(bio || '').trim();
    if (avatar_url && String(avatar_url).trim()) {
      currentUser.avatar_url = String(avatar_url).trim();
    }
    saveDb(db);
    return {
      success: true,
      message: 'Profil berhasil diperbarui.',
      user: getFullUserProfile(db, currentUser.id),
    };
  }

  // SKILLS
  if (path === '/skills' && method === 'GET') {
    const category = params.get('category');
    const q = (params.get('q') || '').trim().toLowerCase();
    let list = [...db.skills];
    if (category && category !== 'Semua') {
      list = list.filter((s) => s.category === category);
    }
    if (q) {
      list = list.filter((s) => s.name.toLowerCase().includes(q));
    }
    list.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
    return { success: true, skills: list };
  }

  if (path === '/skills/my' && method === 'GET') {
    const user = requireUser(db);
    const rows = getUserSkillsHydrated(db, user.id);
    return {
      success: true,
      offered: rows.filter((r) => r.type === 'OFFERED'),
      wanted: rows.filter((r) => r.type === 'WANTED'),
    };
  }

  if (path === '/skills/my' && method === 'POST') {
    const user = requireUser(db);
    const {
      skill_id,
      skill_name,
      category = 'Teknologi',
      type,
      proficiency_level = 'Intermediate',
    } = body;

    if (!type || !['OFFERED', 'WANTED'].includes(type)) {
      throw new Error('Tipe keahlian harus OFFERED atau WANTED.');
    }
    const allowedLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
    const level = allowedLevels.includes(proficiency_level) ? proficiency_level : 'Intermediate';

    let targetSkillId = skill_id ? Number(skill_id) : null;
    if (!targetSkillId) {
      if (!skill_name || !String(skill_name).trim()) {
        throw new Error('Pilih skill yang tersedia atau masukkan nama skill baru.');
      }
      const cleanName = String(skill_name).trim();
      const existingSkill = db.skills.find((s) => s.name.toLowerCase() === cleanName.toLowerCase());
      if (existingSkill) {
        targetSkillId = existingSkill.id;
      } else {
        const createdSkill = {
          id: nextId(db.skills),
          name: cleanName,
          category: String(category || 'Lainnya').trim(),
        };
        db.skills.push(createdSkill);
        targetSkillId = createdSkill.id;
      }
    }

    const dup = db.user_skills.some(
      (us) => us.user_id === user.id && us.skill_id === targetSkillId && us.type === type
    );
    if (dup) {
      throw new Error(`Skill ini sudah terdaftar pada daftar ${type}.`);
    }

    const newUserSkill = {
      id: nextId(db.user_skills),
      user_id: user.id,
      skill_id: targetSkillId,
      type,
      proficiency_level: level,
    };
    db.user_skills.push(newUserSkill);
    saveDb(db);

    const skillObj = db.skills.find((s) => s.id === targetSkillId);
    return {
      success: true,
      message: 'Keahlian berhasil ditambahkan.',
      skill: {
        user_skill_id: newUserSkill.id,
        type,
        proficiency_level: level,
        skill_id: skillObj.id,
        name: skillObj.name,
        category: skillObj.category,
      },
    };
  }

  const skillUpdateMatch = path.match(/^\/skills\/my\/(\d+)$/);
  if (skillUpdateMatch && method === 'PUT') {
    const user = requireUser(db);
    const id = Number(skillUpdateMatch[1]);
    const allowedLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
    if (!allowedLevels.includes(body.proficiency_level)) {
      throw new Error('Level keahlian tidak valid.');
    }
    const target = db.user_skills.find((us) => us.id === id && us.user_id === user.id);
    if (!target) {
      throw new Error('Keahlian tidak ditemukan.');
    }
    target.proficiency_level = body.proficiency_level;
    saveDb(db);
    return { success: true, message: 'Level keahlian berhasil diperbarui.' };
  }

  if (skillUpdateMatch && method === 'DELETE') {
    const user = requireUser(db);
    const id = Number(skillUpdateMatch[1]);
    const idx = db.user_skills.findIndex((us) => us.id === id && us.user_id === user.id);
    if (idx === -1) {
      throw new Error('Keahlian tidak ditemukan.');
    }
    db.user_skills.splice(idx, 1);
    saveDb(db);
    return { success: true, message: 'Keahlian berhasil dihapus.' };
  }

  // MATCHES
  if (path === '/matches/recommendations' && method === 'GET') {
    const user = requireUser(db);
    const allMy = getUserSkillsHydrated(db, user.id);
    const mySkills = {
      offered: allMy.filter((s) => s.type === 'OFFERED'),
      wanted: allMy.filter((s) => s.type === 'WANTED'),
    };
    const partners = getAllPartnersWithSkills(db, user.id);

    const evaluated = partners
      .map((p) => computeBidirectionalMatch(mySkills, p))
      .filter((p) => p.match_score > 0)
      .sort((a, b) => {
        if (a.is_mutual_match !== b.is_mutual_match) return a.is_mutual_match ? -1 : 1;
        const totalA = a.match_details.skills_they_teach_me.length + a.match_details.skills_i_teach_them.length;
        const totalB = b.match_details.skills_they_teach_me.length + b.match_details.skills_i_teach_them.length;
        if (totalB !== totalA) return totalB - totalA;
        return b.avg_rating - a.avg_rating;
      });

    return {
      success: true,
      my_skills_summary: {
        offered_count: mySkills.offered.length,
        wanted_count: mySkills.wanted.length,
      },
      mutual_count: evaluated.filter((p) => p.is_mutual_match).length,
      recommendations: evaluated,
    };
  }

  if (path === '/matches/explore' && method === 'GET') {
    const q = (params.get('q') || '').trim().toLowerCase();
    const category = params.get('category') || 'Semua';
    const onlyMutual = params.get('onlyMutual') === 'true';
    const currentUserId = getCurrentUserId();

    const partners = getAllPartnersWithSkills(db, currentUserId);
    let mySkills = { offered: [], wanted: [] };
    if (currentUserId) {
      const allMy = getUserSkillsHydrated(db, currentUserId);
      mySkills = {
        offered: allMy.filter((s) => s.type === 'OFFERED'),
        wanted: allMy.filter((s) => s.type === 'WANTED'),
      };
    }

    let results = partners.map((partner) =>
      currentUserId
        ? computeBidirectionalMatch(mySkills, partner)
        : {
            ...partner,
            is_mutual_match: false,
            match_score: 0,
            match_details: { skills_they_teach_me: [], skills_i_teach_them: [] },
          }
    );

    if (q) {
      results = results.filter((p) => {
        const inProfile =
          p.name.toLowerCase().includes(q) ||
          p.university.toLowerCase().includes(q) ||
          p.major.toLowerCase().includes(q) ||
          (p.bio && p.bio.toLowerCase().includes(q));
        const inSkills =
          p.offered_skills.some((s) => s.name.toLowerCase().includes(q)) ||
          p.wanted_skills.some((s) => s.name.toLowerCase().includes(q));
        return inProfile || inSkills;
      });
    }

    if (category && category !== 'Semua') {
      results = results.filter(
        (p) =>
          p.offered_skills.some((s) => s.category === category) ||
          p.wanted_skills.some((s) => s.category === category)
      );
    }

    if (onlyMutual) {
      results = results.filter((p) => p.is_mutual_match);
    }

    results.sort((a, b) => {
      if (a.is_mutual_match !== b.is_mutual_match) return a.is_mutual_match ? -1 : 1;
      if (b.match_score !== a.match_score) return b.match_score - a.match_score;
      return b.avg_rating - a.avg_rating;
    });

    return { success: true, total: results.length, partners: results };
  }

  const partnerDetailMatch = path.match(/^\/matches\/users\/(\d+)$/);
  if (partnerDetailMatch && method === 'GET') {
    const targetId = Number(partnerDetailMatch[1]);
    const currentUserId = getCurrentUserId();
    const partners = getAllPartnersWithSkills(db, null);
    const partner = partners.find((p) => p.id === targetId);
    if (!partner) {
      throw new Error('Partner tidak ditemukan.');
    }

    let enriched = {
      ...partner,
      is_mutual_match: false,
      match_score: 0,
      match_details: { skills_they_teach_me: [], skills_i_teach_them: [] },
    };

    if (currentUserId && currentUserId !== targetId) {
      const allMy = getUserSkillsHydrated(db, currentUserId);
      enriched = computeBidirectionalMatch(
        {
          offered: allMy.filter((s) => s.type === 'OFFERED'),
          wanted: allMy.filter((s) => s.type === 'WANTED'),
        },
        partner
      );
    }

    return {
      success: true,
      partner: enriched,
      reviews: hydrateReviews(db, targetId),
    };
  }

  // SWAPS
  if (path === '/swaps' && method === 'GET') {
    const user = requireUser(db);
    const swaps = db.swap_requests
      .filter((sr) => sr.requester_id === user.id || sr.target_id === user.id)
      .sort((a, b) => b.id - a.id)
      .map((sr) => hydrateSwap(db, sr, user.id));
    return { success: true, swaps };
  }

  if (path === '/swaps' && method === 'POST') {
    const user = requireUser(db);
    const { target_id, offered_skill_id, wanted_skill_id, message = '', schedule_note = '' } = body;
    if (!target_id || !offered_skill_id || !wanted_skill_id) {
      throw new Error('Partner tujuan, skill yang ditawarkan, dan skill yang dicari wajib dipilih.');
    }
    if (Number(target_id) === user.id) {
      throw new Error('Tidak dapat mengajukan pertukaran dengan diri sendiri.');
    }
    if (!db.users.some((u) => u.id === Number(target_id))) {
      throw new Error('Partner tujuan tidak ditemukan.');
    }
    const dup = db.swap_requests.some(
      (sr) =>
        ((sr.requester_id === user.id && sr.target_id === Number(target_id)) ||
          (sr.requester_id === Number(target_id) && sr.target_id === user.id)) &&
        sr.offered_skill_id === Number(offered_skill_id) &&
        sr.wanted_skill_id === Number(wanted_skill_id) &&
        ['PENDING', 'ACCEPTED'].includes(sr.status)
    );
    if (dup) {
      throw new Error('Permintaan pertukaran aktif untuk kombinasi skill ini sudah ada.');
    }

    const now = new Date().toISOString();
    const created = {
      id: nextId(db.swap_requests),
      requester_id: user.id,
      target_id: Number(target_id),
      offered_skill_id: Number(offered_skill_id),
      wanted_skill_id: Number(wanted_skill_id),
      message: String(message || '').trim(),
      schedule_note: String(schedule_note || '').trim() || null,
      status: 'PENDING',
      requester_confirmed: false,
      target_confirmed: false,
      created_at: now,
      updated_at: now,
    };
    db.swap_requests.push(created);
    saveDb(db);
    return {
      success: true,
      message: 'Permintaan pertukaran berhasil dikirim!',
      swap: hydrateSwap(db, created, user.id),
    };
  }

  const swapRespondMatch = path.match(/^\/swaps\/(\d+)\/respond$/);
  if (swapRespondMatch && method === 'PATCH') {
    const user = requireUser(db);
    const swapId = Number(swapRespondMatch[1]);
    const normalized = String(body.action || '').toUpperCase();
    if (!['ACCEPT', 'ACCEPTED', 'REJECT', 'REJECTED'].includes(normalized)) {
      throw new Error('Aksi harus ACCEPT atau REJECT.');
    }
    const swap = db.swap_requests.find((sr) => sr.id === swapId);
    if (!swap) throw new Error('Permintaan pertukaran tidak ditemukan.');
    if (swap.target_id !== user.id) {
      throw new Error('Hanya penerima permintaan yang dapat menerima atau menolak pertukaran ini.');
    }
    if (swap.status !== 'PENDING') {
      throw new Error(`Permintaan sudah berstatus ${swap.status}.`);
    }
    const newStatus = normalized.startsWith('ACCEPT') ? 'ACCEPTED' : 'REJECTED';
    swap.status = newStatus;
    swap.updated_at = new Date().toISOString();
    saveDb(db);
    return {
      success: true,
      message:
        newStatus === 'ACCEPTED'
          ? 'Pertukaran diterima! Sesi kini aktif.'
          : 'Permintaan pertukaran ditolak.',
      swap: hydrateSwap(db, swap, user.id),
    };
  }

  const swapCancelMatch = path.match(/^\/swaps\/(\d+)\/cancel$/);
  if (swapCancelMatch && method === 'PATCH') {
    const user = requireUser(db);
    const swapId = Number(swapCancelMatch[1]);
    const swap = db.swap_requests.find((sr) => sr.id === swapId);
    if (!swap) throw new Error('Permintaan pertukaran tidak ditemukan.');
    if (swap.requester_id !== user.id) {
      throw new Error('Hanya pengaju permintaan yang dapat membatalkan.');
    }
    if (swap.status !== 'PENDING') {
      throw new Error('Hanya permintaan berstatus PENDING yang dapat dibatalkan.');
    }
    swap.status = 'CANCELLED';
    swap.updated_at = new Date().toISOString();
    saveDb(db);
    return { success: true, message: 'Permintaan pertukaran dibatalkan.' };
  }

  const swapCompleteMatch = path.match(/^\/swaps\/(\d+)\/complete$/);
  if (swapCompleteMatch && method === 'PATCH') {
    const user = requireUser(db);
    const swapId = Number(swapCompleteMatch[1]);
    const swap = db.swap_requests.find((sr) => sr.id === swapId);
    if (!swap) throw new Error('Sesi pertukaran tidak ditemukan.');
    const isRequester = swap.requester_id === user.id;
    const isTarget = swap.target_id === user.id;
    if (!isRequester && !isTarget) {
      throw new Error('Anda bukan peserta dalam sesi pertukaran ini.');
    }
    if (swap.status !== 'ACCEPTED') {
      throw new Error('Hanya sesi aktif (ACCEPTED) yang dapat dikonfirmasi selesai.');
    }
    if (isRequester) swap.requester_confirmed = true;
    if (isTarget) swap.target_confirmed = true;
    swap.status = 'COMPLETED';
    swap.updated_at = new Date().toISOString();
    saveDb(db);
    return {
      success: true,
      message: 'Sesi pertukaran dikonfirmasi selesai! Sekarang kamu dapat memberikan rating & ulasan.',
      swap: hydrateSwap(db, swap, user.id),
    };
  }

  // REVIEWS
  if (path === '/reviews' && method === 'POST') {
    const user = requireUser(db);
    const { swap_request_id, rating, comment = '' } = body;
    const parsedRating = Number(rating);
    if (!swap_request_id || !Number.isInteger(parsedRating) || parsedRating < 1 || parsedRating > 5) {
      throw new Error('ID sesi dan rating bintang (1 sampai 5) wajib valid.');
    }
    const swap = db.swap_requests.find((sr) => sr.id === Number(swap_request_id));
    if (!swap) throw new Error('Sesi pertukaran tidak ditemukan.');
    if (swap.requester_id !== user.id && swap.target_id !== user.id) {
      throw new Error('Anda tidak memiliki akses untuk mengulas sesi ini.');
    }
    if (swap.status !== 'COMPLETED') {
      throw new Error('Rating hanya dapat diberikan setelah sesi selesai (COMPLETED).');
    }
    if (
      db.reviews.some(
        (r) => r.swap_request_id === Number(swap_request_id) && r.reviewer_id === user.id
      )
    ) {
      throw new Error('Anda sudah memberikan ulasan untuk sesi pertukaran ini.');
    }

    const revieweeId = swap.requester_id === user.id ? swap.target_id : swap.requester_id;
    const created = {
      id: nextId(db.reviews),
      swap_request_id: Number(swap_request_id),
      reviewer_id: user.id,
      reviewee_id: revieweeId,
      rating: parsedRating,
      comment: String(comment || '').trim(),
      created_at: new Date().toISOString(),
    };
    db.reviews.push(created);
    saveDb(db);

    return {
      success: true,
      message: 'Terima kasih! Rating dan ulasanmu berhasil dikirim.',
      review: {
        ...created,
        reviewer_name: user.name,
        reviewer_university: user.university,
        reviewer_avatar: user.avatar_url,
      },
    };
  }

  if (path === '/reviews/my' && method === 'GET') {
    const user = requireUser(db);
    const reviews = hydrateReviews(db, user.id);
    const avgRating =
      reviews.length > 0
        ? Number((reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length).toFixed(1))
        : 0;
    return {
      success: true,
      avg_rating: avgRating,
      total_reviews: reviews.length,
      reviews,
    };
  }

  const userReviewsMatch = path.match(/^\/reviews\/user\/(\d+)$/);
  if (userReviewsMatch && method === 'GET') {
    const targetId = Number(userReviewsMatch[1]);
    const reviews = hydrateReviews(db, targetId);
    const avgRating =
      reviews.length > 0
        ? Number((reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length).toFixed(1))
        : 0;
    return {
      success: true,
      avg_rating: avgRating,
      total_reviews: reviews.length,
      reviews,
    };
  }

  if (path === '/users/avatar' && method === 'PUT') {
    const currentUser = requireUser(db);
    const config = body && (body.avatar_config || body);
    const keys = ['skin', 'expression', 'hair', 'outfit', 'accessory'];
    if (!config || typeof config !== 'object' || keys.some((k) => typeof config[k] !== 'string')) {
      throw new Error('Konfigurasi avatar tidak valid.');
    }
    currentUser.avatar_config = {
      skin: config.skin,
      expression: config.expression,
      hair: config.hair,
      outfit: config.outfit,
      accessory: config.accessory,
      frame: typeof config.frame === 'string' ? config.frame : 'frame_basic',
    };
    saveDb(db);
    const updatedUser = getFullUserProfile(db, currentUser.id);
    return {
      success: true,
      message: 'Penampilan avatar berhasil disimpan.',
      avatar_config: updatedUser.avatar_config,
      user: updatedUser,
    };
  }

  throw new Error('Endpoint API tidak ditemukan.');
}
