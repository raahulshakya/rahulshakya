import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { label: 'Vimeo', href: '#' },
  { label: 'YouTube', href: '#' },
  { label: 'LinkedIn', href: '#' },
];

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;

    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(content,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            end: 'top 60%',
            scrub: true,
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer 
      ref={sectionRef}
      className="relative bg-dark py-16 z-[100]"
    >
      <div ref={contentRef} className="px-[6vw]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Left Column */}
          <div>
            <div className="flex items-center gap-2 text-text-secondary mb-4">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm">Availability: Booking 1–2 weeks ahead</span>
            </div>
            <div className="flex items-center gap-2 text-text-secondary">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Location: Remote / IST</span>
            </div>
          </div>
          
          {/* Right Column */}
          <div className="flex flex-wrap gap-12">
            {/* Navigation */}
            <div>
              <span className="font-mono text-xs tracking-[0.12em] uppercase text-text-secondary mb-4 block">
                Navigation
              </span>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-text-primary hover:text-electric-blue transition-colors duration-300"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Social */}
            <div>
              <span className="font-mono text-xs tracking-[0.12em] uppercase text-text-secondary mb-4 block">
                Connect
              </span>
              <ul className="space-y-2">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-1 text-text-primary hover:text-electric-blue transition-colors duration-300"
                    >
                      {link.label}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        {/* Bottom Row */}
        <div className="pt-8 border-t border-text-primary/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-xl text-text-primary">
              RS
            </span>
            <span className="text-text-secondary text-sm">
              © Rahul Shakya. All rights reserved.
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-text-secondary text-sm hover:text-text-primary transition-colors">
              Privacy
            </a>
            <a href="#" className="text-text-secondary text-sm hover:text-text-primary transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
