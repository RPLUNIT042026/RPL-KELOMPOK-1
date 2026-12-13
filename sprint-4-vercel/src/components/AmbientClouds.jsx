import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

// Semua path menggunakan tepat 6 segmen Cubic Bezier (M + 6x C + Z)
// agar Framer Motion dapat melakukan morphing path secara halus tanpa lag.
const CLOUD_PATHS = {
  puffy:
    'M 45 110 C 20 110 10 92 22 74 C 14 52 38 30 64 40 C 78 16 118 14 136 38 C 162 28 190 48 182 74 C 198 92 184 114 156 112 C 122 118 78 118 45 110 Z',
  sleek:
    'M 32 104 C 14 104 12 86 28 76 C 32 56 58 48 80 54 C 98 34 134 36 146 56 C 170 52 192 66 184 84 C 194 98 178 108 152 106 C 116 110 66 110 32 104 Z',
  breezy:
    'M 38 108 C 16 106 14 84 30 70 C 26 48 52 34 74 46 C 94 22 128 24 142 48 C 168 40 190 58 180 80 C 192 96 176 112 150 110 C 114 114 72 114 38 108 Z',
};

function getFormation(pathname) {
  if (pathname === '/' || pathname.startsWith('/auth')) {
    return [
      {
        id: 'c1',
        d: CLOUD_PATHS.puffy,
        fill: '#FDE68A',
        opacity: 0.36,
        x: '-4vw',
        y: '6vh',
        scale: 1.25,
        rotate: -4,
        driftY: [0, -10, 0],
        driftX: [0, 8, 0],
        driftDur: 9,
      },
      {
        id: 'c2',
        d: CLOUD_PATHS.puffy,
        fill: '#A7F3D0',
        opacity: 0.34,
        x: '76vw',
        y: '8vh',
        scale: 1.15,
        rotate: 5,
        driftY: [0, 12, 0],
        driftX: [0, -8, 0],
        driftDur: 11,
      },
      {
        id: 'c3',
        d: CLOUD_PATHS.breezy,
        fill: '#FECDD3',
        opacity: 0.28,
        x: '6vw',
        y: '72vh',
        scale: 1.05,
        rotate: 3,
        driftY: [0, -8, 0],
        driftX: [0, 10, 0],
        driftDur: 10,
      },
      {
        id: 'c4',
        d: CLOUD_PATHS.puffy,
        fill: '#FDE68A',
        opacity: 0.3,
        x: '78vw',
        y: '74vh',
        scale: 1.1,
        rotate: -6,
        driftY: [0, 9, 0],
        driftX: [0, -6, 0],
        driftDur: 12,
      },
    ];
  }

  if (pathname.startsWith('/dashboard')) {
    // Formasi lebih rapi di pinggir layar agar konten utama sangat jelas terbaca
    return [
      {
        id: 'c1',
        d: CLOUD_PATHS.sleek,
        fill: '#BAE6FD',
        opacity: 0.32,
        x: '-7vw',
        y: '14vh',
        scale: 1.1,
        rotate: -2,
        driftY: [0, -7, 0],
        driftX: [0, 5, 0],
        driftDur: 11,
      },
      {
        id: 'c2',
        d: CLOUD_PATHS.sleek,
        fill: '#DDD6FE',
        opacity: 0.34,
        x: '82vw',
        y: '12vh',
        scale: 1.15,
        rotate: 3,
        driftY: [0, 8, 0],
        driftX: [0, -5, 0],
        driftDur: 12,
      },
      {
        id: 'c3',
        d: CLOUD_PATHS.sleek,
        fill: '#DDD6FE',
        opacity: 0.26,
        x: '-6vw',
        y: '78vh',
        scale: 1.0,
        rotate: 2,
        driftY: [0, -6, 0],
        driftX: [0, 6, 0],
        driftDur: 13,
      },
      {
        id: 'c4',
        d: CLOUD_PATHS.sleek,
        fill: '#BAE6FD',
        opacity: 0.28,
        x: '83vw',
        y: '76vh',
        scale: 1.05,
        rotate: -3,
        driftY: [0, 7, 0],
        driftX: [0, -6, 0],
        driftDur: 10,
      },
    ];
  }

  if (pathname.startsWith('/explore')) {
    return [
      {
        id: 'c1',
        d: CLOUD_PATHS.breezy,
        fill: '#A7F3D0',
        opacity: 0.32,
        x: '-5vw',
        y: '10vh',
        scale: 1.15,
        rotate: 4,
        driftY: [0, -9, 0],
        driftX: [0, 7, 0],
        driftDur: 10,
      },
      {
        id: 'c2',
        d: CLOUD_PATHS.sleek,
        fill: '#BAE6FD',
        opacity: 0.32,
        x: '80vw',
        y: '24vh',
        scale: 1.1,
        rotate: -4,
        driftY: [0, 9, 0],
        driftX: [0, -7, 0],
        driftDur: 11,
      },
      {
        id: 'c3',
        d: CLOUD_PATHS.breezy,
        fill: '#FDE68A',
        opacity: 0.26,
        x: '4vw',
        y: '76vh',
        scale: 0.95,
        rotate: -3,
        driftY: [0, -7, 0],
        driftX: [0, 6, 0],
        driftDur: 12,
      },
      {
        id: 'c4',
        d: CLOUD_PATHS.breezy,
        fill: '#A7F3D0',
        opacity: 0.28,
        x: '78vw',
        y: '78vh',
        scale: 1.05,
        rotate: 5,
        driftY: [0, 8, 0],
        driftX: [0, -6, 0],
        driftDur: 9,
      },
    ];
  }

  if (pathname.startsWith('/swaps') || pathname.startsWith('/requests')) {
    return [
      {
        id: 'c1',
        d: CLOUD_PATHS.sleek,
        fill: '#FECDD3',
        opacity: 0.3,
        x: '-6vw',
        y: '22vh',
        scale: 1.1,
        rotate: -5,
        driftY: [0, -8, 0],
        driftX: [0, 6, 0],
        driftDur: 11,
      },
      {
        id: 'c2',
        d: CLOUD_PATHS.breezy,
        fill: '#FDE68A',
        opacity: 0.32,
        x: '81vw',
        y: '14vh',
        scale: 1.15,
        rotate: 4,
        driftY: [0, 10, 0],
        driftX: [0, -6, 0],
        driftDur: 10,
      },
      {
        id: 'c3',
        d: CLOUD_PATHS.sleek,
        fill: '#BAE6FD',
        opacity: 0.26,
        x: '-4vw',
        y: '76vh',
        scale: 1.0,
        rotate: 3,
        driftY: [0, -6, 0],
        driftX: [0, 7, 0],
        driftDur: 13,
      },
      {
        id: 'c4',
        d: CLOUD_PATHS.sleek,
        fill: '#FECDD3',
        opacity: 0.28,
        x: '80vw',
        y: '74vh',
        scale: 1.05,
        rotate: -4,
        driftY: [0, 8, 0],
        driftX: [0, -5, 0],
        driftDur: 12,
      },
    ];
  }

  // /profile dan rute lainnya
  return [
    {
      id: 'c1',
      d: CLOUD_PATHS.puffy,
      fill: '#DDD6FE',
      opacity: 0.34,
      x: '-4vw',
      y: '12vh',
      scale: 1.15,
      rotate: 3,
      driftY: [0, -9, 0],
      driftX: [0, 7, 0],
      driftDur: 10,
    },
    {
      id: 'c2',
      d: CLOUD_PATHS.breezy,
      fill: '#FDE68A',
      opacity: 0.32,
      x: '80vw',
      y: '16vh',
      scale: 1.1,
      rotate: -5,
      driftY: [0, 9, 0],
      driftX: [0, -6, 0],
      driftDur: 11,
    },
    {
      id: 'c3',
      d: CLOUD_PATHS.breezy,
      fill: '#A7F3D0',
      opacity: 0.26,
      x: '-5vw',
      y: '74vh',
      scale: 1.0,
      rotate: -3,
      driftY: [0, -7, 0],
      driftX: [0, 6, 0],
      driftDur: 12,
    },
    {
      id: 'c4',
      d: CLOUD_PATHS.puffy,
      fill: '#DDD6FE',
      opacity: 0.28,
      x: '79vw',
      y: '75vh',
      scale: 1.08,
      rotate: 4,
      driftY: [0, 8, 0],
      driftX: [0, -6, 0],
      driftDur: 10,
    },
  ];
}

const ROUTE_TRANSITION = { duration: 0.9, ease: 'easeInOut' };

export default function AmbientClouds() {
  const { pathname } = useLocation();
  const clouds = getFormation(pathname);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
    >
      {clouds.map((cloud) => (
        <motion.div
          key={cloud.id}
          initial={false}
          animate={{
            x: cloud.x,
            y: cloud.y,
            scale: cloud.scale,
            rotate: cloud.rotate,
          }}
          transition={ROUTE_TRANSITION}
          style={{ willChange: 'transform' }}
          className="absolute top-0 left-0 w-52 sm:w-64 lg:w-72"
        >
          <motion.div
            animate={{ y: cloud.driftY, x: cloud.driftX }}
            transition={{
              duration: cloud.driftDur,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ willChange: 'transform' }}
          >
            <svg viewBox="0 0 210 135" className="w-full h-auto overflow-visible">
              <motion.path
                initial={false}
                animate={{
                  d: cloud.d,
                  fill: cloud.fill,
                  fillOpacity: cloud.opacity,
                }}
                transition={ROUTE_TRANSITION}
                stroke="#0F172A"
                strokeOpacity={0.08}
                strokeWidth={1.75}
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
