import { motion } from 'framer-motion';
export function Process() {
  const steps = [
    {
      number: '01',
      title: 'Discovery Phase',
      description:
        'We begin with an in-depth consultation to understand your brand, goals, and target audience.',
      icon: 'https://digitali360.com/public/images/icon-work-process-1.svg',
    },
    {
      number: '02',
      title: 'Strategy Development',
      description:
        'We craft a tailored strategy based on market trends, data analysis, and your objectives.',
      icon: 'https://digitali360.com/public/images/icon-work-process-2.svg',
    },
    {
      number: '03',
      title: 'Implementation',
      description:
        'We execute the strategy with precision, ensuring every element aligns with your goals.',
      icon: 'https://digitali360.com/public/images/icon-work-process-3.svg',
    },
    {
      number: '04',
      title: 'Feedback & Optimization',
      description:
        'We analyze results, gather feedback, and refine strategies to ensure ongoing success.',
      icon: 'https://digitali360.com/public/images/icon-work-process-3.svg',
    },
  ];
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-6xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#ed1c24] text-sm uppercase tracking-wider mb-4">how it work</p>
          <h2 className="text-4xl lg:text-5xl font-light max-w-3xl">
            Our proven process for achieving success
          </h2>
          <p className="text-[#f5f5f4]/70 text-lg mt-6 max-w-3xl">
            Our proven process combines research, strategy, and creativity to deliver tailored
            solutions that drive measurable results.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <motion.a
              key={index}
              href="/contact"
              className="group bg-[#1b1b1b] rounded-[30px] p-8 border border-white/10 hover:border-[#ed1c24]/50 transition-all cursor-pointer relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-[#ed1c24] text-sm uppercase tracking-wider mb-2">Step</p>
                  <h3 className="text-5xl font-bold text-[#f5f5f4]">{step.number}</h3>
                </div>
                <img
                  src="https://digitali360.com/public/images/arrow-white.svg"
                  alt=""
                  className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <h4 className="text-2xl font-bold mb-3 text-[#f5f5f4]">{step.title}</h4>
              <p className="text-[#f5f5f4]/70 leading-relaxed mb-6">{step.description}</p>
              <img src={step.icon} alt="" className="w-16 h-16 absolute bottom-8 right-8 opacity-20" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}