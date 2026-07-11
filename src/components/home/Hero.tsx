import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../utils/cn';
import { projects } from '../../data/projects';

// Hero specifically wants these 5 projects
const heroProjectSlugs = ['chef-gauri', 'hyrox-training', 'du-startup-summit', 'prustler', 'live-stories'];
const heroProjects = heroProjectSlugs.map(slug => projects.find(p => p.slug === slug)!).filter(Boolean);

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Mobile scroll observer to update active index based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (!scrollRef.current) return;
      const scrollLeft = scrollRef.current.scrollLeft;
      const cardWidth = window.innerWidth * 0.84 + 10; // 84vw + 10px gap
      const index = Math.round(scrollLeft / cardWidth);
      if (index !== activeIndex) {
        setActiveIndex(index);
      }
    };
    
    const scrollContainer = scrollRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    }
    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleScroll);
      }
    };
  }, [activeIndex]);

  return (
    <section className="px-[12px] md:px-[12px] pt-[12px] pb-10">
      {/* Desktop Layout */}
      <div className="hidden md:flex gap-[2px] h-[calc(100svh-24px)] min-h-[760px] max-h-[960px] rounded-hero overflow-hidden">
        {heroProjects.map((project, index) => {
          const isActive = activeIndex === index;
          return (
            <Link
              key={project.id}
              to={`/work/${project.slug}`}
              className="relative group overflow-hidden block transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:z-10"
              style={{
                flexGrow: isActive ? 2.1 : 0.95,
                transitionDuration: '650ms',
                transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
              }}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-all duration-[650ms] ease-panel"
                style={{ 
                  backgroundImage: `url(${project.heroImage})`,
                  filter: isActive ? 'saturate(95%) brightness(94%)' : 'saturate(65%) brightness(76%)',
                  transform: isActive ? 'scale(1)' : 'scale(1.035)',
                }}
              />
              
              {/* Gradient Overlay */}
              <div 
                className={cn(
                  "absolute inset-0 transition-all duration-[650ms] ease-panel",
                  isActive 
                    ? "bg-gradient-to-t from-black/60 via-black/10 to-transparent" 
                    : "bg-gradient-to-t from-black/80 via-black/30 to-black/10"
                )}
              />

              {/* Content */}
              <div className="absolute left-[24px] right-[24px] bottom-[28px] text-white">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-[14px] font-medium opacity-80">0{index + 1}</span>
                  <div 
                    className="h-[2px] bg-brand-red transition-all duration-[650ms] ease-panel"
                    style={{ width: isActive ? '54px' : '0px', opacity: isActive ? 1 : 0 }}
                  />
                </div>
                
                <h2 className="text-[26px] md:text-[30px] font-medium leading-[1.08] mb-2 drop-shadow-sm flex items-center gap-3">
                  {project.title}
                  <ArrowUpRight 
                    size={24} 
                    className={cn(
                      "transition-all duration-[650ms] ease-panel",
                      isActive ? "translate-x-1 -translate-y-1 opacity-100" : "opacity-0 -translate-x-2 translate-y-2"
                    )}
                  />
                </h2>

                <div className="flex flex-col gap-2">
                  <span className="text-[12px] uppercase tracking-wider font-semibold opacity-90">
                    {project.categories.slice(0, 2).join(' · ')}
                  </span>
                  
                  <div 
                    className="overflow-hidden transition-all duration-[650ms] ease-panel"
                    style={{ maxHeight: isActive ? '40px' : '0px', opacity: isActive ? 1 : 0 }}
                  >
                    <p className="text-[13px] text-white/80 line-clamp-2 max-w-[90%]">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden">
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-[10px] px-5"
          style={{ scrollPaddingLeft: '20px' }}
        >
          {heroProjects.map((project, index) => (
            <Link
              key={project.id}
              to={`/work/${project.slug}`}
              className="relative shrink-0 w-[84vw] h-[68svh] min-h-[500px] snap-start rounded-[16px] overflow-hidden"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${project.heroImage})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute left-[20px] right-[20px] bottom-[24px] text-white">
                <span className="text-[12px] font-medium opacity-80 mb-2 block">0{index + 1}</span>
                <h2 className="text-[24px] font-medium leading-[1.08] mb-1 drop-shadow-sm">
                  {project.title}
                </h2>
                <span className="text-[11px] uppercase tracking-wider font-semibold opacity-90 block mb-3">
                  {project.categories.slice(0, 2).join(' · ')}
                </span>
                <p className="text-[13px] text-white/80 line-clamp-2">
                  {project.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Mobile Progress Indicator */}
        <div className="flex gap-2 justify-center mt-6 px-5">
          {heroProjects.map((_, i) => (
            <div 
              key={i} 
              className={cn(
                "h-[2px] rounded-full transition-all duration-300",
                i === activeIndex ? "w-[24px] bg-brand-red" : "w-[12px] bg-border-primary"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
