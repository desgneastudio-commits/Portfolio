import { motion } from 'framer-motion';
import { Button } from '../components/Button';

const timeline = [
  { year: '2020–21', role: 'College Event Photographer and Videographer', desc: 'Started documenting institutional events, building visual instincts through real coverage.' },
  { year: '2021–22', role: 'College Media Society Leader', desc: 'Led the entire media team, coordinated photography and video assignments, managed full event documentation.' },
  { year: '2022', role: 'Freelance Cinematographer and Photographer', desc: 'Expanded into commercial work — branded content, product shoots, corporate events.' },
  { year: '2023', role: 'Automobile Workshop — Content Expert', desc: '4-month content production engagement creating systematic visual documentation of restoration work.' },
  { year: '2023', role: 'DU Startup Summit — Lead Photographer and Videographer', desc: 'Comprehensive visual coverage for one of Delhi University\'s major entrepreneurship events.' },
  { year: '2023', role: 'Shikha Dhawan E-Cafe — Lead Photographer and Videographer', desc: 'Brand photography, lifestyle content, and social-ready video production.' },
  { year: '2023', role: 'Amity Team France — Lead Photographer and Videographer', desc: 'International institutional collaboration documentation and event coverage.' },
];

const principles = [
  { num: '01', title: 'Observe Before Shooting', desc: 'Every great frame begins before the camera is raised. Understanding the space, the light, and the people creates intentional images rather than reactive ones.' },
  { num: '02', title: 'Tell the Complete Story', desc: 'A single strong image matters, but the complete narrative — across every shot, edit, and delivery — is what serves the client.' },
  { num: '03', title: 'Stay Reliable Under Pressure', desc: 'Events move fast. Productions have constraints. The best work happens when you remain calm, adaptable, and prepared for anything.' },
];

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 pt-16 md:pt-24 pb-16 md:pb-24">
        <div className="layout-grid items-start">
          {/* Image */}
          <div className="col-span-4 md:col-span-4 lg:col-span-6 rounded-hero overflow-hidden mb-12 md:mb-0">
            <div className="aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5] relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop"
                alt="Anirudh Vats — Cinematographer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Text */}
          <div className="col-span-4 md:col-span-3 md:col-start-6 lg:col-span-5 lg:col-start-8 flex flex-col justify-center">
            <span className="text-metadata text-text-muted mb-6 block">Cinematographer · Delhi NCR</span>
            <h1 className="text-page-heading mb-8 max-w-[16ch]">
              Four years of learning by doing the work.
            </h1>
            <p className="text-body-large text-text-secondary leading-relaxed mb-8 max-w-[48ch]">
              Anirudh Vats is a cinematographer, photographer, and videographer with four years of experience across event coverage, branded content, product visuals, founder-led stories, podcasts, live performances, fashion shows, corporate shoots, and university productions.
            </p>
            <p className="text-body text-text-secondary leading-relaxed max-w-[48ch]">
              His journey began through college media coverage, where he later led the media society and coordinated complete visual documentation for major institutional events. Since then, he has collaborated with founders, universities, corporate teams, fitness studios, performers, product brands, and community organisations.
            </p>
          </div>
        </div>
      </div>

      {/* Experience Timeline */}
      <div className="bg-surface-light py-16 md:py-24">
        <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10">
          <h2 className="text-section-heading mb-12 md:mb-16">Experience</h2>
          <div className="flex flex-col gap-0 border-t border-border-primary">
            {timeline.map((item, i) => (
              <div key={i} className="layout-grid py-6 md:py-8 border-b border-border-primary">
                <div className="col-span-1 md:col-span-2 lg:col-span-2">
                  <span className="text-metadata text-text-muted">{item.year}</span>
                </div>
                <div className="col-span-3 md:col-span-5 lg:col-span-6">
                  <h3 className="text-[16px] md:text-[18px] font-medium mb-2">{item.role}</h3>
                  <p className="text-body text-text-secondary max-w-[55ch]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Working Principles */}
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 py-16 md:py-24">
        <h2 className="text-section-heading mb-12 md:mb-16">Working Principles</h2>
        <div className="flex flex-col gap-0">
          {principles.map((p, i) => (
            <div key={i} className="layout-grid py-8 md:py-10 border-b border-border-primary first:border-t">
              <span className="col-span-1 text-metadata text-brand-red mt-1">{p.num}</span>
              <div className="col-span-3 md:col-span-4 lg:col-span-4">
                <h3 className="text-[20px] md:text-[24px] font-medium mb-3">{p.title}</h3>
                <p className="text-body text-text-secondary max-w-[50ch]">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recognition */}
      <div className="bg-surface-light py-12 md:py-16">
        <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10">
          <div className="layout-grid items-center">
            <div className="col-span-4 md:col-span-5 lg:col-span-6 mb-8 md:mb-0">
              <span className="text-metadata text-brand-red mb-4 block">Recognition</span>
              <h2 className="text-[28px] md:text-[36px] font-medium mb-4 max-w-[18ch]">
                Recognised for excellence in visual coverage.
              </h2>
              <p className="text-body-large text-text-secondary max-w-[45ch]">
                Received a memento from DRR Geetika for excellent photography at the Rotaract District 3011 installation ceremony.
              </p>
            </div>
            <div className="col-span-4 md:col-span-3 lg:col-span-4 lg:col-start-9">
              <div className="p-6 md:p-8 bg-brand-red-pale border border-brand-red/20 rounded-card">
                <blockquote className="text-[18px] md:text-[20px] font-medium text-text-near-black leading-snug mb-4">
                  "Excellent photography at the Rotaract District 3011 installation ceremony."
                </blockquote>
                <cite className="text-metadata text-brand-red-accessible not-italic">— DRR Geetika</cite>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 py-16 md:py-24 text-center">
        <h2 className="text-[32px] md:text-[42px] font-medium mb-6">Ready to collaborate?</h2>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button href="/contact" variant="primary" size="lg">Book a Shoot</Button>
          <Button href="/work" variant="outline" size="lg">View Work</Button>
        </div>
      </div>
    </motion.div>
  );
}
