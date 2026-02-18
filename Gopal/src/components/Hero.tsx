import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';

export function Hero() {
  const services = ['Web Development', 'App Development', 'Digital Marketing', 'Graphic Designing'];

  const [displayText, setDisplayText] = useState('');
  const [serviceIndex, setServiceIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const typeSpeed = 100;
  const deleteSpeed = 50;
  const pauseAfterType = 2000;
  const pauseAfterDelete = 500;

  const tick = useCallback(() => {
    const currentWord = services[serviceIndex];

    if (!isDeleting) {
      // Typing
      const nextText = currentWord.substring(0, displayText.length + 1);
      setDisplayText(nextText);

      if (nextText === currentWord) {
        // Finished typing — pause then start deleting
        setTimeout(() => setIsDeleting(true), pauseAfterType);
        return;
      }
    } else {
      // Deleting
      const nextText = currentWord.substring(0, displayText.length - 1);
      setDisplayText(nextText);

      if (nextText === '') {
        setIsDeleting(false);
        setServiceIndex((prev) => (prev + 1) % services.length);
        return;
      }
    }
  }, [displayText, isDeleting, serviceIndex, services]);

  useEffect(() => {
    const speed = isDeleting ? deleteSpeed : typeSpeed;
    // Don't schedule if we just finished typing (pause is handled in tick)
    if (!isDeleting && displayText === services[serviceIndex]) return;
    // Don't schedule if we just finished deleting (next word starts immediately)
    if (isDeleting && displayText === '') {
      setTimeout(() => tick(), pauseAfterDelete);
      return;
    }

    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting, displayText, serviceIndex, services]);

  // Start typing on mount
  useEffect(() => {
    const timer = setTimeout(() => tick(), typeSpeed);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-[90px] lg:pt-0">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/hero_background.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Dark overlay */}
      <div className="absolute inset-0" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            className="text-[#f5f5f4] text-lg mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Welcome to DigitalI360..!
          </motion.p>
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1
              className="font-light mb-4 leading-[1.2em] text-white"
              style={{ fontSize: 'clamp(3rem, 8vw, 100px)', cursor: 'none' }}
            >
              <span className="block mb-2">Innovative</span>
              <span className="block mb-2">solutions for</span>
              <span
                className="block font-extrabold text-[#ed1c24]"
                style={{ minHeight: '1.2em' }}
              >
                {displayText}
                <span
                  className="inline-block w-[3px] ml-1 bg-[#ed1c24] align-middle"
                  style={{
                    height: '0.85em',
                    animation: 'blink-cursor 0.75s step-end infinite',
                  }}
                />
              </span>
            </h1>
          </motion.div>
          <motion.div
            className="flex items-center justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="w-12 h-[1px] bg-[#ed1c24]" />
            <img
              src="https://digitali360.com/public/images/learn-more-circle.svg"
              alt="Learn More"
              className="w-24 h-24"
            />
          </motion.div>
          <motion.p
            className="text-[#f5f5f4]/80 text-lg max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            At DigitalI360, we transform your vision into reality by creating engaging, impactful digital experiences that resonate with audiences and deliver measurable results. From tailored website development to dynamic content creation and innovative marketing strategies.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Button
              asChild
              size="lg"
              className="bg-[#ed1c24] hover:bg-[#ed1c24]/90 text-white px-8 py-6 text-lg rounded-full cursor-pointer"
            >
              <a href="/contact">get in touch</a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}