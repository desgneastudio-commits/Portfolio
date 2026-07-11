import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxImage {
  url: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  initialIndex: number;
  onClose: () => void;
}

export default function Lightbox({ images, initialIndex, onClose }: LightboxProps) {
  const [current, setCurrent] = useState(initialIndex);

  const prev = useCallback(() => setCurrent(i => (i - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setCurrent(i => (i + 1) % images.length), [images.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, prev, next]);

  // Touch swipe
  let touchStartX = 0;
  const handleTouchStart = (e: React.TouchEvent) => { touchStartX = e.touches[0].clientX; };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const delta = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) delta > 0 ? next() : prev();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 z-10 w-[44px] h-[44px] flex items-center justify-center text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
        aria-label="Close lightbox"
      >
        <X size={22} />
      </button>

      {/* Counter */}
      <div className="absolute top-5 left-5 text-white/60 text-[14px] font-medium">
        {current + 1} / {images.length}
      </div>

      {/* Prev */}
      <button
        onClick={prev}
        className="absolute left-3 md:left-6 z-10 w-[44px] h-[44px] flex items-center justify-center text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
        aria-label="Previous image"
      >
        <ChevronLeft size={28} />
      </button>

      {/* Next */}
      <button
        onClick={next}
        className="absolute right-3 md:right-6 z-10 w-[44px] h-[44px] flex items-center justify-center text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
        aria-label="Next image"
      >
        <ChevronRight size={28} />
      </button>

      {/* Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full flex flex-col items-center justify-center px-16 py-16"
        >
          <img
            src={images[current].url}
            alt={images[current].caption || `Image ${current + 1}`}
            className="max-w-full max-h-[80vh] object-contain rounded-card"
          />
          {images[current].caption && (
            <p className="mt-4 text-white/60 text-[14px] text-center max-w-[60ch]">
              {images[current].caption}
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
