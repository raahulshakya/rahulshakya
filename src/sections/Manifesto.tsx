import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const body = bodyRef.current;
    const image = imageRef.current;
    const caption = captionRef.current;

    if (!section || !headline || !body || !image || !caption) return;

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
        .fromTo(headline, 
          { opacity: 0, y: '10vh' }, 
          { opacity: 1, y: 0, ease: 'none' }, 
          0
        )
        .fromTo(body, 
          { opacity: 0, y: '6vh' }, 
          { opacity: 1, y: 0, ease: 'none' }, 
          0.1
        )
        .fromTo(image, 
          { opacity: 0, x: '12vw', scale: 0.96 }, 
          { opacity: 1, x: 0, scale: 1, ease: 'none' }, 
          0.05
        )
        .fromTo(caption, 
          { opacity: 0 }, 
          { opacity: 1, ease: 'none' }, 
          0.2
        );

      // EXIT (70% - 100%)
      scrollTl
        .fromTo([headline, body], 
          { x: 0, opacity: 1 }, 
          { x: '-10vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(image, 
          { x: 0, opacity: 1 }, 
          { x: '10vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(caption, 
          { opacity: 1 }, 
          { opacity: 0, ease: 'power2.in' }, 
          0.75
        );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="manifesto"
      className="section-pinned bg-dark z-30"
    >
      <div className="relative w-full h-full px-[6vw] py-[18vh]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 h-full items-center">
          {/* Left Column - Text */}
          <div className="flex flex-col justify-center">
            <h2 
              ref={headlineRef}
              className="font-display font-bold text-display-lg text-text-primary uppercase mb-8"
            >
              I Design Clarity<br />
              <span className="text-gradient">At Full Speed</span>
            </h2>
            
            <p 
              ref={bodyRef}
              className="text-text-secondary text-lg leading-relaxed max-w-lg"
            >
              Every cut, transition, and type treatment is built to keep the viewer locked in—no fluff, only forward momentum. I believe great motion design isn't just about making things move; it's about making ideas unforgettable.
            </p>
            
            <div className="mt-10 flex items-center gap-8">
              <div>
                <span className="font-display font-bold text-3xl text-electric-blue">5+</span>
                <p className="text-text-secondary text-sm mt-1">Years Experience</p>
              </div>
              <div className="w-px h-12 bg-text-primary/20" />
              <div>
                <span className="font-display font-bold text-3xl text-electric-blue">120+</span>
                <p className="text-text-secondary text-sm mt-1">Projects Delivered</p>
              </div>
            </div>
          </div>
          
          {/* Right Column - Image */}
          <div className="relative">
            <div 
              ref={imageRef}
              className="relative aspect-[3/4] max-h-[68vh] rounded-lg overflow-hidden border border-text-primary/8 shadow-float ml-auto"
            >
              <img 
                src="/manifesto-portrait.jpg"
                alt="Creative Process"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
            </div>
            
            <span 
              ref={captionRef}
              className="absolute bottom-4 right-0 font-mono text-xs tracking-[0.12em] uppercase text-text-secondary"
            >
              Stills From Recent Projects
            </span>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-electric-violet/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
