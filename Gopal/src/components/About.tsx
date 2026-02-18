import { motion } from 'framer-motion';
export function About() {
  const features = [
    {
      icon: 'https://digitali360.com/public/images/icon-about-agency-1.svg',
      title: 'your success, our mission',
      description:
        'We define our success by the success of our clients. With an unwavering commitment to quality and results, our mission is to deliver impactful digital solutions that drive meaningful growth.',
    },
    {
      icon: 'https://digitali360.com/public/images/icon-about-agency-2.svg',
      title: 'creators of digital excellence',
      description:
        'Excellence and creativity are at the heart of everything we do. We craft tailored digital solutions that not only meet your expectations but also elevate your brand to new heights.',
    },
    {
      icon: 'https://digitali360.com/public/images/icon-about-agency-3.svg',
      title: 'innovating the digital landscape',
      description:
        'Driven by a passion for creativity and technology, our team of digital experts is reshaping how brands connect with their audiences, ensuring innovation at every step.',
    },
    {
      icon: 'https://digitali360.com/public/images/icon-about-agency-4.svg',
      title: 'helping brands thrive online',
      description:
        'Our goal is simple: to empower brands to succeed in the digital world. We build lasting relationships with our clients and create personalized strategies that deliver real results.',
    },
  ];
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Rotating background decoration */}
      <div
        className="animate-circlerotate pointer-events-none"
        style={{
          position: 'absolute',
          left: '-120px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '386px',
          height: '400px',
          backgroundImage: "url('/videos/about-agency-bg.png')",
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'left center',
          backgroundSize: 'contain',
          opacity: 0.5,
          zIndex: 0,
        }}
      />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#ed1c24] text-sm uppercase tracking-wider mb-4">about agency</p>
            <div className="flex items-start justify-between gap-8">
              <h2 className="text-4xl lg:text-5xl font-light max-w-3xl">
                Crafting unique digital experiences that elevate your brand
              </h2>
              <a
                href="/about"
                className="text-[#ed1c24] hover:text-[#ed1c24]/80 text-sm uppercase tracking-wider cursor-pointer whitespace-nowrap"
              >
                more about
              </a>
            </div>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-[#1b1b1b] rounded-[30px] p-8 border border-white/10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <img src={feature.icon} alt="" className="w-16 h-16 mb-6" />
                <h3 className="text-xl font-bold mb-4 text-[#f5f5f4]">{feature.title}</h3>
                <p className="text-[#f5f5f4]/70 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}