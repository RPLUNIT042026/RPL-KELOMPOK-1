import { motion } from 'framer-motion';
import {
  ArrowLeftRight,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  Star,
  UserCheck,
} from 'lucide-react';
import AvatarCharacter from './AvatarCharacter';
import NeoBadge from './ui/NeoBadge';
import NeoButton from './ui/NeoButton';
import NeoCard from './ui/NeoCard';

export default function PartnerCard({
  partner,
  onProposeSwap,
  onViewDetail,
  index = 0,
}) {
  const isMutual = Boolean(partner.is_mutual_match);
  const theyTeachMe = partner.match_details?.skills_they_teach_me || [];
  const iTeachThem = partner.match_details?.skills_i_teach_them || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.05, 0.25) }}
      className="h-full"
    >
      <NeoCard
        color={isMutual ? 'mint' : 'white'}
        className={`h-full flex flex-col justify-between ${isMutual ? '!bg-emerald-50' : ''}`}
      >
        <div>
          {/* Top Row: Avatar + Identity + Mutual Match Badge */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="shrink-0">
                <AvatarCharacter config={partner.avatar_config} size="sm" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-extrabold text-neo-ink truncate">
                  {partner.name}
                </h3>
                <p className="text-xs font-semibold text-slate-600 flex items-center gap-1 truncate">
                  <GraduationCap className="w-3.5 h-3.5 text-neo-primary shrink-0" />
                  <span className="truncate">{partner.university}</span>
                </p>
                <p className="text-[11px] font-semibold text-slate-500 truncate">
                  {partner.major} • Sem {partner.semester}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1.5 shrink-0">
              {isMutual && (
                <NeoBadge color="mint">
                  <Sparkles className="w-3 h-3" />
                  100% Match
                </NeoBadge>
              )}
              <NeoBadge color="yellow">
                <Star className="w-3 h-3 fill-neo-ink" />
                <span>{partner.avg_rating > 0 ? partner.avg_rating : 'Baru'}</span>
                {partner.review_count > 0 && (
                  <span className="text-[10px] opacity-80">({partner.review_count})</span>
                )}
              </NeoBadge>
            </div>
          </div>

          {/* Bidirectional Match Highlight Box */}
          {isMutual && (
            <div className="mt-4 rounded-xl bg-white border-2 border-neo-ink shadow-neo-sm p-3">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-neo-ink flex items-center gap-1.5 mb-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Cocok Dua Arah (Bidirectional Barter)
              </p>
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-neo-ink">
                <span className="font-bold bg-violet-100 px-2 py-0.5 rounded-lg border border-neo-ink">
                  Kamu ajar: {iTeachThem[0]?.name}
                </span>
                <ArrowLeftRight className="w-3.5 h-3.5 text-neo-ink" />
                <span className="font-bold bg-emerald-100 px-2 py-0.5 rounded-lg border border-neo-ink">
                  Dia ajar: {theyTeachMe[0]?.name}
                </span>
              </div>
            </div>
          )}

          {/* Bio */}
          {partner.bio && (
            <p className="mt-3 text-xs font-medium text-slate-700 line-clamp-2 leading-relaxed">
              {partner.bio}
            </p>
          )}

          {/* Offered Skills */}
          <div className="mt-4">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
              Keahlian Ditawarkan
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(partner.offered_skills || []).length > 0 ? (
                partner.offered_skills.map((skill) => {
                  const isMatched = theyTeachMe.some((m) => m.skill_id === skill.skill_id);
                  return (
                    <span
                      key={`off-${skill.skill_id}`}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border-2 border-neo-ink ${
                        isMatched ? 'bg-neo-mint text-neo-ink' : 'bg-sky-100 text-neo-ink'
                      }`}
                    >
                      {skill.name}
                    </span>
                  );
                })
              ) : (
                <span className="text-xs text-slate-400 italic">Belum ada skill ditawarkan</span>
              )}
            </div>
          </div>

          {/* Wanted Skills */}
          <div className="mt-3">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
              Ingin Dipelajari
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(partner.wanted_skills || []).length > 0 ? (
                partner.wanted_skills.map((skill) => {
                  const isMatched = iTeachThem.some((m) => m.skill_id === skill.skill_id);
                  return (
                    <span
                      key={`want-${skill.skill_id}`}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border-2 border-neo-ink ${
                        isMatched ? 'bg-neo-yellow text-neo-ink' : 'bg-white text-neo-ink'
                      }`}
                    >
                      {skill.name}
                    </span>
                  );
                })
              ) : (
                <span className="text-xs text-slate-400 italic">Belum ada target belajar</span>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 pt-4 border-t-2 border-neo-ink flex items-center gap-2.5">
          <NeoButton
            variant="secondary"
            size="sm"
            onClick={() => onViewDetail?.(partner)}
          >
            <UserCheck className="w-3.5 h-3.5" />
            Detail
          </NeoButton>
          <NeoButton
            variant="primary"
            size="sm"
            className="flex-1"
            onClick={() => onProposeSwap?.(partner)}
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Ajukan Pertukaran
          </NeoButton>
        </div>
      </NeoCard>
    </motion.div>
  );
}
