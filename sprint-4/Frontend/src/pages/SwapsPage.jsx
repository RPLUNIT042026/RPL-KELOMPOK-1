import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeftRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  History,
  Inbox,
  Send,
  Star,
  X,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { swapsAPI } from '../services/api';
import RatingModal from '../components/RatingModal';
import AvatarCharacter from '../components/AvatarCharacter';
import NeoBadge from '../components/ui/NeoBadge';
import NeoButton from '../components/ui/NeoButton';
import NeoCard from '../components/ui/NeoCard';

const STATUS_BADGE_COLORS = {
  PENDING: 'yellow',
  ACCEPTED: 'sky',
  COMPLETED: 'mint',
  REJECTED: 'coral',
  CANCELLED: 'white',
};

export default function SwapsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'incoming';
  const [activeTab, setActiveTab] = useState(initialTab);

  const { showToast } = useToast();
  const [swaps, setSwaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);

  const [ratingSwap, setRatingSwap] = useState(null);
  const [ratingModalOpen, setRatingModalOpen] = useState(false);

  const loadSwaps = useCallback(async () => {
    setLoading(true);
    try {
      const res = await swapsAPI.list();
      setSwaps(res.swaps || []);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadSwaps();
  }, [loadSwaps]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const incoming = swaps.filter((s) => s.status === 'PENDING' && s.my_role === 'TARGET');
  const outgoing = swaps.filter((s) => s.status === 'PENDING' && s.my_role === 'REQUESTER');
  const active = swaps.filter((s) => s.status === 'ACCEPTED');
  const history = swaps.filter((s) =>
    ['COMPLETED', 'REJECTED', 'CANCELLED'].includes(s.status)
  );

  const tabs = [
    { id: 'incoming', label: 'Permintaan Masuk', count: incoming.length, icon: Inbox },
    { id: 'outgoing', label: 'Terkirim', count: outgoing.length, icon: Send },
    { id: 'active', label: 'Sesi Aktif', count: active.length, icon: ArrowLeftRight },
    { id: 'history', label: 'Riwayat & Rating', count: history.length, icon: History },
  ];

  const listByTab = { incoming, outgoing, active, history }[activeTab] || incoming;

  const handleRespond = async (swapId, action) => {
    setActionId(swapId);
    try {
      const res = await swapsAPI.respond(swapId, action);
      showToast(res.message, 'success');
      await loadSwaps();
      if (action === 'ACCEPT') {
        handleTabChange('active');
      }
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setActionId(null);
    }
  };

  const handleCancel = async (swapId) => {
    setActionId(swapId);
    try {
      const res = await swapsAPI.cancel(swapId);
      showToast(res.message, 'info');
      await loadSwaps();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setActionId(null);
    }
  };

  const handleComplete = async (swap) => {
    setActionId(swap.id);
    try {
      const res = await swapsAPI.complete(swap.id);
      showToast(res.message, 'success');
      await loadSwaps();
      handleTabChange('history');
      if (res.swap) {
        setRatingSwap(res.swap);
        setRatingModalOpen(true);
      }
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setActionId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-neo-ink">
          Manajemen Permintaan &amp; Sesi Aktif
        </h1>
        <p className="text-sm font-medium text-slate-600 mt-1">
          Kelola pengajuan barter keahlian, konfirmasi sesi belajar yang selesai, dan berikan
          rating ulasan.
        </p>
      </div>

      {/* Tabs */}
      <NeoCard color="white" hoverable={false} className="p-2 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`flex-1 min-w-[140px] py-2.5 px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-2 border-2 transition-all ${
                isSelected
                  ? 'bg-neo-primary text-white border-neo-ink shadow-neo-sm'
                  : 'border-transparent text-slate-700 hover:bg-amber-50 hover:border-neo-ink/30'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold border border-neo-ink ${
                  isSelected ? 'bg-neo-yellow text-neo-ink' : 'bg-neo-bg text-neo-ink'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </NeoCard>

      {/* List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="h-36 rounded-2xl bg-white border-2 border-neo-ink animate-pulse"
            />
          ))}
        </div>
      ) : listByTab.length === 0 ? (
        <NeoCard color="white" hoverable={false} className="p-12 text-center">
          <Clock className="w-10 h-10 text-neo-primary mx-auto mb-3" />
          <h3 className="text-base font-extrabold text-neo-ink">
            Belum ada data pada tab ini
          </h3>
          <p className="text-xs font-medium text-slate-600 mt-1">
            Ajukan pertukaran baru dari halaman Dashboard atau Eksplorasi Partner.
          </p>
        </NeoCard>
      ) : (
        <div className="space-y-4">
          {listByTab.map((swap, idx) => {
            const isRequester = swap.my_role === 'REQUESTER';
            const partnerName = isRequester ? swap.target_name : swap.requester_name;
            const partnerUniv = isRequester
              ? swap.target_university
              : swap.requester_university;
            const partnerMajor = isRequester ? swap.target_major : swap.requester_major;
            const partnerAvatarConfig = isRequester
              ? swap.target_avatar_config
              : swap.requester_avatar_config;

            const iTeachSkill = isRequester
              ? swap.offered_skill_name
              : swap.wanted_skill_name;
            const iLearnSkill = isRequester
              ? swap.wanted_skill_name
              : swap.offered_skill_name;

            return (
              <motion.div
                key={swap.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
              >
                <NeoCard
                  color="white"
                  hoverable={false}
                  className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                >
                  <div className="space-y-3 flex-1">
                    {/* Partner & Status */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <AvatarCharacter config={partnerAvatarConfig} size="sm" />
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-sm font-extrabold text-neo-ink">{partnerName}</h3>
                            <span className="text-[11px] font-bold text-slate-500">
                              ({isRequester ? 'Diajukan olehmu' : 'Mengajakmu barter'})
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-slate-600">
                            {partnerUniv} • {partnerMajor}
                          </p>
                        </div>
                      </div>

                      <NeoBadge color={STATUS_BADGE_COLORS[swap.status] || 'white'}>
                        {swap.status}
                      </NeoBadge>
                    </div>

                    {/* Skill Exchange Pill Strip */}
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-3 py-1.5 rounded-xl bg-sky-100 text-neo-ink border-2 border-neo-ink font-bold">
                        Kamu ajarkan: {iTeachSkill}
                      </span>
                      <ArrowLeftRight className="w-4 h-4 text-neo-ink" />
                      <span className="px-3 py-1.5 rounded-xl bg-emerald-100 text-neo-ink border-2 border-neo-ink font-bold">
                        Kamu pelajari: {iLearnSkill}
                      </span>
                    </div>

                    {/* Message & Schedule */}
                    {swap.message && (
                      <p className="text-xs font-medium text-slate-700 bg-neo-bg border-2 border-neo-ink rounded-xl px-3.5 py-2.5">
                        &ldquo;{swap.message}&rdquo;
                      </p>
                    )}

                    {swap.schedule_note && (
                      <p className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                        <CalendarClock className="w-3.5 h-3.5 text-neo-primary" />
                        Jadwal: <span className="font-extrabold text-neo-ink">{swap.schedule_note}</span>
                      </p>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-2.5 shrink-0">
                    {swap.status === 'PENDING' && swap.my_role === 'TARGET' && (
                      <>
                        <NeoButton
                          variant="mint"
                          size="sm"
                          disabled={actionId === swap.id}
                          onClick={() => handleRespond(swap.id, 'ACCEPT')}
                        >
                          <Check className="w-4 h-4" />
                          Terima Pertukaran
                        </NeoButton>
                        <NeoButton
                          variant="accent"
                          size="sm"
                          disabled={actionId === swap.id}
                          onClick={() => handleRespond(swap.id, 'REJECT')}
                        >
                          <X className="w-4 h-4" />
                          Tolak
                        </NeoButton>
                      </>
                    )}

                    {swap.status === 'PENDING' && swap.my_role === 'REQUESTER' && (
                      <NeoButton
                        variant="secondary"
                        size="sm"
                        disabled={actionId === swap.id}
                        onClick={() => handleCancel(swap.id)}
                      >
                        <X className="w-4 h-4" />
                        Batalkan Permintaan
                      </NeoButton>
                    )}

                    {swap.status === 'ACCEPTED' && (
                      <NeoButton
                        variant="primary"
                        size="sm"
                        disabled={actionId === swap.id}
                        onClick={() => handleComplete(swap)}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Konfirmasi Selesai
                      </NeoButton>
                    )}

                    {swap.status === 'COMPLETED' && !swap.has_reviewed && (
                      <NeoButton
                        variant="yellow"
                        size="sm"
                        onClick={() => {
                          setRatingSwap(swap);
                          setRatingModalOpen(true);
                        }}
                      >
                        <Star className="w-4 h-4 fill-neo-ink" />
                        Beri Rating Bintang 1-5
                      </NeoButton>
                    )}

                    {swap.status === 'COMPLETED' && swap.has_reviewed && (
                      <NeoBadge color="mint">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Sudah Diulas
                      </NeoBadge>
                    )}
                  </div>
                </NeoCard>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Rating Modal */}
      <RatingModal
        swap={ratingSwap}
        isOpen={ratingModalOpen}
        onClose={() => setRatingModalOpen(false)}
        onSuccess={loadSwaps}
      />
    </div>
  );
}
