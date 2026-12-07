import { motion } from 'framer-motion';
import {
  Code2,
  Palette,
  Video,
  Bot,
  TrendingUp,
  Layers,
} from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { SKILL_CATEGORIES } from '../../data/skills';

const CATEGORY_ICONS = {
  'web-development': Code2,
  'graphic-design': Palette,
  'video-editing': Video,
  'ai-solutions': Bot,
  'digital-marketing': TrendingUp,
  'ui-ux-engineering': Layers,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Skills & Technologies"
          title="Multidisciplinary Technical & Creative Stack"
          description="Six integrated skill domains enabling end-to-end product execution—from backend databases to motion graphics and digital campaigns."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const isBrownAccent = category.accent === 'purple';

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group glass-card rounded-3xl p-6 hover:border-[#F97316]/60 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center border transition-transform group-hover:scale-105 ${
                        isBrownAccent
                          ? 'bg-[#7C3F1C]/20 dark:bg-[#7C3F1C]/40 border-[#9A582D]/45 text-[#FB923C]'
                          : 'bg-[#F97316]/15 border-[#F97316]/35 text-[#F97316]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#23140B] dark:text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#7C4A2D] dark:text-orange-100/70">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-5">
                    {category.items.map((skill) => (
                      <div key={skill.name} className="w-full sm:w-auto">
                        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium bg-[#7C3F1C]/10 dark:bg-[#2A1810]/70 text-[#23140B] dark:text-white border border-[#9A582D]/30 group-hover:border-[#F97316]/45 transition-colors">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isBrownAccent ? 'bg-[#C68B59]' : 'bg-[#F97316]'
                            }`}
                          />
                          {skill.name}
                          {typeof skill.level === 'number' && (
                            <span className="font-mono text-[10px] text-[#FB923C]">
                              {skill.level}%
                            </span>
                          )}
                        </span>

                        {typeof skill.level === 'number' && (
                          <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#7C3F1C]/20 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D]"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        )}
                      </div>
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
