import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, Sparkles, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { matchesAPI } from '../services/api';
import PartnerCard from '../components/PartnerCard';
import SwapProposalModal from '../components/SwapProposalModal';
import PartnerDetailModal from '../components/PartnerDetailModal';
import NeoBadge from '../components/ui/NeoBadge';
import NeoButton from '../components/ui/NeoButton';
import NeoCard from '../components/ui/NeoCard';

const CATEGORIES = [
  'Semua',
  'Teknologi',
  'Desain',
  'Bahasa & Komunikasi',
  'Bisnis',
  'Akademik',
];

export default function ExplorePage() {
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [onlyMutual, setOnlyMutual] = useState(false);

  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedPartner, setSelectedPartner] = useState(null);
  const [swapModalOpen, setSwapModalOpen] = useState(false);
  const [detailPartnerId, setDetailPartnerId] = useState(null);

  const fetchPartners = useCallback(async () => {
    setLoading(true);
    try {
      const res = await matchesAPI.explore({
        q: query,
        category,
        onlyMutual: onlyMutual ? 'true' : 'false',
      });
      setPartners(res.partners || []);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [query, category, onlyMutual, showToast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPartners();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchPartners]);

  const handleProposeSwap = (partner) => {
    if (!isAuthenticated) {
      showToast('Silakan masuk terlebih dahulu untuk mengajukan pertukaran.', 'info');
      navigate('/auth?mode=login');
      return;
    }
    setSelectedPartner(partner);
    setSwapModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neo-ink">
            Eksplorasi Partner Mahasiswa
          </h1>
          <p className="text-sm font-medium text-slate-600 mt-1">
            Cari partner belajar lintas kampus berdasarkan keahlian, jurusan, atau kecocokan
            dua arah.
          </p>
        </div>
        <NeoBadge color="sky" className="text-xs px-3.5 py-1.5 self-start md:self-auto">
          <Users className="w-4 h-4" />
          Menampilkan <span className="font-extrabold">{partners.length}</span> mahasiswa
        </NeoBadge>
      </div>

      {/* Filter & Search Bar */}
      <NeoCard color="white" hoverable={false} className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-neo-ink absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama mahasiswa, universitas, jurusan, atau skill (mis. React, Figma, IELTS)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-neo-ink bg-neo-bg focus:bg-white text-sm font-medium text-neo-ink placeholder:text-slate-400 focus:outline-none focus:shadow-neo-sm transition-all"
            />
          </div>

          {isAuthenticated && (
            <NeoButton
              variant={onlyMutual ? 'mint' : 'secondary'}
              size="sm"
              onClick={() => setOnlyMutual((prev) => !prev)}
              className="shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              Hanya 100% Mutual Match
            </NeoButton>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 flex-wrap pt-1">
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-600 mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Kategori:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 border-neo-ink transition-all ${
                category === cat
                  ? 'bg-neo-primary text-white shadow-neo-sm'
                  : 'bg-neo-bg text-neo-ink hover:bg-neo-yellow'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </NeoCard>

      {/* Results Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-72 rounded-2xl bg-white border-2 border-neo-ink animate-pulse"
            />
          ))}
        </div>
      ) : partners.length === 0 ? (
        <NeoCard color="white" hoverable={false} className="p-12 text-center">
          <Search className="w-10 h-10 text-neo-primary mx-auto mb-3" />
          <h3 className="text-base font-extrabold text-neo-ink">
            Tidak ada partner yang cocok dengan filtermu
          </h3>
          <p className="text-xs font-medium text-slate-600 mt-1 mb-4">
            Coba ubah kata kunci pencarian atau pilih kategori &ldquo;Semua&rdquo;.
          </p>
          <NeoButton
            variant="primary"
            size="sm"
            onClick={() => {
              setQuery('');
              setCategory('Semua');
              setOnlyMutual(false);
            }}
          >
            Reset Filter
          </NeoButton>
        </NeoCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {partners.map((partner, idx) => (
            <PartnerCard
              key={partner.id}
              partner={partner}
              index={idx}
              onProposeSwap={handleProposeSwap}
              onViewDetail={(p) => setDetailPartnerId(p.id)}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      <SwapProposalModal
        partner={selectedPartner}
        isOpen={swapModalOpen}
        onClose={() => setSwapModalOpen(false)}
        onSuccess={fetchPartners}
      />

      <PartnerDetailModal
        partnerId={detailPartnerId}
        isOpen={Boolean(detailPartnerId)}
        onClose={() => setDetailPartnerId(null)}
        onProposeSwap={handleProposeSwap}
      />
    </div>
  );
}
