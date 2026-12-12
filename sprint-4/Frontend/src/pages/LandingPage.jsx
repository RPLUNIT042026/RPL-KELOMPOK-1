import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  Languages,
  Palette,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AvatarCharacter from '../components/AvatarCharacter';
import NeoBadge from '../components/ui/NeoBadge';
import NeoButton from '../components/ui/NeoButton';
import NeoCard from '../components/ui/NeoCard';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Daftarkan Keahlianmu',
    desc: 'Cantumkan skill yang kamu kuasai (OFFERED) dan skill yang ingin kamu pelajari (WANTED).',
    icon: BookOpen,
    cardColor: 'mint',
    iconBg: 'bg-neo-mint',
  },
  {
    step: '02',
    title: 'Temukan 100% Mutual Match',
    desc: 'Algoritma Bidirectional Matching mencocokkan dua mahasiswa yang saling membutuhkan keahlian satu sama lain.',
    icon: Sparkles,
    cardColor: 'yellow',
    iconBg: 'bg-neo-yellow',
  },
  {
    step: '03',
    title: 'Belajar & Beri Rating',
    desc: 'Ajukan jadwal barter, selesaikan sesi belajar, dan bangun reputasi lewat ulasan bintang 1-5 serta buka avatar langka!',
    icon: Award,
    cardColor: 'primary',
    iconBg: 'bg-neo-primary text-white',
  },
];

const CATEGORIES = [
  { name: 'Teknologi & Coding', count: 'React, Node.js, Python, SQL', icon: Code2, color: 'sky' },
  { name: 'Desain & Kreatif', count: 'Figma, UI/UX, Illustrator, Video', icon: Palette, color: 'coral' },
  { name: 'Bahasa & Komunikasi', count: 'IELTS/TOEFL, Public Speaking', icon: Languages, color: 'mint' },
  { name: 'Bisnis & Akademik', count: 'Pitch Deck, Copywriting, Excel', icon: TrendingUp, color: 'yellow' },
];

const ALYA_PREVIEW_CONFIG = {
  skin: 'skin-light',
  expression: 'expr-wink',
  hair: 'hair-spike-blue',
  outfit: 'outfit-hoodie-tech',
  accessory: 'acc-round-glasses',
  frame: 'frame_gold',
};

