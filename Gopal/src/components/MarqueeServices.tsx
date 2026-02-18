export function MarqueeServices() {
  const services = [
    'Performance Marketing',
    'Social Media Marketing',
    'Search Engine Optimization',
    'AEO',
    'GEO',
    'Website Development',
    'App Development',
    'Performance Analytics',
    'Brand Identity Creation',
    'E-commerce Solutions',
    'Custom Web Solutions',
  ];
  return (
    <div className="py-8 overflow-hidden bg-[#1b1b1b] border-y border-white/10">
      <div className="flex gap-8 animate-marquee whitespace-nowrap">
        {[...services, ...services].map((service, index) => (
          <div key={index} className="flex items-center gap-8">
            <img
              src="https://digitali360.com/public/images/asterisk-icon.svg"
              alt=""
              className="w-6 h-6"
            />
            <span className="text-[#f5f5f4] text-xl font-light">{service}</span>
          </div>
        ))}
      </div>
    </div>
  );
}