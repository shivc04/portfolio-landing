import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const roles = ['DevSecOps Engineer', 'Platform Architect', 'AI Automation Builder', 'Cloud Native Specialist'];

const stats = [
  { v: '8+',   l: 'Years' },
  { v: '50+',  l: 'Pipelines' },
  { v: '99.9%',l: 'Uptime' },
  { v: '0',    l: 'Breaches' },
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const headRef  = useRef<HTMLHeadingElement>(null);
  const blurRefs = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const tl = gsap.timeline({ ease: 'power3.out' });
    if (headRef.current)
      tl.fromTo(headRef.current,
        { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 1.4, delay: 0.1 });
    if (blurRefs.current.length)
      tl.fromTo(blurRefs.current,
        { opacity: 0, filter: 'blur(14px)', y: 28 },
        { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1.1, stagger: 0.11 },
        '-=0.8');
  }, []);

  useEffect(() => {
    const id = setInterval(() => setRoleIdx(i => (i + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, []);

  const ref = (el: HTMLElement | null) => {
    if (el && !blurRefs.current.includes(el)) blurRefs.current.push(el);
  };

  return (
    <section className="relative min-h-screen flex items-center">
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pt-32 pb-24">
        <div className="max-w-[54%]">

          {/* Eyebrow */}
          <div ref={ref} className="flex items-center gap-2 mb-8">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: '#4ade80', animation: 'pulse-dot 2s ease-in-out infinite' }}
            />
            <span className="text-xs uppercase tracking-[0.32em]" style={{ color: 'hsl(0 0% 45%)' }}>
              Available · Brussels, Belgium
            </span>
          </div>

          {/* Main name */}
          <h1
            ref={headRef}
            className="leading-[0.86] tracking-tight mb-6"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(3.4rem, 8.5vw, 7.5rem)',
              color: 'hsl(0 0% 96%)',
              opacity: 0,
            }}
          >
            Shivam<br />Chourey
          </h1>

          {/* Value prop */}
          <p
            ref={ref}
            className="text-lg md:text-xl font-light mb-2 leading-snug"
            style={{ color: 'hsl(0 0% 65%)' }}
          >
            All your{' '}
            <span
              style={{
                color: 'hsl(0 0% 96%)',
                fontWeight: 500,
                borderBottom: '1px solid rgba(137,170,204,0.4)',
              }}
            >
              DevSecOps solutions
            </span>
            {' '}at one place.
          </p>

          {/* Role ticker */}
          <p ref={ref} className="text-sm mb-10" style={{ color: 'hsl(0 0% 38%)' }}>
            <span
              key={roleIdx}
              className="animate-role-fade-in inline-block"
              style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: 'hsl(0 0% 55%)' }}
            >
              {roles[roleIdx]}
            </span>
            {' '}· Design, ship, secure.
          </p>

          {/* Body copy */}
          <p
            ref={ref}
            className="text-sm md:text-[0.95rem] max-w-sm mb-11 leading-[1.75]"
            style={{ color: 'hsl(0 0% 42%)' }}
          >
            From zero-trust pipelines to AI-powered automation — I design and
            deliver the full stack of modern software delivery, securely and at scale.
          </p>

          {/* CTAs */}
          <div ref={ref} className="flex gap-3 flex-wrap mb-14">
            {/* Primary — solid */}
            <a
              href="mailto:choureyshivam@gmail.com"
              className="inline-flex items-center gap-2 text-sm px-6 py-3 rounded-full font-medium transition-all duration-200"
              style={{
                background: 'linear-gradient(90deg,#89AACC,#4E85BF)',
                color: '#fff',
                boxShadow: '0 0 22px rgba(78,133,191,0.4)',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
            >
              Start a project ↗
            </a>
            {/* Secondary — ghost */}
            <a
              href="#services"
              className="inline-flex items-center gap-2 text-sm px-6 py-3 rounded-full border transition-all duration-200"
              style={{ borderColor: 'hsl(0 0% 16%)', color: 'hsl(0 0% 65%)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'hsl(0 0% 30%)'; e.currentTarget.style.color = 'hsl(0 0% 90%)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'hsl(0 0% 16%)'; e.currentTarget.style.color = 'hsl(0 0% 65%)'; }}
            >
              See what I build
            </a>
          </div>

          {/* Stats strip */}
          <div ref={ref} className="flex gap-8 flex-wrap">
            {stats.map(s => (
              <div key={s.l}>
                <div
                  className="text-xl md:text-2xl font-semibold mb-0.5"
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    fontStyle: 'italic',
                    background: 'linear-gradient(90deg,#89AACC,#c8d8ea)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {s.v}
                </div>
                <div className="text-xs uppercase tracking-[0.2em]" style={{ color: 'hsl(0 0% 35%)' }}>
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.3em]" style={{ color: 'hsl(0 0% 28%)' }}>scroll</span>
        <div className="relative w-px h-9 overflow-hidden" style={{ backgroundColor: 'hsl(0 0% 10%)' }}>
          <div
            className="absolute top-0 left-0 w-full animate-scroll-down"
            style={{ height: '40%', background: 'linear-gradient(to bottom,transparent,#89AACC,transparent)' }}
          />
        </div>
      </div>
    </section>
  );
}
