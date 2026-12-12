const colors = {
  primary: 'bg-neo-primary text-white',
  mint: 'bg-neo-mint text-neo-ink',
  yellow: 'bg-neo-yellow text-neo-ink',
  coral: 'bg-neo-coral text-neo-ink',
  sky: 'bg-neo-sky text-neo-ink',
  white: 'bg-white text-neo-ink',
};

export default function NeoBadge({ color = 'yellow', className = '', children, ...props }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border-2 border-neo-ink px-3 py-0.5 text-xs font-bold shadow-neo-sm ${colors[color] || colors.yellow} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
