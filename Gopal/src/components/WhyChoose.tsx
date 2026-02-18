import { motion } from 'framer-motion';
export function WhyChoose() {
  const features = [
    {
      title: 'Insight-Driven Approach',
      description:
        'We use data and analytics to create solutions that are practical, efficient, and aligned with your business goals.',
    },
    {
      title: 'Affordable Pricing',
      description:
        'Our services are designed to provide exceptional quality at prices that fit your budget, ensuring maximum value for your investment.',
    },
    {
      title: 'Trusted and Transparent Practices',
      description:
        'We uphold transparency and professionalism in every project, ensuring trust and long-term partnerships with our clients.',
    },
  ];
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#ed1c24] text-sm uppercase tracking-wider mb-4">
              Why Choose Digital i360
            </p>
            <h2 className="text-4xl lg:text-5xl font-light max-w-3xl">
              Expertise for your digital growth journey
            </h2>
            <p className="text-[#f5f5f4]/70 text-lg mt-6 max-w-3xl">
              At Digital i360, we focus on providing practical digital solutions that meet your
              business needs. Our goal is to deliver strategies that bring results while
              maintaining quality and trust. Let Digital i360 help your business grow with simple,
              effective, and result-oriented digital strategies.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="bg-[#1b1b1b] rounded-[30px] p-8 border border-white/10"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <h3 className="text-xl font-bold mb-3 text-[#f5f5f4]">{feature.title}</h3>
                  <p className="text-[#f5f5f4]/70 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://digitali360.com/public/images/why-choose-image.jpg"
                alt="Why Choose Digital i360"
                className="rounded-[30px] w-full"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}