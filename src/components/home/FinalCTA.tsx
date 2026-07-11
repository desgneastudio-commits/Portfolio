import { Button } from '../Button';

export default function FinalCTA() {
  return (
    <section className="py-[144px] md:py-[192px] max-w-content mx-auto px-5 md:px-8 lg:px-10 text-center">
      <h2 className="text-[40px] md:text-[52px] lg:text-[64px] font-medium tracking-tight mb-6 text-text-near-black">
        Have a story worth filming?
      </h2>
      <p className="text-body-large text-text-secondary max-w-[60ch] mx-auto mb-12">
        Available for brand films, event coverage, founder content, product visuals, university productions, and creative collaborations.
      </p>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button href="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
          Book a Shoot
        </Button>
        <Button href="mailto:anirudhvats308@gmail.com" variant="secondary" size="lg" className="w-full sm:w-auto">
          Email Anirudh
        </Button>
      </div>
    </section>
  );
}
