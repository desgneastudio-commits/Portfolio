import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';

const services = [
  {
    num: '01',
    name: 'Cinematography',
    desc: 'Narrative-driven motion content for brand films, founder stories, and product launches. Every shoot is approached with intentional lighting, camera movement, and editorial pace.',
    deliverables: 'Brand films, social reels, teasers, product promos',
    clients: 'Startups, founders, consumer brands, corporate teams',
    image: 'https://images.unsplash.com/photo-1590177741369-0414169c9bba?q=80&w=2070&auto=format&fit=crop',
  },
  {
    num: '02',
    name: 'Photography',
    desc: 'High-quality still photography for events, products, portraits, and editorial projects. Sharp, clean images that work across digital and print.',
    deliverables: 'Editorial stills, product photography, portrait sessions',
    clients: 'Brands, events teams, publications, e-commerce',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop',
  },
  {
    num: '03',
    name: 'Event Coverage',
    desc: 'Reliable, comprehensive documentation of corporate events, university productions, live performances, and cultural occasions. Nothing missed.',
    deliverables: 'Event highlights reel, photography gallery, interview clips',
    clients: 'Universities, corporations, community organisations',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop',
  },
  {
    num: '04',
    name: 'Branded & Founder Content',
    desc: 'Authentic visual content for founders and brands building a public presence through social media, podcasts, and long-form storytelling.',
    deliverables: 'Podcast production, BTS content, interview series, social shorts',
    clients: 'Founders, personal brands, content creators',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop',
  },
  {
    num: '05',
    name: 'Product Films',
    desc: 'Detail-oriented product cinematography and photography focused on quality, texture, and communicating value for e-commerce and advertising.',
    deliverables: 'Product promo video, hero shots, lifestyle imagery',
    clients: 'Consumer product brands, e-commerce businesses',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1974&auto=format&fit=crop',
  },
  {
    num: '06',
    name: 'Editing & Post-Production',
    desc: 'Professional colour grading, audio sync, graphics, and final delivery optimised for each platform — Instagram, YouTube, broadcast, or print.',
    deliverables: 'Colour graded finals, social cuts, delivery-ready exports',
    clients: 'Any client requiring polished post-production',
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=2070&auto=format&fit=crop',
  },
];

const processSteps = [
  { num: '01', name: 'Discover', desc: 'Understand the project scope, goals, and visual references.' },
  { num: '02', name: 'Plan', desc: 'Shot lists, schedules, location scouting, and logistics.' },
  { num: '03', name: 'Shoot', desc: 'On-set execution with care for every frame.' },
  { num: '04', name: 'Edit', desc: 'Post-production, colour grading, and sound design.' },
  { num: '05', name: 'Deliver', desc: 'Platform-ready exports with revisions and sign-off.' },
];

export default function Services() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Page Header */}
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 pt-16 pb-12 md:pt-24 md:pb-20">
        <span className="text-metadata text-text-muted mb-6 block">Services</span>
        <h1 className="text-page-heading mb-6 max-w-[16ch]">
          Visual production built around the story.
        </h1>
      </div>

      {/* Services alternating layout */}
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10">
        {services.map((svc, i) => {
          const isEven = i % 2 === 0;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="layout-grid items-center py-16 md:py-20 border-t border-border-primary"
            >
              {/* Image */}
              <div
                className={`col-span-4 md:col-span-4 lg:col-span-7 mb-10 md:mb-0 ${
                  isEven ? 'md:order-1 lg:order-1' : 'md:order-2 lg:order-2'
                }`}
              >
                <div className="aspect-[16/10] rounded-media overflow-hidden">
                  <img
                    src={svc.image}
                    alt={svc.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Text */}
              <div
                className={`col-span-4 md:col-span-3 lg:col-span-4 ${
                  isEven ? 'md:order-2 lg:order-2 md:col-start-6 lg:col-start-9' : 'md:order-1 lg:order-1'
                }`}
              >
                <span className="text-metadata text-brand-red mb-4 block">{svc.num}</span>
                <h2 className="text-[28px] md:text-[36px] font-medium mb-4 tracking-tight">{svc.name}</h2>
                <p className="text-body text-text-secondary mb-6 leading-relaxed max-w-[44ch]">{svc.desc}</p>

                <div className="mb-4">
                  <span className="text-metadata text-text-muted mb-1 block">Deliverables</span>
                  <p className="text-[14px] text-text-charcoal">{svc.deliverables}</p>
                </div>
                <div className="mb-8">
                  <span className="text-metadata text-text-muted mb-1 block">Suitable For</span>
                  <p className="text-[14px] text-text-charcoal">{svc.clients}</p>
                </div>

                <Button href="/contact" variant="outline" size="sm" className="group">
                  Enquire
                  <ArrowRight size={14} className="ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Process */}
      <div className="bg-bg-cinematic py-16 md:py-24 mt-8">
        <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10">
          <h2 className="text-section-heading text-white mb-12 md:mb-16">The Process</h2>

          {/* Desktop horizontal steps */}
          <div className="hidden md:flex gap-0 divide-x divide-[rgba(255,255,255,0.12)]">
            {processSteps.map((step, i) => (
              <div key={i} className="flex-1 px-6 lg:px-8 py-2">
                <span className="text-metadata text-brand-red mb-3 block">{step.num}</span>
                <h3 className="text-[20px] font-medium text-white mb-2">{step.name}</h3>
                <p className="text-[14px] text-[rgba(255,255,255,0.58)]">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Mobile vertical timeline */}
          <div className="flex flex-col gap-0 border-l-2 border-[rgba(255,255,255,0.16)] pl-6 md:hidden">
            {processSteps.map((step, i) => (
              <div key={i} className="relative pb-10 last:pb-0">
                <div className="absolute -left-[9px] top-1 w-[14px] h-[14px] rounded-full border-2 border-brand-red bg-bg-cinematic" />
                <span className="text-metadata text-brand-red mb-2 block">{step.num}</span>
                <h3 className="text-[18px] font-medium text-white mb-1">{step.name}</h3>
                <p className="text-[14px] text-[rgba(255,255,255,0.58)]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 py-16 md:py-24 text-center">
        <h2 className="text-[32px] md:text-[42px] font-medium mb-6">Ready to start a project?</h2>
        <p className="text-body-large text-text-secondary mb-8 max-w-[45ch] mx-auto">
          Share your project details and Anirudh will respond with availability and next steps.
        </p>
        <Button href="/contact" variant="primary" size="lg">Book a Shoot</Button>
      </div>
    </motion.div>
  );
}
