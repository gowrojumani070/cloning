import { motion } from 'framer-motion';
export function Blog() {
  const posts = [
    {
      image: 'https://digitali360.com/public/images/post-1.jpg',
      title: 'UI/UX Design Principles for Better User Engagement',
      link: '/blog/ui-ux-design-principles',
    },
    {
      image: 'https://digitali360.com/public/images/post-2.jpg',
      title: 'Why Your Business Needs a Mobile-Optimized Website',
      link: '/blog/mobile-optimized-website',
    },
    {
      image: 'https://digitali360.com/public/images/post-3.jpg',
      title: 'Content Marketing Essentials for Growing Your Brand',
      link: '/blog/content-marketing-essentials',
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
          <p className="text-[#ed1c24] text-sm uppercase tracking-wider mb-4">latest news</p>
          <h2 className="text-4xl lg:text-5xl font-light max-w-3xl">
            Insights on digital innovation and growth
          </h2>
          <p className="text-[#f5f5f4]/70 text-lg mt-6 max-w-3xl">
            Explore the latest trends, strategies, and tools driving digital innovation and helping
            businesses thrive in a rapidly evolving digital landscape.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {posts.map((post, index) => (
            <motion.a
              key={index}
              href={post.link}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="relative overflow-hidden rounded-[30px] mb-6">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-[250px] object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-bold text-[#f5f5f4] mb-4 group-hover:text-[#ed1c24] transition-colors">
                {post.title}
              </h3>
              <span className="text-[#ed1c24] text-sm uppercase tracking-wider cursor-pointer">
                read more
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}