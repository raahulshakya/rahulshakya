import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'SaaS Onboarding Explainer',
    duration: '2:15',
    category: 'Motion + Edit',
    thumbnail: '/work-thumb-01.jpg',
  },
  {
    id: 2,
    title: 'Product Launch Ad',
    duration: '0:30',
    category: 'Concept + Motion',
    thumbnail: '/work-thumb-02.jpg',
  },
  {
    id: 3,
    title: 'Feature Drop Promo',
    duration: '0:45',
    category: 'Edit + Sound',
    thumbnail: '/work-thumb-03.jpg',
  },
  {
    id: 4,
    title: 'Brand System Animation',
    duration: '1:00',
    category: 'Motion',
    thumbnail: '/work-thumb-04.jpg',
  },
];

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const label = labelRef.current;
    const list = listRef.current;
    const thumbs = thumbsRef.current;

    if (!section || !label || !list || !thumbs) return;

    const ctx = gsap.context(() => {
      const items = list.querySelectorAll('.project-item');
      const thumbnails = thumbs.querySelectorAll('.thumbnail');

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
        .fromTo(label, 
          { opacity: 0, y: -10 }, 
          { opacity: 1, y: 0, ease: 'none' }, 
          0
        )
        .fromTo(items, 
          { opacity: 0, x: '-10vw' }, 
          { opacity: 1, x: 0, stagger: 0.02, ease: 'none' }, 
          0.05
        )
        .fromTo(thumbnails[0], 
          { opacity: 0, x: '12vw', scale: 0.92 }, 
          { opacity: 1, x: 0, scale: 1, ease: 'none' }, 
          0.08
        )
        .fromTo(thumbnails[1], 
          { opacity: 0, x: '16vw', scale: 0.92 }, 
          { opacity: 1, x: 0, scale: 1, ease: 'none' }, 
          0.12
        )
        .fromTo(thumbnails[2], 
          { opacity: 0, x: '14vw', scale: 0.92 }, 
          { opacity: 1, x: 0, scale: 1, ease: 'none' }, 
          0.16
        )
        .fromTo(thumbnails[3], 
          { opacity: 0, x: '12vw', scale: 0.92 }, 
          { opacity: 1, x: 0, scale: 1, ease: 'none' }, 
          0.20
        );

      // EXIT (70% - 100%)
      scrollTl
        .fromTo([label, ...items], 
          { x: 0, opacity: 1 }, 
          { x: '-10vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(thumbnails[0], 
          { x: 0, y: 0, opacity: 1 }, 
          { x: '8vw', y: '-8vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(thumbnails[1], 
          { x: 0, y: 0, opacity: 1 }, 
          { x: '12vw', y: '4vh', opacity: 0, ease: 'power2.in' }, 
          0.72
        )
        .fromTo(thumbnails[2], 
          { x: 0, y: 0, opacity: 1 }, 
          { x: '10vw', y: '10vh', opacity: 0, ease: 'power2.in' }, 
          0.74
        )
        .fromTo(thumbnails[3], 
          { x: 0, y: 0, opacity: 1 }, 
          { x: '6vw', y: '-4vh', opacity: 0, ease: 'power2.in' }, 
          0.76
        );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="work"
      className="section-pinned bg-dark z-20"
    >
      <div className="relative w-full h-full px-[6vw] py-[18vh]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 h-full">
          {/* Left Column - Project List */}
          <div className="flex flex-col justify-center">
            <span 
              ref={labelRef}
              className="font-mono text-xs tracking-[0.12em] uppercase text-text-secondary mb-8"
            >
              Selected Work
            </span>
            
            <div ref={listRef} className="space-y-1">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className="project-item group cursor-pointer"
                  onMouseEnter={() => setActiveProject(index)}
                  onMouseLeave={() => setActiveProject(null)}
                >
                  <div className="flex items-center justify-between py-5 border-b border-text-primary/10 transition-all duration-300 group-hover:translate-x-2 group-hover:border-electric-blue/30">
                    <div className="flex-1">
                      <h3 className="font-display font-semibold text-xl lg:text-2xl text-text-primary group-hover:text-electric-blue transition-colors duration-300">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="flex items-center gap-1 text-sm text-text-secondary">
                          <Clock className="w-3 h-3" />
                          {project.duration}
                        </span>
                        <span className="text-sm text-text-secondary">
                          {project.category}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-text-secondary opacity-0 group-hover:opacity-100 group-hover:text-electric-blue transition-all duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              ))}
            </div>
            
            <a 
              href="#" 
              className="inline-flex items-center gap-2 mt-8 text-text-secondary hover:text-electric-blue transition-colors duration-300 underline-grow w-fit"
            >
              View full archive
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
          
          {/* Right Column - Floating Thumbnails */}
          <div ref={thumbsRef} className="relative hidden lg:block">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`thumbnail absolute overflow-hidden rounded-lg border border-text-primary/8 shadow-float transition-all duration-500 ${
                  activeProject === index 
                    ? 'scale-105 border-electric-blue/30 z-10' 
                    : activeProject !== null 
                      ? 'opacity-50' 
                      : ''
                }`}
                style={{
                  ...getThumbnailPosition(index),
                  width: getThumbnailSize(index).width,
                  height: getThumbnailSize(index).height,
                }}
              >
                <img 
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function getThumbnailPosition(index: number): React.CSSProperties {
  const positions = [
    { right: '8vw', top: '16vh' },
    { right: '14vw', top: '42vh' },
    { right: '10vw', top: '62vh' },
    { right: '18vw', top: '78vh' },
  ];
  return positions[index] || positions[0];
}

function getThumbnailSize(index: number): { width: string; height: string } {
  const sizes = [
    { width: '34vw', height: '22vh' },
    { width: '30vw', height: '18vh' },
    { width: '28vw', height: '16vh' },
    { width: '26vw', height: '14vh' },
  ];
  return sizes[index] || sizes[0];
}
