import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Sparkles,
  UserCheck,
  Code2,
  Film,
  Layers,
  Briefcase,
  Cpu,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { getSocialIcon } from '../common/SocialIcons';

const QUICK_EXPLORE = [
  {
    title: 'About Me',
    desc: 'Arba Minch University CS & DZ Software internship',
    to: '/about',
    icon: UserCheck,
  },
  {
    title: 'Skills & Stack',
    desc: 'Web, Design, Video, AI & Digital Marketing',
    to: '/skills',
    icon: Cpu,
  },
  {
    title: 'Services',
    desc: '8 specialized engineering & creative services',
    to: '/services',
    icon: Briefcase,
  },
  {
    title: 'Portfolio',
    desc: 'PLS Electronics, Siftno, Campus Stay & more',
    to: '/portfolio',
    icon: Layers,
  },
];

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const hasPhoto = Boolean(PROFILE.photoUrl) && !imgError;

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel text-xs sm:text-sm font-medium text-[#23140B] dark:text-white">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FB923C] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F97316]" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            {/* Identity */}
            <div>
              <p className="font-mono text-sm uppercase tracking-widest text-[#EA580C] dark:text-[#FB923C] font-medium">
                {PROFILE.name} &mdash; {PROFILE.role}
              </p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl xl:text-[3.6rem] font-bold tracking-tight text-[#23140B] dark:text-white leading-[1.08]">
                Turning Ideas Into{' '}
                <span className="gradient-text">Powerful Digital Experiences.</span>
              </h1>
            </div>

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-[#3E2414] dark:text-white/95 font-medium leading-relaxed max-w-2xl">
              {PROFILE.supportingText}
            </p>

            {/* Professional Intro */}
            <p className="text-sm sm:text-base text-[#5C4030] dark:text-orange-50/80 leading-relaxed max-w-2xl">
              {PROFILE.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D] shadow-glow hover:opacity-95 active:scale-[0.99] transition-all"
              >
                Hire Me
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base glass-panel text-[#23140B] dark:text-white hover:border-[#F97316]/70 transition-all"
              >
                View My Work
              </Link>

              <Link
                to="/cv"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base border border-[#9A582D]/45 bg-[#7C3F1C]/10 dark:bg-[#7C3F1C]/25 text-[#23140B] dark:text-white hover:border-[#F97316] hover:text-[#EA580C] dark:hover:text-[#FB923C] transition-all"
              >
                <Download className="w-4 h-4 text-[#F97316]" />
                CV &amp; Download
              </Link>
            </div>

            {/* Social Links */}
            <div className="pt-4 flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-mono uppercase tracking-wider text-[#7C3F1C] dark:text-[#FB923C] mr-1">
                Find me on:
              </span>
              {PROFILE.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  title={`${social.label}${social.isPlaceholder ? ' (Update URL in src/data/profile.js)' : ''}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel text-xs font-medium text-[#23140B] dark:text-white hover:text-[#EA580C] dark:hover:text-[#FB923C] hover:border-[#F97316]/60 transition-all"
                >
                  <span className="text-[#F97316]">{getSocialIcon(social.id, 'w-3.5 h-3.5')}</span>
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Portrait / Visual Card Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md">
              {/* Warm Orange & Brown Glow Ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-[2rem] bg-gradient-to-tr from-[#F97316]/40 via-[#9A582D]/35 to-[#FB923C]/30 blur-xl opacity-80"
              />

              <div className="relative glass-card rounded-[2rem] p-4 sm:p-5 overflow-hidden">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#F5ECE4] dark:bg-[#140D09] border border-[#E7D8CC] dark:border-[#9A582D]/35 flex items-center justify-center">
                  {hasPhoto ? (
                    <>
                      {!imgLoaded && (
                        <div className="absolute inset-0 animate-pulse bg-[#7C3F1C]/15" />
                      )}
                      <img
                        src={PROFILE.photoUrl}
                        alt={PROFILE.photoAlt}
                        onLoad={() => setImgLoaded(true)}
                        onError={() => setImgError(true)}
                        className={`w-full h-full object-cover object-top transition-opacity duration-500 ${
                          imgLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center p-8">
                      <span className="font-display font-bold text-4xl gradient-text">
                        {PROFILE.initials}
                      </span>
                      <p className="mt-3 text-sm text-[#5C4030] dark:text-white/80">
                        {PROFILE.name}
                      </p>
                    </div>
                  )}
                </div>

                {/* Quick Discipline Strip */}
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-[#7C3F1C]/10 dark:bg-[#2A1810]/70 border border-[#9A582D]/30 py-2.5 px-2">
                    <Code2 className="w-4 h-4 text-[#F97316] mx-auto mb-1" />
                    <span className="text-[11px] font-medium text-[#23140B] dark:text-white">
                      Full-Stack
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#7C3F1C]/10 dark:bg-[#2A1810]/70 border border-[#9A582D]/30 py-2.5 px-2">
                    <Film className="w-4 h-4 text-[#FB923C] mx-auto mb-1" />
                    <span className="text-[11px] font-medium text-[#23140B] dark:text-white">
                      Design &amp; Video
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#7C3F1C]/10 dark:bg-[#2A1810]/70 border border-[#9A582D]/30 py-2.5 px-2">
                    <Sparkles className="w-4 h-4 text-[#F97316] mx-auto mb-1" />
                    <span className="text-[11px] font-medium text-[#23140B] dark:text-white">
                      AI &amp; Marketing
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Explore Dedicated Sections Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {QUICK_EXPLORE.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group glass-card rounded-2xl p-5 hover:-translate-y-1 hover:border-[#F97316]/60 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#7C3F1C]/15 dark:bg-[#7C3F1C]/35 border border-[#9A582D]/40 flex items-center justify-center text-[#F97316]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#9A582D] group-hover:text-[#F97316] group-hover:translate-x-1 transition-all" />
                </div>
                <h2 className="font-display font-bold text-base text-[#23140B] dark:text-white">
                  {item.title}
                </h2>
                <p className="text-xs text-[#5C4030] dark:text-orange-50/75 mt-1">
                  {item.desc}
                </p>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
