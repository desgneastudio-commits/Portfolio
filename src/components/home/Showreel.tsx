import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function Showreel() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && isPlaying && videoRef.current) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.1 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => observer.disconnect();
  }, [isPlaying]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="padding-section max-w-content mx-auto px-5 md:px-8 lg:px-10">
      <div className="mb-10 md:mb-16">
        <span className="text-text-secondary text-[14px] md:text-[15px] font-medium mb-8 block">
          03 / Showreel
        </span>
        <h2 className="text-section-heading">
          See the work in motion.
        </h2>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-video w-full rounded-media overflow-hidden bg-bg-cinematic cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
        onClick={togglePlay}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onKeyDown={(e) => e.key === 'Enter' && togglePlay()}
        tabIndex={0}
        role="button"
        aria-label="Play showreel"
      >
        {/* Placeholder Video */}
        <video 
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1590177741369-0414169c9bba?q=80&w=2070&auto=format&fit=crop"
        >
          {/* Note: Provide a real video source here */}
        </video>

        <div className={cn(
          "absolute inset-0 bg-black/20 transition-opacity duration-500",
          isPlaying ? "opacity-0" : "opacity-100 group-hover:bg-black/10"
        )} />

        {/* Custom Play Button */}
        <div className={cn(
          "absolute inset-0 flex items-center justify-center transition-transform duration-300",
          isPlaying ? "scale-90 opacity-0" : "scale-100 opacity-100"
        )}>
          <div className={cn(
            "flex items-center justify-center rounded-full transition-colors duration-300 w-[60px] h-[60px] md:w-[76px] md:h-[76px]",
            isHovered ? "bg-brand-red text-white" : "bg-white text-black"
          )}>
            <Play size={28} className="translate-x-1" fill="currentColor" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
