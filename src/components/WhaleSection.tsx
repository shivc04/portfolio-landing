import { useState } from 'react';

export default function WhaleSection() {
  const [hov, setHov] = useState(false);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden"
      style={{ minHeight: '200vh' }}
    >

      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6">
        <p className="text-xs uppercase tracking-[0.35em] mb-6" style={{ color: 'hsl(0 0% 35%)' }}>
          Navigating the cosmos
        </p>

        <h2
          className="leading-tight tracking-tight mb-6"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontStyle: 'italic',
            fontSize: 'clamp(2.8rem, 7vw, 6rem)',
            color: 'hsl(0 0% 95%)',
          }}
        >
          Ready to build<br />
          <span style={{ color: '#5ccfae' }}>something stellar?</span>
        </h2>

        <p
          className="text-sm md:text-base max-w-md mb-12 leading-relaxed"
          style={{ color: 'hsl(0 0% 45%)' }}
        >
          From a single pipeline to a full platform — let's design,
          secure, and ship your next big thing together.
        </p>

        {/* CTA */}
        <div
          className="relative rounded-full cursor-pointer"
          style={{ isolation: 'isolate' }}
          onMouseEnter={() => setHov(true)}
          onMouseLeave={() => setHov(false)}
        >
          <div
            className="absolute inset-[-2px] rounded-full transition-opacity duration-300"
            style={{ background: 'linear-gradient(90deg,#5ccfae,#4E85BF)', opacity: hov ? 1 : 0 }}
          />
          <a
            href="mailto:choureyshivam@gmail.com"
            className="relative block text-sm md:text-base px-10 py-4 rounded-full transition-all duration-300"
            style={{
              backgroundColor: 'hsl(0 0% 4%)',
              color: 'hsl(0 0% 96%)',
              border: hov ? 'none' : '1px solid hsl(0 0% 15%)',
              transform: hov ? 'scale(1.04)' : 'scale(1)',
            }}
          >
            Start a conversation ↗
          </a>
        </div>

        {/* Floating stat pills */}
        <div className="flex gap-6 mt-16 flex-wrap justify-center">
          {[
            { v: '50+', l: 'Pipelines shipped' },
            { v: '99.9%', l: 'Uptime delivered' },
            { v: '0', l: 'Security breaches' },
          ].map(s => (
            <div
              key={s.l}
              className="text-center px-6 py-4 rounded-2xl border"
              style={{ borderColor: 'hsl(0 0% 12%)', backgroundColor: 'rgba(255,255,255,0.02)' }}
            >
              <div
                className="text-2xl md:text-3xl mb-1"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: 'italic',
                  background: 'linear-gradient(90deg,#5ccfae,#89AACC)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {s.v}
              </div>
              <div className="text-xs" style={{ color: 'hsl(0 0% 40%)' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
