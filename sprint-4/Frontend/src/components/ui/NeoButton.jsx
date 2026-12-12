import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-neo-primary text-white',
  secondary: 'bg-white text-neo-ink',
  accent: 'bg-neo-coral text-neo-ink',
  mint: 'bg-neo-mint text-neo-ink',
  yellow: 'bg-neo-yellow text-neo-ink',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-7 py-3.5 text-lg',
};

const SHADOW = '4px 4px 0px #0F172A';
const SHADOW_HOVER = '6px 6px 0px #0F172A';
const SHADOW_TAP = '1px 1px 0px #0F172A';

export default function NeoButton({
  variant = 'primary',
  size = 'md',
  rounded = 'xl',
  className = '',
  disabled = false,
  type = 'button',
  children,
  ...props
}) {
  const radius = rounded === 'full' ? 'rounded-full' : 'rounded-xl';
  return (
    <motion.button
      type={type}
      disabled={disabled}
      initial={false}
      style={{ boxShadow: SHADOW }}
      whileHover={disabled ? undefined : { y: -2, boxShadow: SHADOW_HOVER }}
      whileTap={disabled ? undefined : { x: 2, y: 2, boxShadow: SHADOW_TAP }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={`inline-flex items-center justify-center gap-2 border-2 border-neo-ink font-extrabold ${radius} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
