import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
export function Services() {
  const services = [
    {
      icon: 'https://digitali360.com/public/images/icon-service-1.webp',
      title: 'Performance Marketing',
      description:
        'Boost your growth with tailored campaigns, including Google Ads, LinkedIn Ads, and social media strategies.',
      link: '/services/performance-marketing',
    },
    {
      icon: 'https://digitali360.com/public/images/social-media-marketing-icon.webp',
      title: 'Social Media Marketing',
      description:
        'Engage your audience with strategic posts, creative campaigns, and impactful brand storytelling.',
      link: '/services/social-media-marketing',
    },
    {
      icon: 'https://digitali360.com/public/images/website-seo-icon.webp',
      title: 'Search Engine Optimization (SEO)',
      description:
        'Enhance visibility and traffic with expert keyword optimization and technical SEO strategies.',
      link: '/services/seo',
    },
    {
      icon: 'https://digitali360.com/public/images/web-search-result-found-icon.webp',
      title: 'Answer Engine Optimization (AEO)',
      description:
        'Optimize your content for AI-powered answer engines like ChatGPT and Google AI Overviews to appear in AI-generated answers.',
      link: '/services/answer-engine-optimization',
    },
    {
      icon: 'https://digitali360.com/public/images/website-seo-icon.webp',
      title: 'Generative Engine Optimization (GEO)',
      description:
        'Optimize your content for generative AI search engines that create new content, ensuring your brand is featured in AI-generated results.',
      link: '/services/generative-engine-optimization',
    },
    {
      icon: 'https://digitali360.com/public/images/desktop-mobile-icon.webp',
      title: 'Website Development',
      description:
        'Create user-friendly, responsive websites tailored to your business goals and brand identity.',
      link: '/services/website-development',
    },
    {
      icon: 'https://digitali360.com/public/images/mobile-app-dev-icon.webp',
      title: 'App Development',
      description:
        'Develop intuitive mobile apps to enhance user experience and boost customer satisfaction.',
      link: '/services/app-development',
    },
  ];
  return (
    <section className="py-20 lg:py-32 bg-[#1b1b1b]">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-6xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#ed1c24] text-sm uppercase tracking-wider mb-4">Our services</p>
          <div className="flex items-start justify-between gap-8">
            <h2 className="text-4xl lg:text-5xl font-light max-w-3xl">
              Digital Solutions by DigitalI360 to Elevate Your Brand
            </h2>
            <a
              href="/services"
              className="text-[#ed1c24] hover:text-[#ed1c24]/80 text-sm uppercase tracking-wider cursor-pointer whitespace-nowrap"
            >
              all services
            </a>
          </div>
          <p className="text-[#f5f5f4]/70 text-lg mt-6 max-w-3xl">
            At Digital i360, we empower businesses with innovative strategies and tools designed for
            sustainable growth and impactful engagement.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.a
              key={index}
              href={service.link}
              className="group bg-[#111111] rounded-[30px] p-8 border border-white/10 hover:border-[#ed1c24]/50 transition-all cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex items-start justify-between mb-6">
                <img src={service.icon} alt="" className="w-16 h-16" />
                <img
                  src="https://digitali360.com/public/images/arrow-accent.webp"
                  alt=""
                  className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <h3 className="text-xl font-bold mb-4 text-[#f5f5f4]">{service.title}</h3>
              <p className="text-[#f5f5f4]/70 leading-relaxed">{service.description}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}