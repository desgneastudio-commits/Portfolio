export default function Leadership() {
  const events = [
    "Amalgam", "Rena Tech × 2", "Advocates Meet", 
    "MBA Orientation", "BBA Orientation", "BCA Orientation", 
    "Amity Team France Event"
  ];

  return (
    <section className="padding-section bg-surface-light">
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10">
        <div className="layout-grid">
          <div className="col-span-4 md:col-span-4 lg:col-span-5 mb-10 md:mb-0">
            <h2 className="text-[32px] md:text-[40px] font-medium leading-[1.1] text-text-near-black max-w-[15ch] mb-6">
              Coverage that never misses the moment.
            </h2>
            <p className="text-body text-text-secondary mb-10">
              Anirudh led his college media society, coordinated photography and video teams, assigned event responsibilities, and managed complete visual coverage across major institutional and cultural events.
            </p>
            
            <div className="p-6 md:p-8 bg-brand-red-pale border border-brand-red/20 rounded-card">
              <h3 className="text-[14px] uppercase tracking-wider font-semibold text-brand-red-hover mb-3">
                Recognition
              </h3>
              <p className="text-[15px] leading-relaxed text-text-charcoal font-medium">
                Received a memento from DRR Geetika for excellent photography at the Rotaract District 3011 installation ceremony.
              </p>
            </div>
          </div>
          
          <div className="col-span-4 md:col-span-3 md:col-start-6 lg:col-span-4 lg:col-start-8">
            <h3 className="text-[14px] uppercase tracking-wider font-semibold text-text-muted mb-6">
              Key Institutional Coverage
            </h3>
            <ul className="flex flex-col gap-4 border-l border-border-primary pl-6">
              {events.map((event, i) => (
                <li key={i} className="text-[16px] md:text-[18px] text-text-near-black font-medium relative before:absolute before:left-[-29px] before:top-[10px] before:w-[6px] before:h-[6px] before:bg-brand-red before:rounded-full before:opacity-0 hover:before:opacity-100 before:transition-opacity">
                  {event}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
