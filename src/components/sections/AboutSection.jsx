import { motion } from 'framer-motion';
import { GraduationCap, Building2, Layers, Award, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { ABOUT_HIGHLIGHTS, ABOUT_STORY } from '../../data/profile';

const HIGHLIGHT_ICONS = [GraduationCap, Building2, Layers, Award];

const ABOUT_MILESTONES = [
  {
    title: 'Computer Science Studies',
    subtitle: 'Arba Minch University',
    detail: 'Building strong foundations in algorithms, databases, software architecture, and web engineering.',
  },
  {
    title: 'Software Engineering Internship',
    subtitle: 'DZ Software Engineering PLC — Addis Ababa',
    detail: 'Applied full-stack development practices in a professional engineering team environment.',
  },
  {
    title: 'Creative Media & Digital Marketing',
    subtitle: 'Branding, Premiere Pro & AI Workflows',
    detail: 'Producing visual identities, motion graphics, and digital campaigns alongside web development.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering Meets Creative Direction"
          description="Combining Computer Science fundamentals, full-stack software development, visual branding, video production, and AI-enhanced marketing."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Narrative & Verified Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
              {ABOUT_STORY.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[#5C4030] dark:text-white/90 leading-relaxed text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Verified Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="glass-card rounded-2xl p-5 hover:border-[#F97316]/60 transition-colors"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#7C3F1C]/15 dark:bg-[#7C3F1C]/35 border border-[#9A582D]/40 flex items-center justify-center text-[#F97316] shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[#7C3F1C] dark:text-[#FB923C]">
                          {item.label}
                        </p>
                        <p className="font-display font-bold text-base text-[#23140B] dark:text-white mt-0.5">
                          {item.value}
                        </p>
                        <p className="text-xs text-[#5C4030] dark:text-orange-50/75 mt-1">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Background Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8"
          >
            <h3 className="font-display font-bold text-xl text-[#23140B] dark:text-white mb-6 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#FB923C] to-[#9A582D]" />
              Background Highlights
            </h3>

            <div className="relative pl-6 border-l border-[#9A582D]/40 space-y-8">
              {ABOUT_MILESTONES.map((milestone) => (
                <div key={milestone.title} className="relative">
                  <span className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-[#F97316] ring-4 ring-[#FFFBF7] dark:ring-[#160F0B]" />
                  <h4 className="font-display font-semibold text-base text-[#23140B] dark:text-white">
                    {milestone.title}
                  </h4>
                  <p className="text-xs font-mono text-[#EA580C] dark:text-[#FB923C] mt-0.5">
                    {milestone.subtitle}
                  </p>
                  <p className="text-sm text-[#5C4030] dark:text-orange-50/80 mt-2 leading-relaxed">
                    {milestone.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#E7D8CC] dark:border-[#9A582D]/25 flex items-center gap-2.5 text-xs text-[#5C4030] dark:text-orange-50/80">
              <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0" />
              <span>Ready to collaborate remotely with international teams &amp; Upwork clients.</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
