import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Download } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  { value: '120+', label: 'Projects shipped' },
  { value: '48h', label: 'Typical turnaround' },
  { value: '99%', label: 'Delivery satisfaction' },
];

export default function Metrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const metricsContainer = metricsRef.current;
    const cta = ctaRef.current;

    if (!section || !headline || !metricsContainer || !cta) return;

    const ctx = gsap.context(() => {
      const metricItems = metricsContainer.querySelectorAll('.metric-item');

      // Scroll-driven animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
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
        .fromTo(metricItems, 
          { opacity: 0, y: '6vh' }, 
          { opacity: 1, y: 0, stagger: 0.03, ease: 'none' }, 
          0.1
        )
        .fromTo(cta, 
          { opacity: 0, y: '4vh' }, 
          { opacity: 1, y: 0, ease: 'none' }, 
          0.2
        );

      // EXIT (70% - 100%)
      scrollTl
        .fromTo([headline, metricsContainer, cta], 
          { y: 0, opacity: 1 }, 
          { y: '-8vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        );

    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="metrics"
      className="section-pinned bg-dark z-[80]"
    >
      <div className="relative w-full h-full flex flex-col items-center justify-center px-[6vw]">
        {/* Headline */}
        <h2 
          ref={headlineRef}
          className="font-display font-bold text-display-lg text-text-primary uppercase text-center mb-16"
        >
          Made For <span className="text-gradient">Product Teams</span>
        </h2>
        
        {/* Metrics */}
        <div 
          ref={metricsRef}
          className="flex flex-wrap justify-center gap-12 lg:gap-20 mb-16"
        >
          {metrics.map((metric, index) => (
            <div 
              key={index}
              className="metric-item text-center"
            >
              <span className="font-display font-bold text-5xl lg:text-6xl text-electric-blue block mb-2">
                {metric.value}
              </span>
              <span className="text-text-secondary text-sm">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
        
        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-wrap justify-center gap-4">
          <button 
            onClick={scrollToContact}
            className="group inline-flex items-center gap-2 px-6 py-3 bg-electric-blue text-dark font-medium rounded-md hover-lift transition-all duration-300 hover:shadow-glow"
          >
            <Calendar className="w-4 h-4" />
            Book a call
          </button>
          <a 
            href="#"
            className="group inline-flex items-center gap-2 px-6 py-3 border border-text-primary/30 text-text-primary rounded-md hover-lift transition-all duration-300 hover:border-electric-blue/50 hover:text-electric-blue"
          >
            <Download className="w-4 h-4" />
            Download capabilities (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
