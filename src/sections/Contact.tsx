import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Mail, Linkedin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const directRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const body = bodyRef.current;
    const form = formRef.current;
    const direct = directRef.current;

    if (!section || !headline || !body || !form || !direct) return;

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
          { opacity: 0, x: '-10vw' }, 
          { opacity: 1, x: 0, ease: 'none' }, 
          0
        )
        .fromTo(body, 
          { opacity: 0, x: '-8vw' }, 
          { opacity: 1, x: 0, ease: 'none' }, 
          0.08
        )
        .fromTo(form, 
          { opacity: 0, x: '12vw', scale: 0.98 }, 
          { opacity: 1, x: 0, scale: 1, ease: 'none' }, 
          0.05
        )
        .fromTo(direct, 
          { opacity: 0, y: 20 }, 
          { opacity: 1, y: 0, ease: 'none' }, 
          0.2
        );

      // EXIT (70% - 100%)
      scrollTl
        .fromTo([headline, body, form, direct], 
          { y: 0, opacity: 1 }, 
          { y: '-6vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        );

    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', company: '', notes: '' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section 
      ref={sectionRef}
      id="contact"
      className="section-pinned bg-gradient-lavender z-[90]"
    >
      <div className="relative w-full h-full px-[6vw] py-[18vh]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 h-full items-center">
          {/* Left Column - Text */}
          <div className="flex flex-col justify-center">
            <h2 
              ref={headlineRef}
              className="font-display font-bold text-display-lg text-white uppercase mb-6"
            >
              Let's Build<br />
              Your Next Launch
            </h2>
            
            <p 
              ref={bodyRef}
              className="text-white/80 text-lg leading-relaxed max-w-md"
            >
              Tell me what you're shipping and when. I'll reply with a plan, timeline, and clear next steps.
            </p>
          </div>
          
          {/* Right Column - Form */}
          <div className="flex flex-col justify-center">
            <div 
              ref={formRef}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20"
            >
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-white mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-white/70">
                    I'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-colors"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Company</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-colors"
                      placeholder="Your company"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Project notes</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-3 bg-white text-electric-violet font-medium rounded-md hover-lift transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-electric-violet/30 border-t-electric-violet rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
            
            {/* Direct contact */}
            <div 
              ref={directRef}
              className="mt-6 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex items-center gap-2 text-white/70">
                <Mail className="w-4 h-4" />
                <span className="text-sm">Prefer email?</span>
                <a 
                  href="mailto:hello@rahulshakya.studio"
                  className="text-white hover:underline"
                >
                  hello@rahulshakya.studio
                </a>
              </div>
              <a 
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span className="text-sm">Connect</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
