import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { Button } from '../components/Button';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find(p => p.slug === slug);

  if (!project) return <Navigate to="/work" replace />;

  const currentIndex = projects.findIndex(p => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <div className="relative w-full h-[78svh] min-h-[500px] md:min-h-[680px] overflow-hidden bg-bg-cinematic">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${project.heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />

        <div className="absolute bottom-12 md:bottom-16 left-5 md:left-10 right-5 md:right-10 max-w-content mx-auto text-white">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-[14px] mb-8 transition-colors"
          >
            <ArrowLeft size={16} />
            All Work
          </Link>
          <h1
            className="font-medium tracking-tight text-white mb-4 drop-shadow-lg"
            style={{ fontSize: 'clamp(40px, 6vw, 84px)', lineHeight: '1.0', letterSpacing: '-0.04em' }}
          >
            {project.title}
          </h1>
          <p className="text-white/80 text-[16px] md:text-[18px] max-w-[55ch]">{project.shortDescription}</p>
        </div>
      </div>

      {/* Metadata */}
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 py-12 md:py-16">
        <div className="layout-grid border-b border-border-primary pb-12 md:pb-16">
          {project.client && (
            <div className="col-span-2 md:col-span-2 lg:col-span-2 mb-8 md:mb-0">
              <span className="text-metadata text-text-muted block mb-2">Client</span>
              <span className="text-[16px] font-medium">{project.client}</span>
            </div>
          )}
          <div className="col-span-2 md:col-span-2 lg:col-span-2 mb-8 md:mb-0">
            <span className="text-metadata text-text-muted block mb-2">Project Type</span>
            <span className="text-[16px] font-medium">{project.categories.join(', ')}</span>
          </div>
          <div className="col-span-2 md:col-span-2 lg:col-span-2 mb-8 md:mb-0">
            <span className="text-metadata text-text-muted block mb-2">Role</span>
            <span className="text-[16px] font-medium">{project.role}</span>
          </div>
          <div className="col-span-2 md:col-span-2 lg:col-span-2 mb-8 md:mb-0">
            <span className="text-metadata text-text-muted block mb-2">Year</span>
            <span className="text-[16px] font-medium">{project.year}</span>
          </div>
          {project.location && (
            <div className="col-span-2 md:col-span-2 lg:col-span-2">
              <span className="text-metadata text-text-muted block mb-2">Location</span>
              <span className="text-[16px] font-medium">{project.location}</span>
            </div>
          )}
          {project.deliverables && project.deliverables.length > 0 && (
            <div className="col-span-4 md:col-span-4 lg:col-span-2">
              <span className="text-metadata text-text-muted block mb-2">Deliverables</span>
              <span className="text-[16px] font-medium">{project.deliverables.join(', ')}</span>
            </div>
          )}
        </div>

        {/* Overview */}
        <div className="py-12 md:py-16 max-w-[680px]">
          <h2 className="text-[28px] md:text-[36px] font-medium mb-6 tracking-tight">Overview</h2>
          <p className="text-body-large text-text-secondary leading-relaxed">
            {project.description || project.shortDescription}
          </p>
        </div>
      </div>

      {/* Editorial Media Sequence */}
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 pb-12 md:pb-20">
        {/* Full-width image */}
        <div className="aspect-video w-full rounded-media overflow-hidden mb-3">
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Two portrait images */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="aspect-[4/5] rounded-card overflow-hidden">
            <img src={project.heroImage} alt={`${project.title} detail 1`} className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="aspect-[4/5] rounded-card overflow-hidden">
            <img src={project.heroImage} alt={`${project.title} detail 2`} className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>

        {/* 8/4 column pairing */}
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-12 md:col-span-8 aspect-[16/10] rounded-card overflow-hidden">
            <img src={project.heroImage} alt={`${project.title} scene`} className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="col-span-12 md:col-span-4 aspect-[16/10] md:aspect-auto rounded-card overflow-hidden">
            <img src={project.heroImage} alt={`${project.title} close`} className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>
      </div>

      {/* Next Project */}
      <div className="border-t border-border-primary">
        <Link
          to={`/work/${nextProject.slug}`}
          className="group block max-w-content mx-auto px-5 md:px-8 lg:px-10 py-12 md:py-16 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
        >
          <div className="flex justify-between items-center mb-8">
            <span className="text-metadata text-text-muted">Next Project</span>
            <ArrowUpRight
              size={28}
              className="text-text-muted transition-all duration-400 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-red"
            />
          </div>
          <div className="layout-grid items-center">
            <div className="col-span-4 md:col-span-4 lg:col-span-6 aspect-video rounded-card overflow-hidden mb-6 md:mb-0">
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                style={{ backgroundImage: `url(${nextProject.heroImage})` }}
              />
            </div>
            <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8">
              <h3 className="text-[32px] md:text-[40px] font-medium tracking-tight mb-3">{nextProject.title}</h3>
              <p className="text-text-secondary text-[15px] md:text-[16px]">{nextProject.categories[0]}</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Contact CTA */}
      <div className="bg-surface-light py-16 md:py-24">
        <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 text-center">
          <h2 className="text-[32px] md:text-[42px] font-medium mb-4">Have a similar project in mind?</h2>
          <p className="text-text-secondary mb-8 text-[16px] max-w-[45ch] mx-auto">
            Let's discuss your vision and create something compelling together.
          </p>
          <Button href="/contact" variant="primary" size="lg">Book a Shoot</Button>
        </div>
      </div>
    </motion.div>
  );
}
