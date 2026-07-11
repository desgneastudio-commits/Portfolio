import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { cn } from '../../utils/cn';

const gridLayout = [
  { slug: 'chef-gauri', cols: 7, aspect: 'aspect-[16/10]' },
  { slug: 'hyrox-training', cols: 5, aspect: 'aspect-[4/5]' },
  { slug: 'prustler', cols: 5, aspect: 'aspect-[4/5]' },
  { slug: 'du-startup-summit', cols: 7, aspect: 'aspect-[16/10]' },
  { slug: 'tnp', cols: 7, aspect: 'aspect-[16/10]' },
  { slug: 'nova-perfumes', cols: 5, aspect: 'aspect-[4/5]' },
];

export default function SelectedWork() {
  return (
    <section className="padding-section max-w-content mx-auto px-5 md:px-8 lg:px-10 bg-surface-light rounded-[32px] md:rounded-[48px] my-10 md:my-20">
      <div className="mb-12 md:mb-20">
        <span className="text-text-secondary text-[14px] md:text-[15px] font-medium mb-8 block">
          02 / Selected Work
        </span>
        <h2 className="text-section-heading max-w-[20ch]">
          Work created for attention, clarity, and memory.
        </h2>
      </div>

      <div className="layout-grid">
        {gridLayout.map((layout, i) => {
          const project = projects.find(p => p.slug === layout.slug);
          if (!project) return null;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i % 2 === 0 ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "col-span-4",
                layout.cols === 7 ? "md:col-span-8 lg:col-span-7" : "md:col-span-8 lg:col-span-5"
              )}
            >
              <Link to={`/work/${project.slug}`} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red rounded-card">
                <div className={cn("overflow-hidden rounded-card relative mb-5", layout.aspect)}>
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[450ms] ease-out group-hover:scale-[1.025]"
                    style={{ backgroundImage: `url(${project.heroImage})` }}
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-[450ms]" />
                </div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-project-title mb-1 transition-transform duration-[450ms] ease-out group-hover:-translate-y-[4px]">
                      {project.title}
                    </h3>
                    <p className="text-text-secondary text-[14px] md:text-[15px] mb-2">
                      {project.categories[0]} &middot; {project.role}
                    </p>
                    <p className="text-text-charcoal text-[14px] md:text-[15px] max-w-[40ch] hidden md:block">
                      {project.shortDescription}
                    </p>
                  </div>
                  <ArrowUpRight 
                    size={24} 
                    className="text-text-secondary transition-all duration-[450ms] ease-out group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-red flex-shrink-0"
                  />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
