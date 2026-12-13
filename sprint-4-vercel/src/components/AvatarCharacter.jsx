import { useId } from 'react';
import { motion } from 'framer-motion';
import { DEFAULT_AVATAR_CONFIG, getItemById } from '../data/avatarItems';

const INK = '#0F172A';
const SIZES = { sm: 48, md: 96, lg: 160, xl: 240 };

const stroke = {
  stroke: INK,
  strokeWidth: 4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

function resolve(config, key) {
  const id = config?.[key];
  const item = getItemById(id);
  return item && item.category === key ? item : getItemById(DEFAULT_AVATAR_CONFIG[key]);
}

/* ---------- OUTFIT (badan) ---------- */
function Outfit({ item }) {
  const c = item.color;
  const torso = <path d="M52 200 Q52 150 100 150 Q148 150 148 200 Z" fill={c} {...stroke} />;
  switch (item.id) {
    case 'outfit-hoodie-tech':
      return (
        <g>
          {torso}
          <path d="M72 154 Q100 178 128 154" fill="#4F46E5" {...stroke} />
          <path d="M92 168 L92 184 M108 168 L108 184" {...stroke} strokeWidth={3} />
          <rect x="84" y="186" width="32" height="14" rx="5" fill="#4F46E5" {...stroke} strokeWidth={3} />
        </g>
      );
    case 'outfit-creator':
      return (
        <g>
          {torso}
          <path d="M72 156 L78 200 L122 200 L128 156 Q100 170 72 156 Z" fill="#FDE68A" {...stroke} />
          <circle cx="100" cy="186" r="5" fill="#34D399" {...stroke} strokeWidth={3} />
        </g>
      );
    case 'outfit-blazer':
      return (
        <g>
          {torso}
          <path d="M82 152 L100 200 L118 152 Z" fill="#fff" {...stroke} />
          <path d="M82 152 L100 176 L90 200 L52 200 Q54 160 82 152 Z" fill="#475569" {...stroke} strokeWidth={3} />
          <path d="M118 152 L100 176 L110 200 L148 200 Q146 160 118 152 Z" fill="#475569" {...stroke} strokeWidth={3} />
          <path d="M96 158 L104 158 L106 184 L100 192 L94 184 Z" fill="#FB7185" {...stroke} strokeWidth={3} />
        </g>
      );
    default:
      return (
        <g>
          {torso}
          <path d="M82 152 Q100 168 118 152" fill="none" {...stroke} strokeWidth={3} />
        </g>
      );
  }
}

/* ---------- HAIR ---------- */
function HairBack({ item }) {
  const c = item.color;
  if (item.id === 'hair-bob')
    return <path d="M44 92 Q40 36 100 36 Q160 36 156 92 L158 130 Q150 138 140 132 L60 132 Q50 138 42 130 Z" fill={c} {...stroke} />;
  if (item.id === 'hair-wave')
    return (
      <path d="M44 90 Q38 34 100 34 Q162 34 156 90 Q166 112 154 130 Q146 144 136 128 L64 128 Q54 144 46 130 Q34 112 44 90 Z" fill={c} {...stroke} />
    );
  return null;
}

function HairFront({ item }) {
  const c = item.color;
  switch (item.id) {
    case 'hair-messy':
      return (
        <path d="M50 88 Q40 44 76 42 L80 30 L94 40 L108 26 L118 42 L136 34 Q160 50 150 88 Q138 64 118 66 Q100 58 84 68 Q62 66 50 88 Z" fill={c} {...stroke} />
      );
    case 'hair-spike-blue':
      return (
        <path d="M50 88 Q40 56 56 46 L50 20 L76 38 L88 12 L102 36 L122 12 L128 38 L152 22 L148 50 Q162 62 150 88 Q138 64 118 66 Q100 58 84 68 Q62 66 50 88 Z" fill={c} {...stroke} />
      );
    case 'hair-bob':
      return <path d="M48 90 Q42 40 100 40 Q158 40 152 90 Q148 70 130 66 Q100 76 70 66 Q52 70 48 90 Z" fill={c} {...stroke} />;
    case 'hair-wave':
      return (
        <path d="M48 90 Q42 40 100 40 Q158 40 152 90 Q146 74 134 70 Q122 80 110 68 Q96 80 84 68 Q70 80 64 70 Q52 74 48 90 Z" fill={c} {...stroke} />
      );
    default:
      return <path d="M50 88 Q44 44 100 42 Q156 44 150 88 Q138 66 100 66 Q62 66 50 88 Z" fill={c} {...stroke} />;
  }
}

/* ---------- EXPRESSION ---------- */
function Face({ item }) {
  const cheeks = (
    <>
      <ellipse cx="68" cy="108" rx="8" ry="5" fill="#FB7185" opacity="0.55" />
      <ellipse cx="132" cy="108" rx="8" ry="5" fill="#FB7185" opacity="0.55" />
    </>
  );
  const dotEye = (x) => <ellipse cx={x} cy="98" rx="5" ry="7" fill={INK} />;
  switch (item.id) {
    case 'expr-grin':
      return (
        <g>
          {cheeks}
          <path d="M72 98 Q80 88 88 98" fill="none" {...stroke} strokeWidth={3.5} />
          <path d="M112 98 Q120 88 128 98" fill="none" {...stroke} strokeWidth={3.5} />
          <path d="M84 112 Q100 134 116 112 Z" fill="#fff" {...stroke} strokeWidth={3} />
        </g>
      );
    case 'expr-wink':
      return (
        <g>
          {cheeks}
          {dotEye(80)}
          <path d="M112 98 Q120 90 128 98" fill="none" {...stroke} strokeWidth={3.5} />
          <path d="M88 114 Q100 124 112 114" fill="none" {...stroke} strokeWidth={3.5} />
        </g>
      );
    case 'expr-starry':
      return (
        <g>
          {cheeks}
          {[80, 120].map((x) => (
            <g key={x}>
              <circle cx={x} cy="98" r="9" fill={INK} />
              <path d={`M${x} 91 L${x + 2.5} 97 L${x + 8} 98 L${x + 2.5} 100 L${x} 106 L${x - 2.5} 100 L${x - 8} 98 L${x - 2.5} 97 Z`} fill="#FBBF24" />
            </g>
          ))}
          <path d="M90 114 Q100 124 110 114" fill="none" {...stroke} strokeWidth={3.5} />
        </g>
      );
    default:
      return (
        <g>
          {cheeks}
          {dotEye(80)}
          {dotEye(120)}
          <circle cx="82" cy="95" r="1.8" fill="#fff" />
          <circle cx="122" cy="95" r="1.8" fill="#fff" />
          <path d="M88 114 Q100 124 112 114" fill="none" {...stroke} strokeWidth={3.5} />
        </g>
      );
  }
}

/* ---------- ACCESSORY ---------- */
function Accessory({ item }) {
  switch (item.id) {
    case 'acc-round-glasses':
      return (
        <g fill="rgba(186,230,253,0.35)" {...stroke} strokeWidth={3.5}>
          <circle cx="80" cy="98" r="14" />
          <circle cx="120" cy="98" r="14" />
          <path d="M94 98 L106 98" fill="none" />
        </g>
      );
    case 'acc-square-glasses':
      return (
        <g fill="rgba(253,230,138,0.3)" {...stroke} strokeWidth={3.5}>
          <rect x="64" y="86" width="32" height="24" rx="6" />
          <rect x="104" y="86" width="32" height="24" rx="6" />
          <path d="M96 96 L104 96" fill="none" />
        </g>
      );
    case 'acc-headphones':
      return (
        <g {...stroke}>
          <path d="M48 96 Q44 30 100 30 Q156 30 152 96" fill="none" strokeWidth={6} />
          <rect x="36" y="82" width="20" height="34" rx="9" fill="#FB7185" />
          <rect x="144" y="82" width="20" height="34" rx="9" fill="#FB7185" />
        </g>
      );
    case 'acc-beret':
      return (
        <g fill="#EF4444" {...stroke}>
          <path d="M44 66 Q40 30 104 30 Q150 32 154 62 Q130 52 100 54 Q66 54 44 66 Z" />
          <path d="M100 30 L102 20" fill="none" />
        </g>
      );
    case 'acc-ribbon':
      return (
        <g fill="#FB7185" {...stroke} strokeWidth={3.5}>
          <path d="M138 52 L162 38 L162 66 Z" />
          <path d="M138 52 L114 38 L114 66 Z" />
          <circle cx="138" cy="52" r="7" fill="#FBBF24" />
        </g>
      );
    case 'acc-scarf':
      return (
        <g fill="#F97316" {...stroke}>
          <path d="M68 146 Q100 166 132 146 L136 162 Q100 182 64 162 Z" />
          <path d="M116 168 L126 196 L142 190 L132 164 Z" />
        </g>
      );
    case 'acc-baseball-cap':
      return (
        <g fill="#38BDF8" {...stroke}>
          <path d="M48 70 Q46 28 100 28 Q154 28 152 70 Q100 56 48 70 Z" />
          <path d="M60 66 Q100 54 160 76 Q168 84 150 84 Q110 70 60 66 Z" fill="#0EA5E9" />
          <circle cx="100" cy="28" r="3.5" fill="#FBBF24" strokeWidth={2.5} />
        </g>
      );
    case 'acc-mini-crown':
      return (
        <g fill="#FBBF24" {...stroke}>
          <path d="M70 46 L74 18 L88 34 L100 12 L112 34 L126 18 L130 46 Q100 54 70 46 Z" />
          <circle cx="100" cy="36" r="4" fill="#FB7185" strokeWidth={2.5} />
        </g>
      );
    default:
      return null;
  }
}

/* ---------- SPARKLES (GPU-friendly opacity & scale) ---------- */
function SparkleStars({ color = '#FBBF24' }) {
  const stars = [
    { x: 24, y: 34, s: 1, delay: '0s' },
    { x: 176, y: 40, s: 0.85, delay: '0.7s' },
    { x: 172, y: 162, s: 0.95, delay: '1.3s' },
  ];
  return (
    <g className="pointer-events-none">
      {stars.map((st, idx) => (
        <g
          key={idx}
          className="animate-sparkle"
          style={{
            transformOrigin: `${st.x}px ${st.y}px`,
            animationDelay: st.delay,
          }}
        >
          <path
            d={`M${st.x} ${st.y - 9 * st.s} L${st.x + 2.5 * st.s} ${st.y - 2.5 * st.s} L${st.x + 9 * st.s} ${st.y} L${st.x + 2.5 * st.s} ${st.y + 2.5 * st.s} L${st.x} ${st.y + 9 * st.s} L${st.x - 2.5 * st.s} ${st.y + 2.5 * st.s} L${st.x - 9 * st.s} ${st.y} L${st.x - 2.5 * st.s} ${st.y - 2.5 * st.s} Z`}
            fill={color}
            stroke={INK}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        </g>
      ))}
    </g>
  );
}

/* ---------- FRAME (Bingkai Avatar) ---------- */
function AvatarFrame({ frameId, gradGoldId, gradPrismId }) {
  switch (frameId) {
    case 'frame_mint':
      return (
        <g className="pointer-events-none">
          <circle cx="100" cy="100" r="97" fill="none" stroke="#34D399" strokeWidth="6" />
          <circle cx="100" cy="100" r="93" fill="none" stroke={INK} strokeWidth="2.5" />
          <circle cx="100" cy="100" r="100" fill="none" stroke={INK} strokeWidth="2.5" />
        </g>
      );
    case 'frame_gold':
      return (
        <g className="pointer-events-none">
          <g className="animate-spin-slow" style={{ transformOrigin: '100px 100px' }}>
            <circle cx="100" cy="100" r="97" fill="none" stroke={`url(#${gradGoldId})`} strokeWidth="8" />
          </g>
          <circle cx="100" cy="100" r="93" fill="none" stroke={INK} strokeWidth="2.5" />
          <circle cx="100" cy="100" r="101" fill="none" stroke={INK} strokeWidth="2.5" />
        </g>
      );
    case 'frame_prism':
      return (
        <g className="pointer-events-none">
          <g className="animate-spin-slow" style={{ transformOrigin: '100px 100px' }}>
            <circle cx="100" cy="100" r="97" fill="none" stroke={`url(#${gradPrismId})`} strokeWidth="9" />
          </g>
          <circle cx="100" cy="100" r="92.5" fill="none" stroke={INK} strokeWidth="2.5" />
          <circle cx="100" cy="100" r="101.5" fill="none" stroke={INK} strokeWidth="2.5" />
        </g>
      );
    default:
      return <circle cx="100" cy="100" r="96" fill="none" {...stroke} />;
  }
}

export default function AvatarCharacter({
  config,
  size = 'md',
  animate = false,
  showBackground = true,
  className = '',
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `av-clip-${uid}`;
  const goldGradId = `av-gold-${uid}`;
  const prismGradId = `av-prism-${uid}`;

  const px = SIZES[size] || SIZES.md;
  const skin = resolve(config, 'skin');
  const expression = resolve(config, 'expression');
  const hair = resolve(config, 'hair');
  const outfit = resolve(config, 'outfit');
  const accessory = resolve(config, 'accessory');
  const frame = resolve(config, 'frame');

  const equipped = [skin, expression, hair, outfit, accessory, frame];
  const hasEpic = equipped.some((it) => it.rarity === 'epic');
  const hasRare = equipped.some((it) => it.rarity === 'rare');
  const isRareOrEpic = hasEpic || hasRare;

  const bgFill = hasEpic ? '#EDE9FE' : hasRare ? '#FEF3C7' : '#DDD6FE';
  const configKey = equipped.map((it) => it.id).join('|');

  const svg = (
    <motion.svg
      key={configKey}
      viewBox="0 0 200 200"
      width={px}
      height={px}
      className="block overflow-visible"
      role="img"
      aria-label="Avatar"
      initial={animate ? { scale: 0.85 } : false}
      animate={animate ? { scale: [0.85, 1.08, 1] } : undefined}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="100" cy="100" r="94" />
        </clipPath>
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FEF08A" />
        </linearGradient>
        <linearGradient id={prismGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="25%" stopColor="#FBBF24" />
          <stop offset="50%" stopColor="#34D399" />
          <stop offset="75%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>

      {showBackground && <circle cx="100" cy="100" r="95" fill={bgFill} />}

      {/* Shimmer ringan di dalam lingkaran untuk item rare/epic */}
      {showBackground && isRareOrEpic && (
        <g clipPath={`url(#${clipId})`} className="pointer-events-none">
          <rect
            x="65"
            y="-20"
            width="42"
            height="240"
            fill="#FFFFFF"
            className="animate-shimmer"
            style={{ transformOrigin: '100px 100px' }}
          />
        </g>
      )}

      {/* badan + outfit (di-clip ke lingkaran agar rapi) */}
      <g clipPath={showBackground ? `url(#${clipId})` : undefined}>
        <motion.g
          style={{ transformOrigin: '100px 200px', transformBox: 'view-box' }}
          animate={animate ? { scaleY: [1, 1.025, 1] } : undefined}
          transition={animate ? { duration: 3, repeat: Infinity, ease: 'easeInOut' } : undefined}
        >
          <Outfit item={outfit} />
        </motion.g>
      </g>

      {/* leher */}
      <rect x="88" y="128" width="24" height="26" rx="8" fill={skin.color} {...stroke} />
      <HairBack item={hair} />
      {/* telinga */}
      <circle cx="49" cy="98" r="9" fill={skin.color} {...stroke} />
      <circle cx="151" cy="98" r="9" fill={skin.color} {...stroke} />
      {/* kepala */}
      <ellipse cx="100" cy="92" rx="52" ry="46" fill={skin.color} {...stroke} />
      <Face item={expression} />
      <HairFront item={hair} />
      <Accessory item={accessory} />

      {/* Bingkai di sekeliling lingkaran */}
      {showBackground && (
        <AvatarFrame frameId={frame.id} gradGoldId={goldGradId} gradPrismId={prismGradId} />
      )}

      {/* Kilau bintang untuk bingkai atau item rare/epic */}
      {showBackground && isRareOrEpic && (
        <SparkleStars color={hasEpic ? '#A78BFA' : '#FBBF24'} />
      )}
    </motion.svg>
  );

  if (!animate) return <div className={`inline-block ${className}`}>{svg}</div>;

  return (
    <motion.div
      className={`inline-block ${className}`}
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {svg}
    </motion.div>
  );
}
