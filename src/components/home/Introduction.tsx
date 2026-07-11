import { motion } from 'framer-motion';

export default function Introduction() {
  return (
    <section className="padding-section max-w-content mx-auto px-5 md:px-8 lg:px-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="text-text-secondary text-[14px] md:text-[15px] font-medium mb-8 md:mb-12 block">
          01 / Introduction
        </span>

        <h2 className="text-page-heading mb-6 max-w-[15ch]">
          Frames that move people.
        </h2>

        <p className="text-[20px] md:text-[24px] lg:text-[28px] leading-[1.4] text-text-charcoal mb-8 md:mb-12 max-w-[40ch]">
          Stories shaped through motion, light, timing, and observation.
        </p>

        <p className="text-body-large text-text-secondary max-w-[60ch] mb-16 md:mb-24">
          Anirudh Vats is a Delhi NCR-based cinematographer, photographer, and visual storyteller creating branded content, event films, product visuals, founder-led stories, podcasts, corporate shoots, and live-performance coverage.
        </p>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 border-t border-border-primary pt-12 md:pt-16">
          <div className="flex flex-col gap-2">
            <span className="text-[40px] md:text-[52px] font-medium leading-none text-text-near-black">4+</span>
            <span className="text-text-secondary text-[14px] md:text-[15px]">Years of Experience</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[40px] md:text-[52px] font-medium leading-none text-text-near-black">15+</span>
            <span className="text-text-secondary text-[14px] md:text-[15px]">Named Collaborations</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[40px] md:text-[52px] font-medium leading-none text-text-near-black">Lead</span>
            <span className="text-text-secondary text-[14px] md:text-[15px]">Media and Event Coverage</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
