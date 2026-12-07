import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, title, description, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`flex flex-col max-w-2xl mb-14 ${alignment}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-widest bg-[#7C3F1C]/15 dark:bg-[#7C3F1C]/35 text-[#EA580C] dark:text-[#FB923C] border border-[#9A582D]/40 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#23140B] dark:text-white leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#5C4030] dark:text-orange-50/80 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
