import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { EXPERIENCE_TIMELINE } from '../../data/experience';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="Experience & Education"
          title="Verified Journey & Industry Experience"
          description="Grounded in Computer Science academics at Arba Minch University and practical software engineering in Addis Ababa."
        />

        <div className="relative space-y-6 before:hidden md:before:block before:absolute before:left-8 before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-[#FB923C] before:via-[#9A582D] before:to-transparent">
          {EXPERIENCE_TIMELINE.map((item, idx) => {
            const isEdu = item.type === 'Education';
            const Icon = isEdu ? GraduationCap : Briefcase;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative md:pl-20"
              >
                {/* Timeline Node */}
                <div className="hidden md:flex absolute left-3 top-6 w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FB923C] via-[#F97316] to-[#7C3F1C] items-center justify-center text-white shadow-glow">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="glass-card rounded-3xl p-6 sm:p-8 hover:border-[#F97316]/60 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#7C3F1C]/15 dark:bg-[#7C3F1C]/40 text-[#EA580C] dark:text-[#FB923C] border border-[#9A582D]/40 mb-2">
                        {item.type}
                      </span>
                      <h3 className="font-display font-bold text-xl text-[#23140B] dark:text-white">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#5C4030] dark:text-orange-100/90 mt-0.5">
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-xs text-[#7C4A2D] dark:text-orange-100/75 font-mono">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#F97316]" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C68B59]" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-[#5C4030] dark:text-white/90 leading-relaxed">
                    {item.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg text-xs font-mono bg-[#7C3F1C]/10 dark:bg-[#2A1810]/75 text-[#23140B] dark:text-white border border-[#9A582D]/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
