import { motion } from 'framer-motion';
export function Benefits() {
  const benefits = [
    {
      number: '01',
      icon: 'https://digitali360.com/public/images/icon-benefits-steps-1.svg',
      title: 'Customized Solutions',
      description:
        'We tailor our strategies to meet your unique business needs and ensure complete alignment with your goals.',
    },
    {
      number: '02',
      icon: 'https://digitali360.com/public/images/icon-benefits-steps-2.svg',
      title: 'Expert Team',
      description:
        'Our skilled professionals bring industry knowledge and creative innovation to deliver exceptional outcomes.',
    },
    {
      number: '03',
      icon: 'https://digitali360.com/public/images/icon-benefits-steps-1.svg',
      title: 'Data-Driven Insights',
      description:
        'We leverage analytics to refine strategies, optimize performance, and deliver measurable results.',
    },
    {
      number: '04',
      icon: 'https://digitali360.com/public/images/icon-benefits-steps-4.svg',
      title: 'Dedicated Support',
      description:
        'We offer ongoing assistance and maintenance to ensure your digital solutions perform at their best.',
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
          <p className="text-[#ed1c24] text-sm uppercase tracking-wider mb-4">key benefits</p>
          <h2 className="text-4xl lg:text-5xl font-light max-w-3xl">
            Discover the advantages of choosing DigitalI360 today
          </h2>
          <p className="text-[#f5f5f4]/70 text-lg mt-6 max-w-3xl">
            Experience exceptional creativity, data-driven strategies, and dedicated support to
            achieve outstanding results for your brand.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="bg-[#111111] rounded-[30px] p-8 border border-white/10 relative overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex items-start gap-6 relative z-10">
                <div className="flex-shrink-0">
                  <span className="text-6xl font-bold text-[#ed1c24]">{benefit.number}</span>
                </div>
                <div className="flex-1">
                  <img src={benefit.icon} alt="" className="w-12 h-12 mb-4" />
                  <h3 className="text-2xl font-bold mb-3 text-[#f5f5f4]">{benefit.title}</h3>
                  <p className="text-[#f5f5f4]/70 leading-relaxed">{benefit.description}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-[#ed1c24]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}