import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const capabilities = [
  {
    num: "01",
    title: "Cinematography",
    desc: "Cinematic motion for brand films, products, and founder stories."
  },
  {
    num: "02",
    title: "Photography",
    desc: "High-end stills capturing the exact moment of peak action or emotion."
  },
  {
    num: "03",
    title: "Event Coverage",
    desc: "Comprehensive visual documentation for institutional and corporate events."
  },
  {
    num: "04",
    title: "Branded Content",
    desc: "Social-first narratives built for modern digital distribution."
  },
  {
    num: "05",
    title: "Editing and Delivery",
    desc: "Polished post-production, color grading, and final asset preparation."
  }
];

export default function Capabilities() {
  return (
    <section className="padding-section max-w-content mx-auto px-5 md:px-8 lg:px-10">
      <div className="mb-12 md:mb-20">
        <span className="text-text-secondary text-[14px] md:text-[15px] font-medium mb-8 block">
          04 / Capabilities
        </span>
        <h2 className="text-section-heading">
          Built for every stage of the story.
        </h2>
      </div>

      <div className="border-b border-border-primary">
        {capabilities.map((cap, i) => (
          <Link 
            key={i} 
            to="/services"
            className="group block py-7 md:py-0 border-t border-border-primary hover:bg-surface-light transition-colors duration-[280ms] focus-visible:outline-none focus-visible:bg-surface-light"
          >
            <div className="flex flex-col md:layout-grid items-start md:items-center min-h-[104px] px-2 md:px-4">
              <span className="text-[14px] font-medium text-text-muted group-hover:text-brand-red transition-colors duration-[280ms] md:col-span-1 lg:col-span-1 mb-2 md:mb-0">
                {cap.num}
              </span>
              <h3 className="text-[20px] md:text-[24px] font-medium text-text-near-black md:col-span-3 lg:col-span-4 transition-transform duration-[280ms] group-hover:translate-x-[6px] mb-2 md:mb-0">
                {cap.title}
              </h3>
              <p className="text-text-secondary text-[14px] md:text-[15px] md:col-span-3 lg:col-span-5 max-w-[45ch] mb-4 md:mb-0">
                {cap.desc}
              </p>
              <div className="md:col-span-1 lg:col-span-2 flex justify-start md:justify-end">
                <ArrowRight 
                  size={24} 
                  className="text-text-muted group-hover:text-text-near-black transition-all duration-[280ms] group-hover:translate-x-1"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
