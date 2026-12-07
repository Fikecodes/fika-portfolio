import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code2,
  Globe,
  ShoppingBag,
  Palette,
  Clapperboard,
  Share2,
  Megaphone,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { SERVICES } from '../../data/services';

const ICON_MAP = {
  Code2,
  Globe,
  ShoppingBag,
  Palette,
  Clapperboard,
  Share2,
  Megaphone,
  Sparkles,
};

export default function ServicesSection() {
  const navigate = useNavigate();

  const handleContactClick = () => {
    navigate('/contact');
  };

  return (
    <section id="services" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Services"
          title="Solutions Built for Impact & Growth"
          description="Tailored development, visual branding, video production, and AI-powered creative services for startups, businesses, and international freelance clients."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Code2;
            const isAlt = idx % 2 === 1;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="group glass-card rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1 hover:border-[#F97316]/60 transition-all duration-300"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center border mb-5 transition-transform group-hover:scale-105 ${
                      isAlt
                        ? 'bg-[#7C3F1C]/20 dark:bg-[#7C3F1C]/40 border-[#9A582D]/45 text-[#FB923C]'
                        : 'bg-[#F97316]/15 border-[#F97316]/35 text-[#F97316]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-display font-bold text-lg text-[#23140B] dark:text-white leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#5C4030] dark:text-orange-50/80 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="text-xs text-[#7C4A2D] dark:text-orange-100/75 flex items-center gap-2"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isAlt ? 'bg-[#C68B59]' : 'bg-[#F97316]'
                          }`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E7D8CC] dark:border-[#9A582D]/25">
                  <button
                    type="button"
                    onClick={handleContactClick}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#7C3F1C]/10 dark:bg-[#2A1810]/70 text-[#23140B] dark:text-white border border-[#9A582D]/35 hover:bg-gradient-to-r hover:from-[#FB923C] hover:via-[#F97316] hover:to-[#9A582D] hover:text-white hover:border-transparent transition-all"
                  >
                    Contact Me
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
