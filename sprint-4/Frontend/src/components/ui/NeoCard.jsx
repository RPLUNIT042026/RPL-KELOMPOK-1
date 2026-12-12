import { motion } from 'framer-motion';

const colors = {
  white: 'bg-white',
  cream: 'bg-neo-bg',
  primary: 'bg-violet-200',
  mint: 'bg-emerald-200',
  yellow: 'bg-amber-200',
  coral: 'bg-rose-200',
  sky: 'bg-sky-200',
};

export default function NeoCard({
  color = 'white',
  hoverable = true,
  className = '',
  children,
  ...props
}) {
  return (
    <motion.div
      initial={false}
      style={{ boxShadow: '4px 4px 0px #0F172A' }}
      whileHover={hoverable ? { y: -3, boxShadow: '6px 6px 0px #0F172A' } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      className={`border-2 border-neo-ink rounded-2xl p-5 ${colors[color] || colors.white} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
