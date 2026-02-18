import { motion } from 'framer-motion';
export function Expertise() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-light mb-16 text-center">
            Expertise that drives digital success
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-8">
              <div>
                <h3 className="text-6xl font-bold text-[#ed1c24] mb-2">+60%</h3>
                <p className="text-[#f5f5f4]/70">
                  By optimizing your website for search engines.
                </p>
              </div>
              <div>
                <h3 className="text-6xl font-bold text-[#ed1c24] mb-2">+30%</h3>
                <p className="text-[#f5f5f4]/70">
                  Rise in revenue as more visitors convert into paying customers.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-bold mb-3 text-[#f5f5f4]">
                  Website & App Development:
                </h4>
                <p className="text-[#f5f5f4]/70 leading-relaxed">
                  Our website and app development services focus on creating responsive,
                  user-friendly platforms. With optimized designs and seamless functionality, we
                  ensure your digital assets support your business growth and enhance user
                  experience.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-3 text-[#f5f5f4]">Digital Marketing:</h4>
                <p className="text-[#f5f5f4]/70 leading-relaxed">
                  Our digital marketing services are designed to maximize your brand's online
                  presence. From targeted campaigns to audience engagement strategies, we help boost
                  visibility, drive traffic, and increase conversions effectively.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[#1b1b1b] rounded-[30px] p-8 border border-white/10">
            <h3 className="text-2xl font-bold mb-4 text-[#f5f5f4]">
              Content Creation and Strategy
            </h3>
            <p className="text-[#f5f5f4]/70 leading-relaxed">
              High-quality, engaging content across blogs, videos, and graphics designed to
              captivate and retain audiences.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}