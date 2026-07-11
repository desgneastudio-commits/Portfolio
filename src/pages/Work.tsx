import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects, categories, type ProjectCategory } from '../data/projects';
import { cn } from '../utils/cn';

const allFilters = ['All', ...categories];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter(p => p.categories.includes(activeFilter as ProjectCategory));
  }, [activeFilter]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Page Header */}
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 pt-16 pb-12 md:pt-24 md:pb-16">
        <h1 className="text-page-heading mb-4">Work</h1>
        <p className="text-body-large text-text-secondary max-w-[55ch]">
          Selected cinematography, photography, and visual-content projects.
        </p>
      </div>

      {/* Filters */}
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 mb-12 md:mb-16">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
          {allFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                'flex-shrink-0 h-[40px] px-[16px] rounded-pill text-[13px] font-medium transition-all duration-200 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red',
                activeFilter === filter
                  ? 'bg-text-near-black text-white border-text-near-black'
                  : 'bg-transparent text-text-charcoal border-border-primary hover:border-text-charcoal'
              )}
            >
              {filter}
              {activeFilter === filter && (
                <span className="inline-block w-[5px] h-[5px] rounded-full bg-brand-red ml-2 align-middle" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 pb-24 md:pb-32">
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center justify-center py-32 text-center"
            >
              <div className="text-[80px] md:text-[120px] font-medium text-border-primary leading-none mb-6 select-none">∅</div>
              <h3 className="text-[24px] font-medium mb-3">No projects found</h3>
              <p className="text-text-secondary text-[16px] mb-8 max-w-[35ch]">
                No projects match the selected filter. Try a different category.
              </p>
              <button
                onClick={() => setActiveFilter('All')}
                className="text-[15px] font-medium text-brand-red hover:text-brand-red-hover underline underline-offset-4"
              >
                Show all projects
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-4"
            >
              {filtered.map((project, i) => {
                // Alternate aspect ratios for editorial feel
                const isLandscape = i % 5 === 0 || i % 5 === 3;
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(i === 0 && filtered.length > 2 ? 'md:col-span-2' : '')}
                  >
                    <Link
                      to={`/work/${project.slug}`}
                      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red rounded-card"
                    >
                      <div
                        className={cn(
                          'overflow-hidden rounded-card relative mb-4',
                          i === 0 && filtered.length > 2
                            ? 'aspect-[16/7]'
                            : isLandscape ? 'aspect-[5/4]' : 'aspect-[4/5]'
                        )}
                      >
                        <div
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                          style={{ backgroundImage: `url(${project.heroImage})` }}
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                      </div>

                      <div className="flex justify-between items-start px-1">
                        <div>
                          <h3 className="text-[18px] md:text-[20px] font-medium mb-1 transition-transform duration-500 ease-out group-hover:-translate-y-[4px]">
                            {project.title}
                          </h3>
                          <p className="text-text-secondary text-[13px] md:text-[14px] mb-1">
                            {project.categories[0]} &middot; {project.role}
                          </p>
                          <p className="text-text-secondary text-[13px] hidden md:block max-w-[40ch]">
                            {project.shortDescription}
                          </p>
                        </div>
                        <ArrowUpRight
                          size={20}
                          className="text-text-muted transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-text-near-black flex-shrink-0 mt-1"
                        />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
