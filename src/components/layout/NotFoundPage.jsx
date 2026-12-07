import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NotFoundPage() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center px-4 pt-28 pb-20 relative">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 max-w-lg w-full text-center glass-card rounded-3xl p-8 sm:p-12"
      >
        <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-[#7C3F1C]/15 dark:bg-[#7C3F1C]/35 border border-[#9A582D]/40 flex items-center justify-center text-[#F97316]">
          <Compass className="w-7 h-7" />
        </div>
        <p className="font-mono text-sm uppercase tracking-widest text-[#F97316] mb-2">
          Error 404
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#23140B] dark:text-white tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-4 text-[#5C4030] dark:text-orange-50/80 leading-relaxed">
          The route you requested does not exist or may have been moved. Return to the main portfolio to explore projects, skills, and services.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D] shadow-glow hover:opacity-95 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
