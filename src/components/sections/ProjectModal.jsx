import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Layers } from 'lucide-react';

export const STATUS_STYLES = {
  Completed:
    'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35',
  Prototype:
    'bg-[#7C3F1C]/20 dark:bg-[#7C3F1C]/50 text-[#9A582D] dark:text-[#FDBA74] border-[#9A582D]/45',
  'Academic Project':
    'bg-[#F97316]/15 text-[#EA580C] dark:text-[#FB923C] border-[#F97316]/35',
  'Work in Progress':
    'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35',
};

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card bg-white dark:bg-[#160F0B] rounded-3xl p-6 sm:p-8 relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-[#5C4030] dark:text-white hover:text-[#F97316]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Preview Banner */}
            <div className="rounded-2xl overflow-hidden border border-[#E7D8CC] dark:border-[#9A582D]/35 mb-6 aspect-[16/9] bg-black flex items-center justify-center relative">
              {project.videoUrl ? (
                <video
                  src={project.videoUrl}
                  poster={project.thumbnail || undefined}
                  controls
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />
              ) : project.thumbnail ? (
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className={`w-full h-full ${
                    project.thumbnailFit === 'contain'
                      ? 'object-contain bg-black p-6'
                      : 'object-cover'
                  }`}
                />
              ) : (
                <div className="w-full h-full bg-[#F5ECE4] dark:bg-[#100A07] flex flex-col items-center justify-center p-6 text-center relative">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-25"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, ${project.accentColor || '#F97316'}, transparent 70%)`,
                    }}
                  />
                  <Layers className="w-10 h-10 text-[#F97316] mb-2 relative z-10" />
                  <p className="font-display font-bold text-xl text-[#23140B] dark:text-white relative z-10">
                    {project.title}
                  </p>
                  <p className="text-xs font-mono text-[#7C4A2D] dark:text-orange-100/70 mt-1 relative z-10">
                    Screenshot placeholder &mdash; add image in src/data/projects.js
                  </p>
                </div>
              )}
            </div>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-mono border ${
                  STATUS_STYLES[project.status] || STATUS_STYLES.Completed
                }`}
              >
                {project.status}
              </span>
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-[#7C3F1C]/10 dark:bg-[#2A1810]/80 text-[#5C4030] dark:text-orange-100 border border-[#9A582D]/30"
                >
                  {cat}
                </span>
              ))}
            </div>

            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#23140B] dark:text-white"
            >
              {project.title}
            </h3>
            <p className="text-sm font-medium text-[#EA580C] dark:text-[#FB923C] mt-1">
              {project.subtitle} &bull; {project.role}
            </p>

            <p className="mt-4 text-sm sm:text-base text-[#5C4030] dark:text-white/90 leading-relaxed">
              {project.overview}
            </p>

            {/* Key Scope */}
            {project.highlights?.length > 0 && (
              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#7C3F1C] dark:text-[#FB923C] mb-3">
                  Key Focus Areas
                </h4>
                <ul className="space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#5C4030] dark:text-white/90"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technologies */}
            <div className="mt-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#7C3F1C] dark:text-[#FB923C] mb-3">
                Technologies &amp; Tools
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-[#7C3F1C]/10 dark:bg-[#2A1810]/80 text-[#23140B] dark:text-white border border-[#9A582D]/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="mt-8 pt-5 border-t border-[#E7D8CC] dark:border-[#9A582D]/25 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D] shadow-glow"
                  >
                    Live Demo
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono bg-[#7C3F1C]/10 dark:bg-[#2A1810]/60 text-[#7C4A2D] dark:text-orange-100/70 border border-[#9A582D]/30">
                    Live Demo link not yet published
                  </span>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold glass-panel text-[#23140B] dark:text-white hover:border-[#F97316]/60"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-sm font-medium text-[#5C4030] dark:text-white/80 hover:bg-[#7C3F1C]/15"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
