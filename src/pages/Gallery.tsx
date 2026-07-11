import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lightbox from '../components/Lightbox';

// Gallery images – mix of cinematic Unsplash shots
const galleryImages = [
  { url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop', caption: 'Chef Gauri — Kitchen Stories' },
  { url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop', caption: 'HYROX Training — Action Coverage' },
  { url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop', caption: 'DU Startup Summit — Keynote' },
  { url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop', caption: 'Prustler — Product Detail' },
  { url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop', caption: 'Live Stories — Performance' },
  { url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1974&auto=format&fit=crop', caption: 'Nova Perfumes — Product Visual' },
  { url: 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=1932&auto=format&fit=crop', caption: 'Corporate Event — Panel' },
  { url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop', caption: 'Delhi Fashion Shows — Runway' },
  { url: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop', caption: 'Behind the Lens' },
  { url: 'https://images.unsplash.com/photo-1590177741369-0414169c9bba?q=80&w=2070&auto=format&fit=crop', caption: 'Showreel Frame' },
  { url: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=2070&auto=format&fit=crop', caption: 'Event Coverage — Crowd' },
  { url: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?q=80&w=2070&auto=format&fit=crop', caption: 'Portrait — Natural Light' },
];

// Mosaic layout rows (col-span out of 12)
const mosaicLayout = [
  // Row 1: 8 + 4
  { span: 'col-span-12 md:col-span-8', aspect: 'aspect-[16/10]' },
  { span: 'col-span-12 md:col-span-4', aspect: 'aspect-[4/5]' },
  // Row 2: 4 + 4 + 4
  { span: 'col-span-12 sm:col-span-6 md:col-span-4', aspect: 'aspect-square' },
  { span: 'col-span-12 sm:col-span-6 md:col-span-4', aspect: 'aspect-square' },
  { span: 'col-span-12 sm:col-span-12 md:col-span-4', aspect: 'aspect-square' },
  // Row 3: 4 + 8
  { span: 'col-span-12 md:col-span-4', aspect: 'aspect-[4/5]' },
  { span: 'col-span-12 md:col-span-8', aspect: 'aspect-[16/10]' },
  // Row 4: 6 + 6
  { span: 'col-span-12 md:col-span-6', aspect: 'aspect-[4/3]' },
  { span: 'col-span-12 md:col-span-6', aspect: 'aspect-[4/3]' },
  // Row 5: 5 + 3 + 4
  { span: 'col-span-12 md:col-span-5', aspect: 'aspect-[5/4]' },
  { span: 'col-span-6 md:col-span-3', aspect: 'aspect-square' },
  { span: 'col-span-6 md:col-span-4', aspect: 'aspect-square' },
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Page Header */}
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 pt-16 pb-12 md:pt-24 md:pb-16">
        <h1 className="text-page-heading mb-4">Gallery</h1>
        <p className="text-body-large text-text-secondary max-w-[55ch]">
          Frames from events, products, founders, performances, people, and production moments.
        </p>
      </div>

      {/* Mosaic Grid */}
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 pb-24 md:pb-32">
        <div className="grid grid-cols-12 gap-2 md:gap-2">
          {galleryImages.map((img, i) => {
            const layout = mosaicLayout[i % mosaicLayout.length];
            return (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`${layout.span} ${layout.aspect} relative overflow-hidden rounded-[12px] md:rounded-[14px] group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2`}
                onClick={() => setLightboxIndex(i)}
                aria-label={`Open ${img.caption || `image ${i + 1}`} in lightbox`}
              >
                <img
                  src={img.url}
                  alt={img.caption || `Gallery image ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.018]"
                  loading="lazy"
                />
                {/* Caption overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-400 flex items-end p-4">
                  <p className="text-white text-[13px] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-1 group-hover:translate-y-0 transition-transform">
                    {img.caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={galleryImages}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
