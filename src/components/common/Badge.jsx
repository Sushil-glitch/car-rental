const variants = {
  primary: 'bg-primary text-darkText',
  secondary: 'bg-secondary text-[#FAF8F2] dark:bg-slate-800 dark:text-slate-100',
  accent: 'bg-primary/20 text-darkText dark:text-primary',
  success: 'bg-emerald-50 text-success dark:bg-emerald-950/40',
  danger: 'bg-red-50 text-danger dark:bg-red-950/40',
  neutral: 'bg-bgLight text-darkText dark:bg-slate-800 dark:text-slate-200 border border-borderClr dark:border-slate-700',
};

export default function Badge({ children, variant = 'primary', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${variants[variant] || variants.primary} ${className}`}
    >
      {children}
    </span>
  );
}
