export default function LoadingScreen({ label = 'Loading experience...' }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-[#FFFBF7] dark:bg-[#0D0907] text-[#23140B] dark:text-white px-4"
      role="status"
      aria-live="polite"
    >
      <div className="relative w-16 h-16 flex items-center justify-center">
        <div className="absolute inset-0 rounded-2xl border-2 border-[#9A582D]/30" />
        <div className="absolute inset-0 rounded-2xl border-2 border-transparent border-t-[#F97316] border-r-[#9A582D] animate-spin" />
        <span className="font-display font-bold text-lg tracking-tight gradient-text">FI</span>
      </div>
      <p className="mt-5 text-sm font-mono tracking-wider uppercase text-[#7C3F1C] dark:text-orange-300/80">
        {label}
      </p>
    </div>
  );
}
