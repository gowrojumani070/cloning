import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  return (
    <>
      {/* Desktop Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#111111]/95 backdrop-blur-sm border-b border-white/10 hidden lg:block">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-[90px]">
            <a href="/" className="cursor-pointer">
              <img
                src="https://digitali360.com/public/images/i360_1.webp"
                alt="Digital i360"
                className="h-12"
              />
            </a>
            <nav className="flex items-center gap-8">
              <a href="/" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                Home
              </a>
              <div 
                className="relative group cursor-pointer"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button className="flex items-center gap-1 text-[#f5f5f4] hover:text-[#ed1c24] transition-colors">
                  Services
                  <ChevronDown className="w-4 h-4" />
                </button>
                {servicesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-[#1b1b1b] rounded-lg shadow-lg border border-white/10 py-2">
                    <a href="/services/performance-marketing" className="block px-4 py-2 hover:bg-white/5 cursor-pointer">
                      Performance Marketing
                    </a>
                    <a href="/services/social-media-marketing" className="block px-4 py-2 hover:bg-white/5 cursor-pointer">
                      Social Media Marketing
                    </a>
                    <a href="/services/seo" className="block px-4 py-2 hover:bg-white/5 cursor-pointer">
                      SEO
                    </a>
                    <a href="/services/answer-engine-optimization" className="block px-4 py-2 hover:bg-white/5 cursor-pointer">
                      Answer Engine Optimization (AEO)
                    </a>
                    <a href="/services/generative-engine-optimization" className="block px-4 py-2 hover:bg-white/5 cursor-pointer">
                      Generative Engine Optimization (GEO)
                    </a>
                    <a href="/services/digital-marketing" className="block px-4 py-2 hover:bg-white/5 cursor-pointer">
                      Digital Marketing
                    </a>
                    <a href="/services/branding-animations-cgi-ads" className="block px-4 py-2 hover:bg-white/5 cursor-pointer">
                      Branding, Animations & CGI Ads
                    </a>
                    <a href="/services/website-development" className="block px-4 py-2 hover:bg-white/5 cursor-pointer">
                      Website Development
                    </a>
                    <a href="/services/app-development" className="block px-4 py-2 hover:bg-white/5 cursor-pointer">
                      App Development
                    </a>
                    <a href="/services/graphic-designing" className="block px-4 py-2 hover:bg-white/5 cursor-pointer">
                      Graphic Designing
                    </a>
                  </div>
                )}
              </div>
              <a href="/about" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                About Us
              </a>
              <a href="/careers" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                Careers
              </a>
              <a href="/clients" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                Clients
              </a>
              <a href="/contact" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                Contact Us
              </a>
            </nav>
            <div className="flex items-center gap-4">
              <a href="https://www.facebook.com/digitali360" target="_blank" rel="noopener noreferrer" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/digitali360.official/" target="_blank" rel="noopener noreferrer" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/digital-i360-hyd/" target="_blank" rel="noopener noreferrer" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="https://x.com/digitali360" target="_blank" rel="noopener noreferrer" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </header>
      {/* Mobile Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#111111]/95 backdrop-blur-sm border-b border-white/10 lg:hidden">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-[70px]">
            <a href="/" className="cursor-pointer">
              <img
                src="https://digitali360.com/public/images/i360_1.webp"
                alt="Digital i360"
                className="h-10"
              />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          {isOpen && (
            <div className="py-4 border-t border-white/10">
              <div className="flex flex-col gap-4">
                <a href="/" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                  Home
                </a>
                <a href="/services" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                  Services
                </a>
                <a href="/about" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                  About Us
                </a>
                <a href="/careers" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                  Careers
                </a>
                <a href="/clients" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                  Clients
                </a>
                <a href="/contact" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                  Contact Us
                </a>
                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  <span className="text-sm text-[#f5f5f4]">Stay Connected</span>
                  <a href="https://www.facebook.com/digitali360" target="_blank" rel="noopener noreferrer" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a href="https://www.instagram.com/digitali360.official/" target="_blank" rel="noopener noreferrer" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a href="https://www.linkedin.com/company/digital-i360-hyd/" target="_blank" rel="noopener noreferrer" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a href="https://x.com/digitali360" target="_blank" rel="noopener noreferrer" className="text-[#f5f5f4] hover:text-[#ed1c24] transition-colors cursor-pointer">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}