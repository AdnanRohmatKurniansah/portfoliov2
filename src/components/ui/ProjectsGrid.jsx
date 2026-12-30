import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../../utils/projectsData';
import ProjectCard3D from './ProjectCard3D';
import { X, ExternalLink } from 'lucide-react';

const filterCategories = [
  { name: 'All', tag: 'all' },
  { name: 'E-Commerce', tag: 'ecommerce' },
  { name: 'Marketplace', tag: 'marketplace' },
  { name: 'GovTech', tag: 'govtech' },
  { name: 'Information System', tag: 'information-system' },
  { name: 'Landing Page', tag: 'landing-page' },
  { name: 'Company Profile', tag: 'company-profile' },
  { name: 'Travel & Booking', tag: 'travel-booking' },
  { name: 'Community Platform', tag: 'community' },
  { name: 'Web App', tag: 'web-app' },
];

export default function ProjectsGrid({ limit, centerFilters = false }) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [filteredProjects, setFilteredProjects] = useState(projectsData);

  useEffect(() => {
    let result = projectsData;

    if (selectedFilter !== 'all') {
      result = projectsData.filter((project) =>
        Array.isArray(project.categories)
          ? project.categories.includes(selectedFilter)
          : project.category === selectedFilter
      );
    }

    if (limit) {
      result = result.slice(0, limit);
    }

    setFilteredProjects(result);
  }, [selectedFilter, limit]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <div className="w-full flex flex-col gap-8" id="projects-grid-section">
      <div className={`flex flex-wrap gap-2 mb-3 md:mb-6 ${
        centerFilters ? 'justify-center' : 'justify-start'
      }`}>
          {filterCategories.map((cat) => (
            <button key={cat.tag}
              onClick={() => setSelectedFilter(cat.tag)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 border focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 ${
                selectedFilter === cat.tag
                  ? 'bg-[var(--accent)] text-[var(--bg-primary)] border-transparent font-semibold'
                  : 'bg-transparent   text-[var(--text-primary)]/55 border-[var(--border)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)]/25 hover:bg-[var(--border)]'
              }`}>
              {cat.name}
            </button>
          ))}
      </div>
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <ProjectCard3D
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}
              onClick={(e) => e.stopPropagation()}
              data-modal="true"
              className="relative w-full max-w-2xl bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden shadow-2xl z-50 flex flex-col max-h-[90vh]"
              style={{ cursor: 'default' }}
            >
              <div className="relative aspect-video w-full border-b border-[var(--border)]">
                <img
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />

                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-xl bg-black/50 hover:bg-black/80 text-white transition-colors border border-white/10"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 flex flex-col gap-4 overflow-y-auto">
                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                    {selectedProject.title}
                  </h3>
                  <span className="text-xs text-[var(--accent)] font-mono-technical">
                    Project Showcase
                  </span>
                </div>

                <p className="text-base text-[var(--text-primary)]/80 leading-relaxed text-justify">
                  {selectedProject.desc}
                </p>

                <div className="flex flex-col gap-2 mt-2">
                  <span className="text-xs font-mono-technical text-[var(--text-primary)]/50">Tech Stack:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag, i) => (
                      <span key={`modal-${selectedProject.title}-tag-${i}`} class="text-xs font-mono-technical px-2.5 py-1 rounded-lg border border-[var(--border)] text-[var(--text-primary)]/55 bg-[var(--bg-surface)]/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mt-6">
                  <a href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center w-1/2 justify-center gap-2 px-5 py-2 rounded-xl bg-[var(--accent)] text-[var(--bg-primary)]">
                    <ExternalLink className="w-4 h-4" />
                    Visit Live Site
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
