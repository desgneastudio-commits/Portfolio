import { motion } from 'framer-motion';
import { Button } from '../components/Button';

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 min-h-[80vh] flex flex-col items-center justify-center text-center py-20">
        {/* Large outlined 404 */}
        <div
          className="select-none font-medium leading-none text-border-primary mb-10"
          style={{
            fontSize: 'clamp(120px, 25vw, 300px)',
            WebkitTextStroke: '2px #DEDED8',
            color: 'transparent',
          }}
          aria-hidden="true"
        >
          404
        </div>

        <h1 className="text-[32px] md:text-[44px] font-medium mb-4 tracking-tight">
          This frame is missing.
        </h1>
        <p className="text-body-large text-text-secondary mb-10 max-w-[42ch]">
          The page may have moved, changed, or never entered the final cut.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button href="/" variant="primary" size="lg">Return Home</Button>
          <Button href="/work" variant="outline" size="lg">View Work</Button>
        </div>
      </div>
    </motion.div>
  );
}
