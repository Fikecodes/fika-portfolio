import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquareQuote, ShieldCheck, ArrowUpRight } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { TESTIMONIALS } from '../../data/testimonials';
import { PROFILE } from '../../data/profile';

export default function TestimonialsSection() {
  const upworkSocial = PROFILE.socials.find((s) => s.id === 'upwork');

  return (
    <section id="testimonials" className="section-padding relative min-h-[75vh] flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full">
        <SectionHeader
          eyebrow="Testimonials"
          title="Client Feedback & Trust"
          description="Authentic reviews from freelance, Upwork, and software collaboration partners."
        />

        {TESTIMONIALS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <MessageSquareQuote className="w-6 h-6 text-[#F97316]" />
                    {item.platform && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#7C3F1C]/20 text-[#FB923C] border border-[#9A582D]/40">
                        {item.platform}
                      </span>
                    )}
                  </div>
                  <p className="text-sm sm:text-base text-[#5C4030] dark:text-white/90 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 pt-4 border-t border-[#E7D8CC] dark:border-[#9A582D]/25">
                  <p className="font-display font-bold text-sm text-[#23140B] dark:text-white">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#7C4A2D] dark:text-orange-100/75">
                    {item.role}
                    {item.project ? ` • ${item.project}` : ''}
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl mx-auto glass-card rounded-3xl p-8 sm:p-10 text-center"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#7C3F1C]/15 dark:bg-[#7C3F1C]/35 border border-[#9A582D]/40 flex items-center justify-center text-[#F97316] mx-auto mb-5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#23140B] dark:text-white">
              Verified Client Reviews Space
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#5C4030] dark:text-orange-50/85 leading-relaxed max-w-xl mx-auto">
              This space is reserved exclusively for genuine client and collaborator feedback—no fabricated quotes are shown. Verified reviews can be added directly in{' '}
              <code className="font-mono text-[#FB923C]">src/data/testimonials.js</code>.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D] shadow-glow"
              >
                Call to Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              {upworkSocial && (
                <a
                  href={upworkSocial.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold glass-panel text-[#23140B] dark:text-white hover:border-[#F97316]/60"
                >
                  View Upwork Profile
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
