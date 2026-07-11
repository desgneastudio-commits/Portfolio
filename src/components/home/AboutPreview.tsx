import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function AboutPreview() {
  return (
    <section className="padding-section max-w-content mx-auto px-5 md:px-8 lg:px-10">
      <div className="layout-grid items-center">
        <div className="col-span-4 md:col-span-4 lg:col-span-6 rounded-media overflow-hidden mb-10 md:mb-0 aspect-[4/5] md:aspect-square lg:aspect-[4/3]">
          <img 
            src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop" 
            alt="Anirudh Vats on set" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8">
          <h2 className="text-[32px] md:text-[40px] font-medium leading-[1.1] text-text-near-black mb-6">
            Four years of learning by doing the work.
          </h2>
          <p className="text-body-large text-text-secondary mb-8 max-w-[45ch]">
            Anirudh’s experience began through university event coverage and developed into corporate shoots, founder-led content, product films, fitness productions, podcasts, live performances, fashion events, and institutional work.
          </p>
          <Link 
            to="/about" 
            className="inline-flex items-center gap-2 text-[16px] font-medium text-text-near-black hover:text-brand-red transition-colors group relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[1px] after:bg-brand-red after:scale-x-100 hover:after:scale-x-0 after:transition-transform after:origin-left"
          >
            More About Anirudh
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
