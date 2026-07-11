import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '../utils/cn';
import { Button } from './Button';

const navLinks = [
  { name: 'Work', path: '/work' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Handle transparent to white transition
      setIsScrolled(currentScrollY > 40);

      // Handle hide/show on scroll
      if (currentScrollY > 160 && currentScrollY > lastScrollY && !isMobileMenuOpen) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled ? 'bg-[#F7F7F3]/80 backdrop-blur-[16px] border-b border-border-primary' : 'bg-transparent',
          isHidden ? '-translate-y-full' : 'translate-y-0'
        )}
      >
        <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 h-[64px] md:h-[72px] lg:h-[80px] flex items-center justify-between">
          <Link to="/" className="text-xl md:text-2xl font-semibold tracking-tight hover:opacity-80 transition-opacity">
            AV
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-[30px]">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-[12px] font-medium uppercase tracking-[0.05em] transition-colors duration-280",
                  location.pathname === link.path ? "text-brand-red" : "text-text-near-black hover:text-brand-red"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Button href="/contact" variant="primary">Book a Shoot</Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden w-[44px] h-[44px] flex items-center justify-center -mr-2 text-text-near-black"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-primary-bg pt-[100px] px-5 pb-10 flex flex-col justify-between"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    to={link.path}
                    className={cn(
                      "text-[40px] leading-tight font-medium tracking-tight",
                      location.pathname === link.path ? "text-brand-red" : "text-text-near-black"
                    )}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-1 text-[15px] text-text-secondary">
                <p>Anirudh Vats</p>
                <p>Delhi NCR, India</p>
                <a href="mailto:anirudhvats308@gmail.com" className="hover:text-text-near-black transition-colors">anirudhvats308@gmail.com</a>
                <a href="tel:+917834970113" className="hover:text-text-near-black transition-colors">+91 78349 70113</a>
              </div>
              <Button href="/contact" variant="primary" className="w-full h-[54px] text-[16px]">Book a Shoot</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
