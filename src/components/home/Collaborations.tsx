export default function Collaborations() {
  const brands = [
    "Chef Gauri", "Dell", "Amity University", "Delhi University",
    "Viral Pitch", "Prustler", "TNP", "Nova Perfumes",
    "Rotaract District 3011", "Avyukt Band", "Shikha Dhawan E-Cafe", "Calisthenics Studio"
  ];

  return (
    <section className="padding-section-compact max-w-content mx-auto px-5 md:px-8 lg:px-10 overflow-hidden">
      <div className="flex flex-wrap gap-x-8 gap-y-4 md:gap-x-12 md:gap-y-6 lg:gap-x-16 lg:gap-y-8 justify-center items-center text-center">
        {brands.map((brand, index) => (
          <div 
            key={index}
            className="group relative cursor-default text-[24px] md:text-[32px] lg:text-[40px] font-medium tracking-tight text-text-muted transition-colors duration-300 hover:text-text-near-black flex items-center"
          >
            {brand}
            <span className="absolute -right-4 top-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-brand-red opacity-0 scale-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 md:-right-6 md:w-[8px] md:h-[8px]" />
          </div>
        ))}
      </div>
    </section>
  );
}
