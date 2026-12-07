import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { PROFILE } from '../../data/profile';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Experience', to: '/experience' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'CV', to: '/cv' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-white/90 dark:bg-[#0D0907]/85 backdrop-blur-xl border-b border-[#E7D8CC] dark:border-[#9A582D]/30 shadow-sm dark:shadow-none'
          : 'py-4 bg-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#F97316] focus:text-white"
      >
        Skip to content
      </a>

      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4"
        aria-label="Primary Navigation"
      >
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-xl shrink-0"
        >
          <span className="w-10 h-10 rounded-xl p-[2px] bg-gradient-to-br from-[#FB923C] via-[#F97316] to-[#7C3F1C] flex items-center justify-center shadow-glow transition-transform group-hover:scale-105 overflow-hidden">
            {PROFILE.photoUrl ? (
              <img
                src={PROFILE.photoUrl}
                alt={PROFILE.name}
                className="w-full h-full object-cover object-top rounded-[10px]"
              />
            ) : (
              <span className="text-white font-display font-bold text-base">
                {PROFILE.initials}
              </span>
            )}
          </span>
          <div className="flex flex-col">
            <span className="font-display font-bold text-base tracking-tight text-[#23140B] dark:text-white leading-none">
              {PROFILE.name}
            </span>
            <span className="text-[11px] font-mono text-[#7C3F1C] dark:text-[#FB923C] mt-1">
              Dev &amp; Creative
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-0.5 p-1.5 rounded-full glass-panel">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={`relative px-3 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-white'
                      : 'text-[#5C4030] dark:text-orange-50/85 hover:text-[#EA580C] dark:hover:text-[#FB923C]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D] -z-10 shadow-glow"
                    />
                  )}
                  {link.label}
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-[#5C4030] dark:text-white hover:border-[#F97316]/60 transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#FB923C]" />
            ) : (
              <Moon className="w-4 h-4 text-[#7C3F1C]" />
            )}
          </button>

          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D] hover:opacity-95 transition-all shadow-glow"
          >
            Hire Me
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-[#23140B] dark:text-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-3 mx-4 rounded-2xl glass-panel p-4 shadow-xl"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D] text-white'
                          : 'text-[#5C4030] dark:text-orange-50/90 hover:bg-[#7C3F1C]/10 dark:hover:bg-[#7C3F1C]/25'
                      }`}
                    >
                      {link.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
            <Link
              to="/contact"
              className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D]"
            >
              Hire Me
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
