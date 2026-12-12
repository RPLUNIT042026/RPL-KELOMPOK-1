import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Check, Lock, RotateCcw, Save, Sparkles, Star, Unlock } from 'lucide-react';
import AvatarCharacter from './AvatarCharacter';
import NeoBadge from './ui/NeoBadge';
import NeoButton from './ui/NeoButton';
import NeoCard from './ui/NeoCard';
import {
  AVATAR_ITEMS,
  DEFAULT_AVATAR_CONFIG,
  getItemsByCategory,
  getUnlockedItemIds,
} from '../data/avatarItems';
import { usersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const CATEGORY_TABS = [
  { id: 'skin', label: 'Skin' },
  { id: 'expression', label: 'Ekspresi' },
  { id: 'hair', label: 'Rambut' },
  { id: 'outfit', label: 'Outfit' },
  { id: 'accessory', label: 'Aksesori' },
  { id: 'frame', label: 'Bingkai' },
];

const RARITY_META = {
  rare: { label: 'Rare', color: 'yellow' },
  epic: { label: 'Epic', color: 'primary' },
};

export default function AvatarStudio({ userSkills, completedBarters, averageRating }) {
  const { user, setUser, refreshUser } = useAuth();
  const { showToast } = useToast();

  const effectiveSkills = useMemo(() => {
    if (Array.isArray(userSkills)) return userSkills;
    return [...(user?.offered_skills || []), ...(user?.wanted_skills || [])];
  }, [userSkills, user]);

  const effectiveBarters =
    typeof completedBarters === 'number'
      ? completedBarters
      : Number(user?.completed_swaps) || 0;

  const effectiveRating =
    typeof averageRating === 'number'
      ? averageRating
      : Number(user?.avg_rating) || 0;

  const unlockedIds = useMemo(
    () => getUnlockedItemIds(effectiveSkills, effectiveBarters, effectiveRating),
    [effectiveSkills, effectiveBarters, effectiveRating]
  );
  const unlockedSet = useMemo(() => new Set(unlockedIds), [unlockedIds]);

  const [activeTab, setActiveTab] = useState('skin');
  const [draftConfig, setDraftConfig] = useState(() => ({
    ...DEFAULT_AVATAR_CONFIG,
    ...(user?.avatar_config || {}),
  }));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDraftConfig({
      ...DEFAULT_AVATAR_CONFIG,
      ...(user?.avatar_config || {}),
    });
  }, [user?.avatar_config]);

  const itemsInTab = useMemo(() => getItemsByCategory(activeTab), [activeTab]);

  const specialUnlockedItems = useMemo(
    () => AVATAR_ITEMS.filter((item) => !item.isDefault && unlockedSet.has(item.id)),
    [unlockedSet]
  );

  const hasChanges = useMemo(() => {
    const saved = { ...DEFAULT_AVATAR_CONFIG, ...(user?.avatar_config || {}) };
    return Object.keys(DEFAULT_AVATAR_CONFIG).some((k) => draftConfig[k] !== saved[k]);
  }, [draftConfig, user?.avatar_config]);

  const handleSelectItem = (item) => {
    if (!unlockedSet.has(item.id)) return;
    setDraftConfig((prev) => ({ ...prev, [item.category]: item.id }));
  };

  const handleReset = () => {
    setDraftConfig({ ...DEFAULT_AVATAR_CONFIG });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await usersAPI.updateAvatar(draftConfig);
      if (res.user) {
        setUser(res.user);
      } else {
        await refreshUser();
      }
      showToast('Penampilan avatar berhasil disimpan!', 'success');
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan avatar.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Kiri / Atas: Preview Avatar, Progres User & Skill Unlock Info */}
      <NeoCard color="cream" hoverable={false} className="lg:col-span-5 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-neo-ink">Studio Avatar Chibi</h2>
            <p className="text-xs font-medium text-slate-600 mt-0.5">
              Tambah skill, selesaikan barter, dan raih rating tinggi untuk membuka item langka!
            </p>
          </div>
          <NeoBadge color="mint">
            <Unlock className="w-3 h-3" />
            {unlockedIds.length}/{AVATAR_ITEMS.length}
          </NeoBadge>
        </div>

        <div className="flex flex-col items-center justify-center py-6 px-4 rounded-2xl bg-violet-100 border-2 border-neo-ink shadow-neo-sm">
          <AvatarCharacter config={draftConfig} size="xl" animate />
          <p className="mt-3 text-sm font-extrabold text-neo-ink">{user?.name}</p>

          {/* Info Progres Barter & Rating User */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
            <NeoBadge color="sky">
              <Award className="w-3 h-3" />
              {effectiveBarters} Barter Selesai
            </NeoBadge>
            <NeoBadge color="yellow">
              <Star className="w-3 h-3 fill-neo-ink" />
              Rating {effectiveRating > 0 ? effectiveRating.toFixed(1) : '0.0'}
            </NeoBadge>
          </div>
        </div>

        {/* Daftar skill user */}
        <div className="space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
            Skill Kamu Saat Ini
          </p>
          {effectiveSkills.length === 0 ? (
            <p className="text-xs text-slate-500 italic bg-white border-2 border-dashed border-neo-ink rounded-xl p-3">
              Belum ada skill. Tambahkan skill di tab Profil &amp; Skill untuk membuka item dasar!
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {effectiveSkills.map((s, idx) => (
                <NeoBadge
                  key={s.user_skill_id || `${s.name}-${idx}`}
                  color={s.type === 'OFFERED' ? 'sky' : 'white'}
                >
                  {s.name || s.skillName || s}
                </NeoBadge>
              ))}
            </div>
          )}
        </div>

        {/* Item spesial yang sudah terbuka */}
        <div className="space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-neo-primary" />
            Item Spesial Terbuka
          </p>
          {specialUnlockedItems.length === 0 ? (
            <p className="text-xs text-slate-500 bg-white border-2 border-neo-ink rounded-xl p-3">
              Kamu masih memakai paket Basic. Tambah skill atau selesaikan barter untuk membuka
              aksesori dan bingkai spesial!
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {specialUnlockedItems.map((item) => (
                <NeoBadge
                  key={item.id}
                  color={RARITY_META[item.rarity]?.color || 'yellow'}
                >
                  {item.name}
                </NeoBadge>
              ))}
            </div>
          )}
        </div>
      </NeoCard>

      {/* Kanan / Bawah: Tab Kategori & Grid Item */}
      <NeoCard color="white" hoverable={false} className="lg:col-span-7 space-y-5">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl border-2 border-neo-ink text-sm font-extrabold transition-all ${
                  active
                    ? 'bg-neo-primary text-white shadow-neo-sm -translate-y-0.5'
                    : 'bg-neo-bg text-neo-ink hover:bg-amber-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
          {itemsInTab.map((item) => {
            const isUnlocked = unlockedSet.has(item.id);
            const isSelected = draftConfig[item.category] === item.id;
            const previewConfig = { ...draftConfig, [item.category]: item.id };
            const rarityBadge = RARITY_META[item.rarity];

            return (
              <motion.button
                key={item.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => handleSelectItem(item)}
                title={!isUnlocked ? item.unlockHint : item.name}
                whileHover={isUnlocked ? { y: -2 } : undefined}
                whileTap={isUnlocked ? { scale: 0.98 } : undefined}
                className={`relative flex flex-col items-center text-center p-3 pt-7 rounded-2xl border-2 border-neo-ink transition-all ${
                  !isUnlocked
                    ? 'bg-slate-100 opacity-60 cursor-not-allowed'
                    : isSelected
                    ? 'bg-neo-yellow shadow-neo cursor-pointer'
                    : 'bg-neo-bg hover:bg-white shadow-neo-sm cursor-pointer'
                }`}
              >
                {/* Rarity Badge Top-Left */}
                {rarityBadge && (
                  <NeoBadge
                    color={rarityBadge.color}
                    className="absolute top-2 left-2 !px-2 !py-0 text-[10px]"
                  >
                    {rarityBadge.label}
                  </NeoBadge>
                )}

                {/* Status Badge Top-Right */}
                {isSelected && isUnlocked && (
                  <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-neo-mint border-2 border-neo-ink flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-neo-ink stroke-[3]" />
                  </span>
                )}
                {!isUnlocked && (
                  <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-slate-200 border-2 border-neo-ink flex items-center justify-center">
                    <Lock className="w-3.5 h-3.5 text-neo-ink" />
                  </span>
                )}

                <div className={!isUnlocked ? 'grayscale pointer-events-none' : 'pointer-events-none'}>
                  <AvatarCharacter
                    config={previewConfig}
                    size="md"
                    showBackground={item.category === 'frame'}
                  />
                </div>

                <span className="mt-2 text-xs font-extrabold text-neo-ink leading-tight">
                  {item.name}
                </span>

                {item.color && (
                  <span
                    className="mt-1 inline-block w-4 h-4 rounded-full border-2 border-neo-ink"
                    style={{ backgroundColor: item.color }}
                  />
                )}

                {!isUnlocked && item.unlockHint && (
                  <span className="mt-1.5 text-[11px] font-semibold text-slate-600 leading-snug">
                    {item.unlockHint}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Action Footer */}
        <div className="pt-4 border-t-2 border-neo-ink flex flex-wrap items-center justify-between gap-3">
          <NeoButton
            variant="secondary"
            size="sm"
            onClick={handleReset}
            disabled={saving}
          >
            <RotateCcw className="w-4 h-4" />
            Reset Basic
          </NeoButton>

          <NeoButton
            variant="mint"
            size="md"
            onClick={handleSave}
            disabled={saving}
          >
            <Save className="w-4 h-4" />
            {saving ? 'Menyimpan...' : hasChanges ? 'Simpan Penampilan' : 'Simpan Penampilan'}
          </NeoButton>
        </div>
      </NeoCard>
    </div>
  );
}
