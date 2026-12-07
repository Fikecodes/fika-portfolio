import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Eye,
  FolderKanban,
  Layers,
  Film,
  Palette,
} from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import ProjectModal, { STATUS_STYLES } from './ProjectModal';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
} from '../../data/projects';

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All Statuses');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCat =
        selectedCategory === 'All' ||
        project.categories.includes(selectedCategory);
      const matchesStatus =
        selectedStatus === 'All Statuses' ||
        project.status === selectedStatus;
      return matchesCat && matchesStatus;
    });
  }, [selectedCategory, selectedStatus]);

  return (
    <section id="portfolio" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Portfolio"
          title="Selected Projects & Creative Works"
          description="Explore web applications, UI/UX prototypes, custom brand logo design, and playable video editing productions."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-col items-center gap-4 mb-12">
          <div
            className="flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D] text-white shadow-glow'
                      : 'glass-panel text-[#5C4030] dark:text-white/85 hover:text-[#EA580C] dark:hover:text-[#FB923C] hover:border-[#F97316]/50'
                  }`}
                >
                  {category === 'Video Editing' && <Film className="w-3.5 h-3.5" />}
                  {category === 'Graphic Design' && <Palette className="w-3.5 h-3.5" />}
                  {category}
                </button>
              );
            })}
          </div>

          {/* Status Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="font-mono uppercase tracking-wider text-[#7C3F1C] dark:text-[#FB923C] mr-1">
              Status:
            </span>
            {PROJECT_STATUSES.map((status) => {
              const active = selectedStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  className={`px-3 py-1 rounded-full border font-mono transition-colors ${
                    active
                      ? 'bg-[#F97316]/15 text-[#EA580C] dark:text-[#FB923C] border-[#F97316]/50'
                      : 'border-[#E7D8CC] dark:border-[#9A582D]/35 text-[#7C4A2D] dark:text-orange-100/70 hover:border-[#F97316]/40'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group glass-card rounded-3xl overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#F97316]/60 transition-all duration-300"
                >
                  <div>
                    {/* Media Preview: Video Player, Graphic Logo/Image, or Placeholder */}
                    <div className="relative aspect-[16/10] bg-[#0B0806] border-b border-[#E7D8CC] dark:border-[#9A582D]/30 overflow-hidden">
                      {project.videoUrl ? (
                        <video
                          src={project.videoUrl}
                          poster={project.thumbnail || undefined}
                          controls
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-contain bg-black"
                        />
                      ) : project.thumbnail ? (
                        <img
                          src={project.thumbnail}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                            project.thumbnailFit === 'contain'
                              ? 'object-contain bg-black p-4'
                              : 'object-cover'
                          }`}
                        />
                      ) : (
                        <div className="w-full h-full bg-[#F5ECE4] dark:bg-[#120B08] flex flex-col items-center justify-center p-6 text-center relative">
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 opacity-30 group-hover:opacity-45 transition-opacity"
                            style={{
                              background: `radial-gradient(circle at 25% 25%, ${
                                project.accentColor || '#F97316'
                              }, transparent 65%), radial-gradient(circle at 80% 80%, #7C3F1C, transparent 60%)`,
                            }}
                          />
                          <div className="relative z-10 w-12 h-12 rounded-2xl bg-white/85 dark:bg-[#2A1810]/85 border border-[#E7D8CC] dark:border-[#9A582D]/45 flex items-center justify-center text-[#F97316] mb-3 group-hover:scale-110 transition-transform">
                            <Layers className="w-6 h-6" />
                          </div>
                          <span className="relative z-10 font-display font-bold text-lg text-[#23140B] dark:text-white">
                            {project.title}
                          </span>
                          <span className="relative z-10 text-[11px] font-mono text-[#7C4A2D] dark:text-orange-100/70 mt-1">
                            {project.subtitle}
                          </span>
                        </div>
                      )}

                      {/* Status Badge */}
                      <span
                        className={`pointer-events-none absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-mono border backdrop-blur-md ${
                          STATUS_STYLES[project.status] || STATUS_STYLES.Completed
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {project.categories.map((cat) => (
                          <span
                            key={cat}
                            className="text-[11px] font-mono uppercase tracking-wider text-[#EA580C] dark:text-[#FB923C]"
                          >
                            #{cat.replace(/\s+/g, '')}
                          </span>
                        ))}
                      </div>

                      <h3 className="font-display font-bold text-xl text-[#23140B] dark:text-white group-hover:text-[#F97316] dark:group-hover:text-[#FB923C] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-[#7C4A2D] dark:text-orange-100/75 mt-0.5">
                        {project.subtitle}
                      </p>

                      <p className="mt-3 text-sm text-[#5C4030] dark:text-white/85 leading-relaxed line-clamp-3">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[#7C3F1C]/10 dark:bg-[#2A1810]/75 text-[#23140B] dark:text-white border border-[#9A582D]/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="px-6 pb-6 pt-3 border-t border-[#E7D8CC] dark:border-[#9A582D]/25 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#F97316]/15 text-[#EA580C] dark:text-[#FB923C] hover:bg-[#F97316] hover:text-white transition-colors"
                        >
                          Live Demo
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold glass-panel text-[#23140B] dark:text-white hover:border-[#F97316]/60 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          GitHub
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D] hover:opacity-95 transition-opacity shadow-glow"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View Details
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="glass-card rounded-3xl p-12 text-center max-w-xl mx-auto">
            <FolderKanban className="w-10 h-10 text-[#F97316] mx-auto mb-3" />
            <h3 className="font-display font-bold text-lg text-[#23140B] dark:text-white">
              No projects match this filter yet
            </h3>
            <p className="mt-2 text-sm text-[#5C4030] dark:text-orange-50/80">
              Switch categories or statuses above, or add new items inside{' '}
              <code className="font-mono text-[#FB923C]">src/data/projects.js</code>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedStatus('All Statuses');
              }}
              className="mt-5 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
