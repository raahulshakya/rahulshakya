import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, PenTool, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discover',
    description: 'Goals, audience, references, tone. We align on what success looks like before a single frame is created.',
  },
  {
    number: '02',
    icon: PenTool,
    title: 'Design',
    description: 'Storyboard + motion tests. Visual concepts come to life with rapid iteration and clear feedback loops.',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Deliver',
    description: 'Polish, sound, exports, handoff. Final assets delivered in every format you need, ready to ship.',
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const stepsContainer = stepsRef.current;

    if (!section || !header || !stepsContainer) return;

    const ctx = gsap.context(() => {
      const stepElements = stepsContainer.querySelectorAll('.process-step');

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

      // Steps reveal with stagger
      stepElements.forEach((step, index) => {
        gsap.fromTo(step,
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 85%',
              end: 'top 55%',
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
      id="process"
      className="relative bg-dark py-[12vh] z-[60]"
    >
      <div className="px-[6vw]">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="font-mono text-xs tracking-[0.12em] uppercase text-text-secondary mb-4 block">
            Process
          </span>
          <h2 className="font-display font-bold text-display-md text-text-primary uppercase">
            From Brief To <span className="text-gradient">Final Cut</span>
          </h2>
        </div>
        
        {/* Steps */}
        <div 
          ref={stepsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="process-step relative"
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-electric-blue/30 to-transparent" />
                )}
                
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 rounded-full bg-dark-light border border-text-primary/10 flex flex-col items-center justify-center relative overflow-hidden group hover:border-electric-blue/30 transition-colors duration-300">
                      <span className="font-mono text-xs tracking-wider text-text-secondary mb-1">
                        STEP
                      </span>
                      <span className="font-display font-bold text-2xl text-electric-blue">
                        {step.number}
                      </span>
                      <div className="absolute inset-0 bg-electric-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                  
                  <div className="pt-2">
                    <div className="flex items-center gap-3 mb-3">
                      <Icon className="w-5 h-5 text-electric-blue" />
                      <h3 className="font-display font-semibold text-xl text-text-primary">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-text-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
