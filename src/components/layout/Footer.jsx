import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { getSocialIcon } from '../common/SocialIcons';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Experience', to: '/experience' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'CV & Letter', to: '/cv' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[#E7D8CC] dark:border-[#9A582D]/30 bg-white/85 dark:bg-[#0B0705]/90 backdrop-blur-xl pt-12 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E7D8CC] dark:border-[#9A582D]/25">
          {/* Identity */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <span className="w-10 h-10 rounded-xl p-[2px] bg-gradient-to-br from-[#FB923C] via-[#F97316] to-[#7C3F1C] flex items-center justify-center overflow-hidden shadow-glow transition-transform group-hover:scale-105">
                {PROFILE.photoUrl ? (
                  <img
                    src={PROFILE.photoUrl}
                    alt={PROFILE.name}
                    className="w-full h-full object-cover object-top rounded-[10px]"
                  />
                ) : (
                  <span className="text-white font-display font-bold">
                    {PROFILE.initials}
                  </span>
                )}
              </span>
              <div>
                <p className="font-display font-bold text-lg text-[#23140B] dark:text-white leading-tight">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-[#7C3F1C] dark:text-[#FB923C]">
                  {PROFILE.role}
                </p>
              </div>
            </Link>
            <p className="text-sm text-[#5C4030] dark:text-orange-50/75 max-w-md leading-relaxed">
              {PROFILE.supportingText}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#7C3F1C] dark:text-[#FB923C] mb-4">
              Sections
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#5C4030] dark:text-white/85 hover:text-[#EA580C] dark:hover:text-[#FB923C] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Back to top */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end gap-6">
            <div className="w-full md:text-right">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#7C3F1C] dark:text-[#FB923C] mb-4">
                Connect
              </h3>
              <div className="flex flex-wrap md:justify-end gap-2.5">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.label}
                    title={`${social.label}${social.isPlaceholder ? ' (Update URL in src/data/profile.js)' : ''}`}
                    className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-[#5C4030] dark:text-white hover:text-[#EA580C] dark:hover:text-[#FB923C] hover:border-[#F97316]/60 transition-all"
                  >
                    {getSocialIcon(social.id)}
                  </a>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#7C3F1C] dark:text-orange-200/80 hover:text-[#EA580C] dark:hover:text-[#FB923C] transition-colors"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7C4A2D] dark:text-orange-100/60">
          <p>
            &copy; {year} {PROFILE.name}. All rights reserved.
          </p>
          <p className="font-mono">
            +251 934 287 380 ,+251 957 927 839.
          </p>
        </div>
      </div>
    </footer>
  );
}
