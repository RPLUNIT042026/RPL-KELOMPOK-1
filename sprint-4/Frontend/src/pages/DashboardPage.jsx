import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowRight,
  Compass,
  Inbox,
  PlusCircle,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { matchesAPI, swapsAPI } from '../services/api';
import PartnerCard from '../components/PartnerCard';
import SwapProposalModal from '../components/SwapProposalModal';
import PartnerDetailModal from '../components/PartnerDetailModal';
import AvatarCharacter from '../components/AvatarCharacter';
import NeoBadge from '../components/ui/NeoBadge';
import NeoButton from '../components/ui/NeoButton';
import NeoCard from '../components/ui/NeoCard';

export default function DashboardPage() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [recommendations, setRecommendations] = useState([]);
  const [swaps, setSwaps] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedPartner, setSelectedPartner] = useState(null);
  const [swapModalOpen, setSwapModalOpen] = useState(false);
  const [detailPartnerId, setDetailPartnerId] = useState(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const [recRes, swapRes] = await Promise.all([
        matchesAPI.getRecommendations(),
        swapsAPI.list(),
      ]);
      setRecommendations(recRes.recommendations || []);
      setSwaps(swapRes.swaps || []);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const mutualMatches = recommendations.filter((r) => r.is_mutual_match);
  const partialMatches = recommendations.filter((r) => !r.is_mutual_match);
  const incomingPending = swaps.filter(
    (s) => s.status === 'PENDING' && s.my_role === 'TARGET'
  ).length;
  const activeSessions = swaps.filter((s) => s.status === 'ACCEPTED').length;

  const hasSkills =
    (user?.offered_skills?.length || 0) > 0 && (user?.wanted_skills?.length || 0) > 0;

  const openSwapModal = (partner) => {
    setSelectedPartner(partner);
    setSwapModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 space-y-8">
      {/* Welcome Banner */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <NeoCard
          color="white"
          hoverable={false}
          className="p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <div className="flex items-center gap-4">
            <Link to="/profile" className="shrink-0 hidden sm:block">
              <AvatarCharacter config={user?.avatar_config} size="md" animate />
            </Link>
            <div>
              <NeoBadge color="primary" className="mb-2.5">
                <Zap className="w-3.5 h-3.5" />
                Bidirectional Skill Matching Engine
              </NeoBadge>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-neo-ink">
                Halo, {user?.name?.split(' ')[0]}! Siap Barter Ilmu Hari Ini?
              </h1>
              <p className="text-sm font-semibold text-slate-600 mt-1">
                {user?.university} • {user?.major} (Semester {user?.semester})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/profile">
              <NeoButton variant="secondary" size="sm">
                <PlusCircle className="w-4 h-4 text-neo-primary" />
                Kelola Skill Saya
              </NeoButton>
            </Link>
            <Link to="/explore">
              <NeoButton variant="primary" size="sm">
                <Compass className="w-4 h-4" />
                Eksplorasi Partner
              </NeoButton>
            </Link>
          </div>
        </NeoCard>
      </motion.div>

      {/* Skill Setup Alert if incomplete */}
      {!hasSkills && (
        <NeoCard
          color="yellow"
          hoverable={false}
          className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <p className="text-sm text-neo-ink font-semibold">
            Lengkapi daftar <strong>Keahlian Ditawarkan (OFFERED)</strong> dan{' '}
            <strong>Keahlian Dicari (WANTED)</strong> agar sistem dapat menemukan{' '}
            <span className="font-extrabold underline">100% Mutual Match</span> untukmu!
          </p>
          <Link to="/profile" className="shrink-0">
            <NeoButton variant="secondary" size="sm">
              Atur Keahlian Sekarang
            </NeoButton>
          </Link>
        </NeoCard>
      )}

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <NeoCard color="mint" className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-neo-ink">100% Mutual Match</span>
            <span className="w-9 h-9 rounded-xl bg-white border-2 border-neo-ink text-neo-ink flex items-center justify-center shadow-neo-sm">
              <Sparkles className="w-4 h-4" />
            </span>
          </div>
          <p className="mt-2.5 text-3xl font-extrabold text-neo-ink">{mutualMatches.length}</p>
          <p className="text-[11px] text-slate-700 font-bold mt-0.5">Cocok dua arah</p>
        </NeoCard>

        <Link to="/swaps?tab=incoming" className="block">
          <NeoCard color="primary" className="p-5 h-full">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-neo-ink">Permintaan Masuk</span>
              <span className="w-9 h-9 rounded-xl bg-white border-2 border-neo-ink text-neo-ink flex items-center justify-center shadow-neo-sm">
                <Inbox className="w-4 h-4" />
              </span>
            </div>
            <p className="mt-2.5 text-3xl font-extrabold text-neo-ink">{incomingPending}</p>
            <p className="text-[11px] text-slate-700 font-bold mt-0.5">Menunggu responmu</p>
          </NeoCard>
        </Link>

        <Link to="/swaps?tab=active" className="block">
          <NeoCard color="sky" className="p-5 h-full">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-neo-ink">Sesi Aktif</span>
              <span className="w-9 h-9 rounded-xl bg-white border-2 border-neo-ink text-neo-ink flex items-center justify-center shadow-neo-sm">
                <ArrowLeftRight className="w-4 h-4" />
              </span>
            </div>
            <p className="mt-2.5 text-3xl font-extrabold text-neo-ink">{activeSessions}</p>
            <p className="text-[11px] text-slate-700 font-bold mt-0.5">Sedang berlangsung</p>
          </NeoCard>
        </Link>

        <NeoCard color="yellow" className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-neo-ink">Rating Reputasi</span>
            <span className="w-9 h-9 rounded-xl bg-white border-2 border-neo-ink text-neo-ink flex items-center justify-center shadow-neo-sm">
              <Star className="w-4 h-4 fill-neo-yellow text-neo-ink" />
            </span>
          </div>
          <p className="mt-2.5 text-3xl font-extrabold text-neo-ink">
            {user?.avg_rating > 0 ? user.avg_rating : '—'}
          </p>
          <p className="text-[11px] text-slate-700 font-bold mt-0.5">
            Dari {user?.review_count || 0} ulasan mahasiswa
          </p>
        </NeoCard>
      </div>

      {/* Section: 100% Mutual Match Recommendations */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-neo-ink flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-neo-mint border-2 border-neo-ink shadow-neo-sm text-neo-ink">
                <Sparkles className="w-4 h-4" />
              </span>
              Rekomendasi 100% Mutual Match
            </h2>
            <p className="text-xs font-medium text-slate-600 mt-0.5">
              Partner yang keahliannya kamu cari sekaligus membutuhkan keahlian yang kamu kuasai.
            </p>
          </div>
          <Link to="/explore">
            <NeoButton variant="secondary" size="sm">
              Cari partner lainnya <ArrowRight className="w-3.5 h-3.5" />
            </NeoButton>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-72 rounded-2xl bg-white border-2 border-neo-ink animate-pulse p-5"
              />
            ))}
          </div>
        ) : mutualMatches.length === 0 ? (
          <NeoCard color="white" hoverable={false} className="p-10 text-center">
            <Sparkles className="w-10 h-10 text-neo-primary mx-auto mb-3" />
            <h3 className="text-base font-extrabold text-neo-ink">
              Belum ada 100% Mutual Match ditemukan
            </h3>
            <p className="text-xs font-medium text-slate-600 max-w-md mx-auto mt-1 mb-4">
              Tambahkan lebih banyak keahlian di profilmu atau jelajahi semua mahasiswa di halaman
              Eksplorasi Partner.
            </p>
            <Link to="/explore">
              <NeoButton variant="primary" size="sm">
                Eksplorasi Semua Partner
              </NeoButton>
            </Link>
          </NeoCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {mutualMatches.map((partner, idx) => (
              <PartnerCard
                key={partner.id}
                partner={partner}
                index={idx}
                onProposeSwap={openSwapModal}
                onViewDetail={(p) => setDetailPartnerId(p.id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Section: Partial Matches */}
      {partialMatches.length > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-extrabold text-neo-ink">
              Rekomendasi Potensial Lainnya
            </h2>
            <p className="text-xs font-medium text-slate-600 mt-0.5">
              Mahasiswa yang memiliki kecocokan satu arah dengan daftar keahlianmu.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {partialMatches.map((partner, idx) => (
              <PartnerCard
                key={partner.id}
                partner={partner}
                index={idx}
                onProposeSwap={openSwapModal}
                onViewDetail={(p) => setDetailPartnerId(p.id)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Modals */}
      <SwapProposalModal
        partner={selectedPartner}
        isOpen={swapModalOpen}
        onClose={() => setSwapModalOpen(false)}
        onSuccess={loadDashboard}
      />

      <PartnerDetailModal
        partnerId={detailPartnerId}
        isOpen={Boolean(detailPartnerId)}
        onClose={() => setDetailPartnerId(null)}
        onProposeSwap={openSwapModal}
      />
    </div>
  );
}
