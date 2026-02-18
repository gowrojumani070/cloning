import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarqueeServices } from './components/MarqueeServices';
import { About } from './components/About';
import { Services } from './components/Services';
import { CTABanner } from './components/CTABanner';
import { Expertise } from './components/Expertise';
import { ClientLogos } from './components/ClientLogos';
import { WhyChoose } from './components/WhyChoose';
import { SocialMedia } from './components/SocialMedia';
import { Process } from './components/Process';
import { Portfolio } from './components/Portfolio';
import { Testimonials } from './components/Testimonials';
import { Benefits } from './components/Benefits';
import { Blog } from './components/Blog';
import { Footer } from './components/Footer';
function App() {
  return (
    <div className="bg-[#111111] text-white">
      <CustomCursor />
      <Header />
      <Hero />
      <MarqueeServices />
      <About />
      <Services />
      <CTABanner />
      <Expertise />
      <ClientLogos />
      <WhyChoose />
      <SocialMedia />
      <Process />
      <Portfolio />
      <Testimonials />
      <Benefits />
      <Blog />
      <Footer />
    </div>
  );
}
export default App;