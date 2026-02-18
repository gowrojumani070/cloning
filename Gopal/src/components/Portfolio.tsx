import { motion } from 'framer-motion';
import { useState } from 'react';
export function Portfolio() {
  const [activeTab, setActiveTab] = useState('all');
  const projects = [
    {
      title: 'Dynamic E-commerce Platform',
      category: 'web design',
      image: 'https://picsum.photos/id/201/600/400',
    },
    {
      title: 'innovative identity design',
      category: 'digital marketing',
      image: 'https://picsum.photos/id/202/600/400',
    },
    {
      title: 'dynamic digital campaign',
      category: 'SEO & analytics',
      image: 'https://picsum.photos/id/203/600/400',
    },
    {
      title: 'impactful content creation',
      category: 'branding & identity',
      image: 'https://picsum.photos/id/204/600/400',
    },
    {
      title: 'innovative identity design',
      category: 'web design',
      image: 'https://picsum.photos/id/205/600/400',
    },
    {
      title: 'interactive website redesign',
      category: 'branding & identity',
      image: 'https://picsum.photos/id/206/600/400',
    },
  ];
  const tabs = [
    { id: 'all', label: 'all' },
    { id: 'branding', label: 'Branding & Identity' },
    { id: 'web', label: 'Web Design' },
    { id: 'marketing', label: 'Digital Marketing' },
    { id: 'seo', label: 'SEO & Analytics' },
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
          <p className="text-[#ed1c24] text-sm uppercase tracking-wider mb-4">portfolio</p>
          <h2 className="text-4xl lg:text-5xl font-light max-w-3xl mb-8">
            Brands with cutting-edge digital solutions & design
          </h2>
          <p className="text-[#f5f5f4]/70 text-lg max-w-3xl">
            Empowering brands through innovative digital strategies, immersive design, and tailored
            solutions that drive growth and engagement.
          </p>
        </motion.div>
        <div className="max-w-6xl mx-auto mb-12">
          <div className="flex flex-wrap gap-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2 rounded-full cursor-pointer transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#ed1c24] text-white'
                    : 'bg-[#111111] text-[#f5f5f4] hover:bg-[#111111]/80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="relative overflow-hidden rounded-[30px] mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-[300px] object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-[#ed1c24] text-sm mb-2">{project.category}</p>
              <h3 className="text-xl font-bold text-[#f5f5f4]">{project.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}