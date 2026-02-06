import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Film, Layers } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Sparkles,
    title: 'Motion Design',
    description: 'UI animation, explainers, micro-interactions, and brand motion systems that bring interfaces to life.',
  },
  {
    icon: Film,
    title: 'Video Editing',
    description: 'Pacing, sound design, color grading, and delivery-ready cuts that tell compelling stories.',
  },
  {
    icon: Layers,
    title: 'Campaign Systems',
    description: 'Templates, variants, and scalable assets designed for consistent brand communication.',
  },
];

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current;

    if (!section || !header || !cards) return;

    const ctx = gsap.context(() => {
      const cardElements = cards.querySelectorAll('.service-card');

      // Header reveal
      gsap.fromTo(header,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            end: 'top 45%',
            scrub: true,
          }
        }
      );

      // Cards reveal with stagger
      cardElements.forEach((card) => {
        gsap.fromTo(card,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 55%',
              scrub: true,
            }
          }
        );

        // Subtle parallax
        gsap.fromTo(card,
          { y: 0 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            }
          }
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="services"
      className="relative bg-dark py-[12vh] z-40"
    >
      <div className="px-[6vw]">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="font-mono text-xs tracking-[0.12em] uppercase text-text-secondary mb-4 block">
            Capabilities
          </span>
          <h2 className="font-display font-bold text-display-md text-text-primary uppercase">
            Built For <span className="text-gradient">Product Teams</span>
          </h2>
        </div>
        
        {/* Cards */}
        <div 
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="service-card group p-8 rounded-lg bg-dark-light border border-text-primary/8 hover:border-electric-blue/30 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-md bg-electric-blue/10 flex items-center justify-center mb-6 group-hover:bg-electric-blue/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-electric-blue" />
                </div>
                <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
        
        {/* Tools row */}
        <div className="mt-20 text-center">
          <span className="font-mono text-xs tracking-[0.12em] uppercase text-text-secondary mb-6 block">
            Tools I Use
          </span>
          <div className="flex flex-wrap justify-center gap-4">
            {['After Effects', 'Premiere Pro', 'Illustrator', 'Figma', 'Cinema 4D', 'DaVinci Resolve'].map((tool) => (
              <span 
                key={tool}
                className="px-4 py-2 rounded-full bg-dark-light border border-text-primary/10 text-text-secondary text-sm"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
