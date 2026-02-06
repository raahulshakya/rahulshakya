import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Spotlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const title = titleRef.current;

    if (!section || !frame || !title) return;

    const ctx = gsap.context(() => {
      // Scroll-driven animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0% - 30%)
      scrollTl
        .fromTo(frame, 
          { opacity: 0, y: '12vh', scale: 0.92 }, 
          { opacity: 1, y: 0, scale: 1, ease: 'none' }, 
          0
        )
        .fromTo(title, 
          { opacity: 0, y: '6vh' }, 
          { opacity: 1, y: 0, ease: 'none' }, 
          0.15
        );

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(frame, 
          { y: 0, opacity: 1 }, 
          { y: '-10vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(title, 
          { y: 0, opacity: 1 }, 
          { y: '-6vh', opacity: 0, ease: 'power2.in' }, 
          0.72
        );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="spotlight"
      className="section-pinned bg-dark z-50"
    >
      <div className="relative w-full h-full flex flex-col justify-center px-[10vw] py-[14vh]">
        {/* Media Frame */}
        <div 
          ref={frameRef}
          className="relative w-full aspect-video rounded-lg overflow-hidden border border-text-primary/8 shadow-float group cursor-pointer"
        >
          <img 
            src="/spotlight-frame.jpg"
            alt="Featured Project"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-dark/30 transition-opacity duration-300 group-hover:bg-dark/20" />
          
          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-electric-blue/90 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-electric-blue">
              <Play className="w-8 h-8 text-dark ml-1" fill="currentColor" />
            </div>
          </div>
        </div>
        
        {/* Title & Meta */}
        <div 
          ref={titleRef}
          className="flex flex-col md:flex-row md:items-end md:justify-between mt-8"
        >
          <div>
            <h3 className="font-display font-bold text-2xl md:text-3xl text-text-primary mb-2">
              SaaS Onboarding Explainer
            </h3>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.12em] uppercase text-text-secondary">
                2025
              </span>
              <span className="text-text-secondary/50">•</span>
              <span className="font-mono text-xs tracking-[0.12em] uppercase text-electric-blue">
                Motion + Edit
              </span>
            </div>
          </div>
          
          <a 
            href="#"
            className="inline-flex items-center gap-2 mt-4 md:mt-0 text-text-secondary hover:text-electric-blue transition-colors duration-300 underline-grow"
          >
            Watch the 60s cut
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
