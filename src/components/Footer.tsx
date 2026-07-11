import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-bg-cinematic text-[#EFEFEB] pt-[80px] pb-[32px]">
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10">
        <div className="layout-grid mb-16 md:mb-24">
          
          {/* Left Column */}
          <div className="col-span-4 md:col-span-3 lg:col-span-4 mb-10 md:mb-0">
            <h3 className="text-[20px] font-medium tracking-tight mb-2">ANIRUDH VATS</h3>
            <p className="text-[14px] text-[rgba(255,255,255,0.58)]">Cinematographer &middot; Photographer &middot; Videographer</p>
          </div>

          {/* Center Column */}
          <div className="col-span-2 md:col-span-2 lg:col-span-4">
            <nav className="flex flex-col gap-3 text-[15px]">
              <Link to="/work" className="hover:text-brand-red transition-colors w-fit">Work</Link>
              <Link to="/gallery" className="hover:text-brand-red transition-colors w-fit">Gallery</Link>
              <Link to="/about" className="hover:text-brand-red transition-colors w-fit">About</Link>
              <Link to="/services" className="hover:text-brand-red transition-colors w-fit">Services</Link>
              <Link to="/contact" className="hover:text-brand-red transition-colors w-fit">Contact</Link>
            </nav>
          </div>

          {/* Right Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-4">
            <div className="flex flex-col gap-3 text-[15px] md:items-end">
              <a href="mailto:anirudhvats308@gmail.com" className="hover:text-brand-red transition-colors">Email</a>
              <a href="tel:+917834970113" className="hover:text-brand-red transition-colors">Phone</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-red transition-colors">Instagram</a>
              <a href="https://vimeo.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-red transition-colors">Showreel</a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[rgba(255,255,255,0.16)] text-[12px] text-[rgba(255,255,255,0.58)]">
          <p>&copy; {new Date().getFullYear()} Anirudh Vats</p>
          <p className="hidden md:block">Delhi NCR, India</p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="mt-4 md:mt-0 hover:text-[#EFEFEB] transition-colors"
          >
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
