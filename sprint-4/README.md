# Skill Swap — Platform Barter Keahlian Antarmahasiswa (Sprint 3)

Platform barter keahlian (*peer-to-peer skill exchange*) antarmahasiswa dengan algoritma **Bidirectional Skill Matching**, autentikasi JWT, manajemen sesi pertukaran, dan sistem rating bintang 1–5.

## Struktur Folder
```
├── Database/
│   ├── schema.sql      # Skema MySQL (users, skills, user_skills, swap_requests, reviews)
│   └── seed.sql        # Data dummy mahasiswa, skill, permintaan swap, dan ulasan
├── Backend/
│   ├── config/db.js
│   ├── middleware/authMiddleware.js
│   ├── routes/         # auth, skills, matches, swaps, reviews
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── Frontend/
    ├── src/
    │   ├── components/ # Navbar, PartnerCard, SwapProposalModal, RatingModal, PartnerDetailModal
    │   ├── context/    # AuthContext, ToastContext
    │   ├── pages/      # Landing, Auth, Dashboard, Explore, Swaps, Profile
    │   └── services/   # api.js
    ├── package.json
    └── vite.config.js
```

## Cara Menjalankan

### 1. Database (MySQL)
Jalankan kedua file SQL di MySQL:
```sql
SOURCE Database/schema.sql;
SOURCE Database/seed.sql;
```
Semua akun dummy menggunakan password: `password123` (contoh: `alya@ui.ac.id`, `bima@itb.ac.id`, `citra@ugm.ac.id`).

### 2. Backend (Node.js + Express)
```bash
cd Backend
npm install
# Sesuaikan konfigurasi DB_HOST, DB_USER, DB_PASSWORD di .env
npm run dev
```
Server berjalan di `http://localhost:5000`.

### 3. Frontend (React + Vite + Tailwind CSS)
```bash
cd Frontend
npm install
npm run dev
```
Aplikasi web berjalan di `http://localhost:5173`.
