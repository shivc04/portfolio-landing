import { useEffect, useState } from 'react';

const NAV = [
  { label: 'Services', href: '#services' },
  { label: 'Contact',  href: '#contact'  },
];

interface Props { onResumeOpen: () => void; }

export default function Navbar({ onResumeOpen }: Props) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 lg:px-16 pt-4 md:pt-5">

      {/* Logo mark */}
      <div className="relative group cursor-pointer shrink-0">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{ background: 'linear-gradient(135deg,#89AACC,#4E85BF)', padding: '1.5px' }}
        >
          <div
            className="w-full h-full rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'hsl(0 0% 5%)' }}
          >
            <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 13, color: 'hsl(0 0% 96%)' }}>
              SC
            </span>
          </div>
        </div>
      </div>

      {/* Centre pill */}
      <div
        className="hidden md:inline-flex items-center rounded-full border px-1.5 py-1.5 transition-all duration-300"
        style={{
          backdropFilter: 'blur(14px)',
          backgroundColor: scrolled ? 'hsl(0 0% 7% / 0.95)' : 'hsl(0 0% 7% / 0.7)',
          borderColor: 'rgba(255,255,255,0.07)',
          boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.5)' : 'none',
        }}
      >
        {NAV.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="text-sm rounded-full px-4 py-2 transition-all duration-200"
            style={{ color: 'hsl(0 0% 55%)' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'hsl(0 0% 96%)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'hsl(0 0% 55%)'; e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            {label}
          </a>
        ))}

        <div className="w-px h-5 mx-1" style={{ backgroundColor: 'hsl(0 0% 12%)' }} />

        <button
          onClick={onResumeOpen}
          className="text-sm rounded-full px-4 py-2 transition-all duration-200"
          style={{ color: 'hsl(0 0% 55%)' }}
          onMouseEnter={e => { e.currentTarget.style.color = 'hsl(0 0% 96%)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'hsl(0 0% 55%)'; e.currentTarget.style.backgroundColor = 'transparent'; }}
        >
          Résumé
        </button>
      </div>

      {/* Right CTA — solid filled */}
      <a
        href="mailto:choureyshivam@gmail.com"
        className="relative inline-flex items-center gap-1.5 text-sm px-5 py-2.5 rounded-full font-medium transition-all duration-200"
        style={{
          background: 'linear-gradient(90deg,#89AACC,#4E85BF)',
          color: '#fff',
          boxShadow: '0 0 20px rgba(78,133,191,0.35)',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 0 28px rgba(78,133,191,0.55)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(78,133,191,0.35)'; }}
      >
        Hire me
        <span style={{ opacity: 0.8 }}>↗</span>
      </a>
    </nav>
  );
}
