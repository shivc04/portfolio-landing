import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const socials = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/shivamchourey' },
  { label: 'GitHub',   href: 'https://github.com/shivamchourey' },
  { label: 'Twitter',  href: '#' },
];
const MARQUEE_TEXT = 'DEVSECOPS · PLATFORM ENGINEERING · AI AUTOMATION · CLOUD NATIVE · ';

export default function Footer() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [emailHovered, setEmailHovered] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!marqueeRef.current) return;
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: 'none',
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer className="relative pt-16 md:pt-20 pb-8 md:pb-12">
      {/* Top fade from cosmos */}
      <div
        className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(6,7,16,0.6))' }}
      />

      <div className="relative z-10">
        {/* Marquee */}
        <div className="overflow-hidden mb-16 md:mb-20">
          <div className="flex whitespace-nowrap">
            <div ref={marqueeRef} className="flex whitespace-nowrap">
              {Array.from({ length: 20 }).map((_, i) => (
                <span
                  key={i}
                  className="text-4xl md:text-6xl lg:text-7xl tracking-tight mr-0"
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    fontStyle: 'italic',
                    color: 'hsl(0 0% 96% / 0.12)',
                  }}
                >
                  {MARQUEE_TEXT}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-xs uppercase tracking-[0.3em] mb-6" style={{ color: 'hsl(0 0% 53%)' }}>
              Let's work together
            </p>
            <h2
              className="text-4xl md:text-6xl lg:text-7xl tracking-tight mb-10"
              style={{ color: 'hsl(0 0% 96%)' }}
            >
              Got a project in{' '}
              <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}>
                mind?
              </em>
            </h2>

            {/* Email button */}
            <div
              className="relative inline-flex rounded-full cursor-pointer"
              style={{ isolation: 'isolate' }}
              onMouseEnter={() => setEmailHovered(true)}
              onMouseLeave={() => setEmailHovered(false)}
            >
              <div
                className="absolute inset-[-2px] rounded-full transition-opacity duration-300"
                style={{
                  background: 'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)',
                  opacity: emailHovered ? 1 : 0,
                }}
              />
              <a
                href="mailto:choureyshivam@gmail.com"
                className="relative text-sm md:text-base px-8 py-4 rounded-full border transition-all duration-300"
                style={{
                  borderColor: emailHovered ? 'transparent' : 'hsl(0 0% 12%)',
                  color: 'hsl(0 0% 96%)',
                  backgroundColor: 'hsl(0 0% 4%)',
                  transform: emailHovered ? 'scale(1.03)' : 'scale(1)',
                  display: 'block',
                }}
              >
                choureyshivam@gmail.com ↗
              </a>
            </div>
          </div>

          {/* Footer bar */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t"
            style={{ borderColor: 'hsl(0 0% 12%)' }}
          >
            {/* Socials */}
            <div className="flex items-center gap-6">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-xs transition-colors duration-200"
                  style={{ color: 'hsl(0 0% 53%)' }}
                  onMouseEnter={e => ((e.target as HTMLElement).style.color = 'hsl(0 0% 96%)')}
                  onMouseLeave={e => ((e.target as HTMLElement).style.color = 'hsl(0 0% 53%)')}
                >
                  {s.label}
                </a>
              ))}
            </div>

            {/* Available */}
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: '#4ade80',
                  animation: 'pulse-dot 2s ease-in-out infinite',
                }}
              />
              <span className="text-xs" style={{ color: 'hsl(0 0% 53%)' }}>
                Available for projects
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
