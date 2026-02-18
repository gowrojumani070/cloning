export function ClientLogos() {
  const logos = [
    'https://digitali360.com/public/images/spoors.webp',
    'https://digitali360.com/public/images/zudio.webp',
    'https://digitali360.com/public/images/mealo.webp',
    'https://digitali360.com/public/images/belive.webp',
    'https://digitali360.com/public/images/sreenidhigroup.webp',
    'https://digitali360.com/public/images/manapuram.webp',
    'https://digitali360.com/public/images/vakson.webp',
    'https://digitali360.com/public/images/teachmint.webp',
    'https://digitali360.com/public/images/aamdhane.webp',
  ];
  return (
    <section className="py-12 bg-[#1b1b1b] border-y border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex gap-12 overflow-hidden">
          <div className="flex gap-12 animate-marquee-slow">
            {[...logos, ...logos].map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt=""
                className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}