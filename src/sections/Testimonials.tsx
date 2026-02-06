import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "Rahul turned a complex feature into a 60-second story our users actually watch. The engagement on our onboarding improved by 40%.",
    author: 'Creative Lead',
    company: 'SaaS Platform',
  },
  {
    quote: "Fast iterations, clean files, and a sense of timing you can't fake. Working with Rahul felt like having an in-house motion team.",
    author: 'Brand Manager',
    company: 'Fintech Startup',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current;

    if (!section || !header || !cards) return;

    const ctx = gsap.context(() => {
      const cardElements = cards.querySelectorAll('.testimonial-card');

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

      // Cards reveal
      cardElements.forEach((card, index) => {
        gsap.fromTo(card,
          { opacity: 0, y: 60, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.15,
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
            y: -14,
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
      id="testimonials"
      className="relative bg-dark py-[12vh] z-[70]"
    >
      <div className="px-[6vw]">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="font-mono text-xs tracking-[0.12em] uppercase text-text-secondary mb-4 block">
            Kind Words
          </span>
          <h2 className="font-display font-bold text-display-md text-text-primary uppercase">
            What Partners <span className="text-gradient">Say</span>
          </h2>
        </div>
        
        {/* Cards */}
        <div 
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card p-8 rounded-lg bg-dark-light border border-text-primary/8 hover:border-electric-blue/20 transition-all duration-500"
            >
              <Quote className="w-8 h-8 text-electric-blue/40 mb-6" />
              <p className="text-text-primary text-lg leading-relaxed mb-8">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-electric-blue/20 flex items-center justify-center">
                  <span className="font-display font-semibold text-sm text-electric-blue">
                    {testimonial.author.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-text-primary">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-text-secondary">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
