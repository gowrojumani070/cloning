export function CTABanner() {
  return (
    <section className="py-12 bg-[#ed1c24]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
          <p className="text-white text-2xl font-light">
            Let's make something great work together.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-[#ed1c24] px-8 py-3 rounded-full font-medium hover:bg-white/90 transition-colors cursor-pointer"
          >
            get free quote
          </a>
        </div>
      </div>
    </section>
  );
}