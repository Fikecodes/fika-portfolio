import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

export default function AmbientBackground() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const STAR_COUNT = Math.min(95, Math.max(45, Math.floor((width * height) / 18000)));
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -(Math.random() * 0.22 + 0.06),
      alpha: Math.random() * 0.65 + 0.25,
      twinkleSpeed: Math.random() * 0.02 + 0.008,
      phase: Math.random() * Math.PI * 2,
      tint: Math.random(),
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!prefersReducedMotion) {
          star.x += star.vx;
          star.y += star.vy;

          if (star.y < -4) {
            star.y = height + 4;
            star.x = Math.random() * width;
          }
          if (star.x < -4) star.x = width + 4;
          if (star.x > width + 4) star.x = -4;
        }

        const twinkle = prefersReducedMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(time * 0.002 * (star.twinkleSpeed * 60) + star.phase);
        const opacity = star.alpha * twinkle;

        if (theme === 'dark') {
          if (star.tint < 0.38) {
            ctx.fillStyle = `rgba(251, 146, 60, ${opacity})`; // Warm Orange
          } else if (star.tint < 0.65) {
            ctx.fillStyle = `rgba(217, 119, 6, ${opacity * 0.9})`; // Amber Brown
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`; // Pure White
          }
        } else {
          ctx.fillStyle =
            star.tint < 0.55
              ? `rgba(234, 88, 12, ${opacity * 0.42})`
              : `rgba(124, 63, 28, ${opacity * 0.35})`;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        if (star.radius > 1.55) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 2.4, 0, Math.PI * 2);
          ctx.fillStyle =
            theme === 'dark'
              ? `rgba(249, 115, 22, ${opacity * 0.16})`
              : `rgba(234, 88, 12, ${opacity * 0.09})`;
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(drawFrame);
      }
    };

    animationId = requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      {/* Subtle Architectural Grid */}
      <div className="absolute inset-0 grid-backdrop opacity-55 dark:opacity-100" />

      {/* Warm Orange & Brown Ambient Glows */}
      <div className="absolute -top-36 -left-24 w-[36rem] h-[36rem] rounded-full bg-[#F97316]/12 dark:bg-[#F97316]/14 blur-[150px]" />
      <div className="absolute top-1/4 -right-24 w-[32rem] h-[32rem] rounded-full bg-[#9A582D]/14 dark:bg-[#9A582D]/18 blur-[150px]" />
      <div className="absolute bottom-0 left-1/3 w-[28rem] h-[28rem] rounded-full bg-[#EA580C]/10 dark:bg-[#7C3F1C]/20 blur-[140px]" />

      {/* Moving Stars Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Moving Water-Like Layered Waves */}
      <div className="absolute inset-x-0 bottom-0 h-56 sm:h-72 overflow-hidden opacity-85 dark:opacity-90">
        {/* Back Wave */}
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-[200%] h-full animate-wave-slow"
        >
          <defs>
            <linearGradient id="waterWave1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7C3F1C" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#F97316" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#9A582D" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <path
            fill="url(#waterWave1)"
            d="M0,192L60,181.3C120,171,240,149,360,160C480,171,600,213,720,218.7C840,224,960,192,1080,176C1200,160,1320,160,1380,160L1440,160L1440,320L0,320Z"
          />
        </svg>

        {/* Middle Wave */}
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-[200%] h-[85%] animate-wave-medium"
        >
          <defs>
            <linearGradient id="waterWave2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F97316" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#9A582D" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#FB923C" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <path
            fill="url(#waterWave2)"
            d="M0,224L80,208C160,192,320,160,480,170.7C640,181,800,235,960,240C1120,245,1280,203,1360,181.3L1440,160L1440,320L0,320Z"
          />
        </svg>

        {/* Front Luminous Crest Wave */}
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-[200%] h-[70%] animate-wave-fast"
        >
          <defs>
            <linearGradient id="waterWave3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FB923C" stopOpacity="0.16" />
              <stop offset="50%" stopColor="#7C3F1C" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#F97316" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <path
            fill="url(#waterWave3)"
            d="M0,256L60,240C120,224,240,192,360,197.3C480,203,600,245,720,250.7C840,256,960,224,1080,213.3C1200,203,1320,213,1380,218.7L1440,224L1440,320L0,320Z"
          />
        </svg>
      </div>
    </div>
  );
}
