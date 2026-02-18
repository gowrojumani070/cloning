import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
export function Testimonials() {
  const benefits = [
    {
      icon: 'https://digitali360.com/public/images/icon-testimonial-benefits-1.svg',
      title: 'Affordable',
      features: ['Competitive fees', 'Flexible packages'],
    },
    {
      icon: 'https://digitali360.com/public/images/icon-testimonial-benefits-2.svg',
      title: 'Integration',
      features: ['Collaborations', 'Run your own nodes'],
    },
    {
      icon: 'https://digitali360.com/public/images/icon-testimonial-benefits-3.svg',
      title: 'Data Security',
      features: ['Data protection', 'Reliable encryption'],
    },
    {
      icon: 'https://digitali360.com/public/images/icon-testimonial-benefits-4.svg',
      title: '24 X 7 Support',
      features: ['Always available', 'Dedicated support'],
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
            <p className="text-[#ed1c24] text-sm uppercase tracking-wider mb-4">testimonials</p>
            <div className="flex items-start justify-between gap-8 mb-8">
              <h2 className="text-4xl lg:text-5xl font-light max-w-3xl">
                Read what they have to say about working with us
              </h2>
              <a
                href="/testimonials"
                className="text-[#ed1c24] hover:text-[#ed1c24]/80 text-sm uppercase tracking-wider cursor-pointer whitespace-nowrap"
              >
                all testimonials
              </a>
            </div>
            <p className="text-[#f5f5f4]/70 text-lg max-w-3xl">
              Discover how our clients have achieved success through our innovative solutions and
              dedicated support.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <motion.div
              className="bg-[#1b1b1b] rounded-[30px] p-8 border border-white/10"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-5xl font-bold text-[#f5f5f4]">4.9</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#ed1c24] text-[#ed1c24]" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-[#f5f5f4]/70 mb-4">(40+ Reviews)</p>
              <h3 className="text-xl font-bold mb-6 text-[#f5f5f4]">
                Customer experiences that speak for themselves
              </h3>
              <div className="flex -space-x-4">
                {[
                  'https://digitali360.com/public/images/satisfy-client-img-1.jpg',
                  'https://digitali360.com/public/images/satisfy-client-img-2.jpg',
                  'https://digitali360.com/public/images/satisfy-client-img-3.jpg',
                  'https://digitali360.com/public/images/satisfy-client-img-4.jpg',
                  'https://digitali360.com/public/images/satisfy-client-img-5.jpg',
                ].map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt=""
                    className="w-12 h-12 rounded-full border-2 border-[#1b1b1b]"
                  />
                ))}
              </div>
            </motion.div>
            <motion.div
              className="bg-[#1b1b1b] rounded-[30px] p-8 border border-white/10 relative"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://digitali360.com/public/images/icon-testimonial-logo.svg"
                alt=""
                className="absolute top-8 right-8 w-12 h-12 opacity-20"
              />
              <p className="text-[#f5f5f4] text-lg leading-relaxed mb-6">
                The team transformed our brand's online presence with creativity and precision. The
                results exceeded our expectations! Their digital marketing strategies helped us
                reach a broader audience and significantly boosted our sales.
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="https://digitali360.com/public/images/author-1.jpg"
                  alt="Sarah Mitchell"
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <h4 className="text-lg font-bold text-[#f5f5f4]">Sarah Mitchell</h4>
                  <p className="text-[#f5f5f4]/70">Marketing Director</p>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="bg-[#1b1b1b] rounded-[30px] p-6 border border-white/10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <img src={benefit.icon} alt="" className="w-12 h-12 mb-4" />
                <h3 className="text-lg font-bold mb-3 text-[#f5f5f4]">{benefit.title}</h3>
                <ul className="space-y-2">
                  {benefit.features.map((feature, i) => (
                    <li key={i} className="text-[#f5f5f4]/70 text-sm">
                      • {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}