const BIMA_PREVIEW_CONFIG = {
  skin: 'skin-tan',
  expression: 'expr-grin',
  hair: 'hair-wave',
  outfit: 'outfit-creator',
  accessory: 'acc-beret',
  frame: 'frame_mint',
};

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6 space-y-6"
            >
              <NeoBadge color="yellow" className="text-xs px-3.5 py-1">
                <Users className="w-3.5 h-3.5" />
                Platform Barter Keahlian Antarmahasiswa Indonesia
              </NeoBadge>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-neo-ink leading-[1.1]">
                Tukar Keahlian,{' '}
                <span className="inline-block px-2.5 py-0.5 rounded-xl bg-neo-primary text-white border-2 border-neo-ink shadow-neo-sm -rotate-1">
                  Kuasai Skill Baru
                </span>{' '}
                Tanpa Biaya.
              </h1>

              <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed max-w-xl">
                Kamu jago React tapi ingin belajar Figma atau IELTS? Temukan mahasiswa dari
                berbagai kampus yang saling cocok secara dua arah dengan sistem{' '}
                <span className="font-extrabold text-neo-ink underline decoration-neo-mint decoration-4">
                  Bidirectional Skill Matching
                </span>
                .
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link to={isAuthenticated ? '/dashboard' : '/auth?mode=register'}>
                  <NeoButton variant="primary" size="lg">
                    {isAuthenticated ? 'Buka Dashboard Match' : 'Mulai Barter Sekarang'}
                    <ArrowRight className="w-4 h-4" />
                  </NeoButton>
                </Link>
                <Link to="/explore">
                  <NeoButton variant="secondary" size="lg">
                    <Compass className="w-4 h-4 text-neo-primary" />
                    Eksplorasi Partner
                  </NeoButton>
                </Link>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3 text-xs font-extrabold text-neo-ink">
                <NeoBadge color="mint">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  100% Gratis (Rp 0)
                </NeoBadge>
                <NeoBadge color="sky">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Matching Dua Arah
                </NeoBadge>
                <NeoBadge color="white">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Rating Terverifikasi
                </NeoBadge>
              </div>
            </motion.div>

            {/* Interactive Preview Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <NeoCard color="white" hoverable={false} className="p-6 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                    Contoh Hasil Bidirectional Match
                  </span>
                  <NeoBadge color="mint">
                    <Sparkles className="w-3.5 h-3.5" />
                    100% Mutual Match
                  </NeoBadge>
                </div>

                {/* Two Students Exchange Visual */}
                <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center">
                  {/* Student A */}
                  <div className="sm:col-span-5 p-4 rounded-2xl bg-violet-100 border-2 border-neo-ink shadow-neo-sm">
                    <div className="flex items-center gap-2.5 mb-3">
                      <AvatarCharacter config={ALYA_PREVIEW_CONFIG} size="sm" animate />
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-neo-ink truncate">Alya Putri</p>
                        <p className="text-[11px] font-semibold text-slate-600 truncate">
                          Ilmu Komputer • UI
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase text-slate-600">
                          Menawarkan
                        </span>
                        <p className="mt-0.5 px-2.5 py-1 rounded-lg bg-white text-neo-ink font-bold border-2 border-neo-ink">
                          React.js (Advanced)
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase text-slate-600">
                          Mencari
                        </span>
                        <p className="mt-0.5 px-2.5 py-1 rounded-lg bg-neo-yellow text-neo-ink font-bold border-2 border-neo-ink">
                          Figma Prototyping
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Swap Icon */}
                  <div className="sm:col-span-1 flex justify-center">
                    <div className="w-10 h-10 rounded-full bg-neo-mint border-2 border-neo-ink shadow-neo-sm text-neo-ink flex items-center justify-center">
                      <ArrowLeftRight className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Student B */}
                  <div className="sm:col-span-5 p-4 rounded-2xl bg-emerald-100 border-2 border-neo-ink shadow-neo-sm">
                    <div className="flex items-center gap-2.5 mb-3">
                      <AvatarCharacter config={BIMA_PREVIEW_CONFIG} size="sm" animate />
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-neo-ink truncate">Bima Pratama</p>
                        <p className="text-[11px] font-semibold text-slate-600 truncate">
                          DKV • ITB
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase text-slate-600">
                          Menawarkan
                        </span>
                        <p className="mt-0.5 px-2.5 py-1 rounded-lg bg-white text-neo-ink font-bold border-2 border-neo-ink">
                          Figma Prototyping (Expert)
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase text-slate-600">
                          Mencari
                        </span>
                        <p className="mt-0.5 px-2.5 py-1 rounded-lg bg-neo-sky text-neo-ink font-bold border-2 border-neo-ink">
                          React.js
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Review snippet */}
                <div className="p-3.5 rounded-2xl bg-[#FEF3C7] border-2 border-neo-ink flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs font-bold text-neo-ink">
                    <Star className="w-4 h-4 fill-neo-yellow text-neo-ink shrink-0" />
                    <span>
                      &ldquo;Sesi barter 90 menit yang super efektif — langsung paham Auto-Layout
                      &amp; React Hooks!&rdquo;
                    </span>
                  </div>
                  <NeoBadge color="white" className="shrink-0">
                    5.0 ★
                  </NeoBadge>
                </div>
              </NeoCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 border-t-2 border-neo-ink bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <NeoBadge color="primary">Cara Kerja</NeoBadge>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-neo-ink">
              3 Langkah Sederhana Mulai Barter Keahlian
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <NeoCard color={item.cardColor} className="h-full p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-12 h-12 rounded-xl border-2 border-neo-ink shadow-neo-sm flex items-center justify-center ${item.iconBg}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white border-2 border-neo-ink text-sm font-extrabold text-neo-ink shadow-neo-sm">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-neo-ink mb-2">{item.title}</h3>
                    <p className="text-sm font-medium text-slate-700 leading-relaxed">{item.desc}</p>
                  </NeoCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 border-t-2 border-neo-ink bg-neo-bg/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <NeoBadge color="mint">Ragam Keahlian Kampus</NeoBadge>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-neo-ink">
                Kategori Skill Populer di SkillSwap
              </h2>
            </div>
            <Link to="/explore">
              <NeoButton variant="yellow" size="sm">
                Lihat semua partner <ArrowRight className="w-4 h-4" />
              </NeoButton>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <NeoCard key={cat.name} color={cat.color} className="p-5">
                  <div className="w-11 h-11 rounded-xl bg-white border-2 border-neo-ink shadow-neo-sm text-neo-ink flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-neo-ink">{cat.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-slate-700">{cat.count}</p>
                </NeoCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-neo-ink bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold text-slate-700">
          <div className="flex items-center gap-2 text-neo-ink">
            <span className="w-7 h-7 rounded-lg bg-neo-primary text-white border-2 border-neo-ink flex items-center justify-center">
              <ArrowLeftRight className="w-3.5 h-3.5" />
            </span>
            SkillSwap — Platform Barter Keahlian Antarmahasiswa
          </div>
          <p>Dibangun dengan React, Tailwind CSS, Express.js, JWT &amp; MySQL.</p>
        </div>
      </footer>
    </div>
  );
}
