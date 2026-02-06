import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const subhead = subheadRef.current;
    const cta = ctaRef.current;
    const image = imageRef.current;
    const label = labelRef.current;

    if (!section || !headline || !subhead || !cta || !image || !label) return;

    const ctx = gsap.context(() => {
      // Initial states
      gsap.set([label, headline, subhead, cta], { opacity: 0, y: 40 });
      gsap.set(image, { opacity: 0, x: 100, scale: 0.96 });
      gsap.set(label, { y: -12 });

      // Entrance animation timeline
      const entranceTl = gsap.timeline({ delay: 0.2 });
      
      entranceTl
        .to(label, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
        .to(headline, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
        .to(subhead, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
        .to(cta, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .to(image, { opacity: 1, x: 0, scale: 1, duration: 1, ease: 'power3.out' }, '-=0.8');

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.to([label, headline, subhead, cta], { opacity: 1, x: 0, y: 0, duration: 0.3 });
            gsap.to(image, { opacity: 1, x: 0, duration: 0.3 });
          }
        }
      });

      // Exit phase (70% - 100%)
      scrollTl
        .fromTo(headline, 
          { x: 0, opacity: 1 }, 
          { x: '-18vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo([subhead, cta], 
          { x: 0, opacity: 1 }, 
          { x: '-12vw', opacity: 0, ease: 'power2.in' }, 
          0.72
        )
        .fromTo(image, 
          { x: 0, opacity: 1 }, 
          { x: '18vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(label, 
          { opacity: 1 }, 
          { opacity: 0, ease: 'power2.in' }, 
          0.75
        );

    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToWork = () => {
    const workSection = document.getElementById('work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="hero"
      className="section-pinned bg-gradient-dark flex items-center z-10"
    >
      {/* Content Container */}
      <div className="relative w-full px-[6vw] py-[18vh]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column - Text */}
          <div className="relative z-10 order-2 lg:order-1">
            {/* Label */}
            <span 
              ref={labelRef}
              className="font-mono text-xs tracking-[0.12em] uppercase text-text-secondary mb-6 block"
            >
              Rahul Shakya — Motion Designer
            </span>
            
            {/* Headline */}
            <h1 
              ref={headlineRef}
              className="font-display font-bold text-display-xl text-text-primary uppercase mb-8"
            >
              Motion That<br />
              <span className="text-gradient">Moves Brands</span>
            </h1>
            
            {/* Subheadline */}
            <p 
              ref={subheadRef}
              className="text-text-secondary text-lg leading-relaxed max-w-md mb-10"
            >
              SaaS explainers, product promos, and social ads—crafted with clarity and pace.
            </p>
            
            {/* CTAs */}
            <div ref={ctaRef} className="flex flex-wrap gap-4">
              <button 
                onClick={scrollToWork}
                className="group inline-flex items-center gap-2 px-6 py-3 bg-electric-blue text-dark font-medium rounded-md hover-lift transition-all duration-300 hover:shadow-glow"
              >
                View selected work
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button 
                onClick={scrollToContact}
                className="group inline-flex items-center gap-2 px-6 py-3 border border-text-primary/30 text-text-primary rounded-md hover-lift transition-all duration-300 hover:border-electric-blue/50 hover:text-electric-blue"
              >
                <Mail className="w-4 h-4" />
                Start a project
              </button>
            </div>
          </div>
          
          {/* Right Column - Image */}
          <div 
            ref={imageRef}
            className="relative order-1 lg:order-2"
          >
            <div className="relative aspect-video rounded-lg overflow-hidden border border-text-primary/8 shadow-float">
              <img 
                src="/hero-featured.jpg" 
                alt="Featured Work"
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent" />
            </div>
            
            {/* Floating accent */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-electric-blue/20 rounded-full blur-2xl animate-pulse-glow" />
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-electric-violet/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
