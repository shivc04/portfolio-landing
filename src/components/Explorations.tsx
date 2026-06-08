import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const items = [
  { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80', rotation: -3 },
  { src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80', rotation: 2 },
  { src: 'https://images.unsplash.com/photo-1604871000636-074fa5117945?w=500&q=80', rotation: -2 },
  { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80', rotation: 3 },
  { src: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=500&q=80', rotation: -1 },
  { src: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=500&q=80', rotation: 2 },
];

export default function Explorations() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current || !contentRef.current) return;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: contentRef.current,
        pinSpacing: false,
      });

      if (col1Ref.current) {
        gsap.fromTo(col1Ref.current,
          { y: 80 },
          {
            y: -120,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          }
        );
      }

      if (col2Ref.current) {
        gsap.fromTo(col2Ref.current,
          { y: -80 },
          {
            y: 120,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const col1 = items.slice(0, 3);
  const col2 = items.slice(3, 6);

  return (
    <>
      <section ref={sectionRef} className="relative" style={{ minHeight: '300vh' }}>
        {/* Pinned center text */}
        <div
          ref={contentRef}
          className="h-screen flex items-center justify-center relative z-10 pointer-events-none"
          style={{ backgroundColor: 'transparent' }}
        >
          <div className="text-center px-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-px" style={{ backgroundColor: 'hsl(0 0% 12%)' }} />
              <span className="text-xs uppercase tracking-[0.3em]" style={{ color: 'hsl(0 0% 53%)' }}>
                Explorations
              </span>
              <div className="w-8 h-px" style={{ backgroundColor: 'hsl(0 0% 12%)' }} />
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl tracking-tight mb-4" style={{ color: 'hsl(0 0% 96%)' }}>
              Visual{' '}
              <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}>
                playground
              </em>
            </h2>
            <p className="text-sm md:text-base max-w-xs mx-auto mb-6" style={{ color: 'hsl(0 0% 53%)' }}>
              Experimental work, personal projects, and visual research.
            </p>
            <div className="pointer-events-auto">
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm px-6 py-2.5 rounded-full border transition-colors duration-200"
                style={{ borderColor: 'hsl(0 0% 12%)', color: 'hsl(0 0% 96%)' }}
              >
                View on Dribbble ↗
              </a>
            </div>
          </div>
        </div>

        {/* Parallax columns */}
        <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
          <div className="w-full max-w-[1400px] px-8 grid grid-cols-2 gap-12 md:gap-40">
            <div ref={col1Ref} className="flex flex-col gap-8 pointer-events-auto">
              {col1.map((item, i) => (
                <ExplorationCard key={i} {...item} onClick={() => setLightbox(item.src)} />
              ))}
            </div>
            <div ref={col2Ref} className="flex flex-col gap-8 mt-32 pointer-events-auto">
              {col2.map((item, i) => (
                <ExplorationCard key={i} {...item} onClick={() => setLightbox(item.src)} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center p-8"
          style={{ backgroundColor: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(8px)' }}
          onClick={() => setLightbox(null)}
        >
          <img
            src={lightbox}
            alt="Exploration"
            className="max-w-full max-h-full object-contain rounded-2xl"
            style={{ boxShadow: '0 40px 80px rgba(0,0,0,0.8)' }}
          />
          <button
            className="absolute top-6 right-6 text-white text-2xl w-10 h-10 flex items-center justify-center rounded-full"
            style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}

function ExplorationCard({
  src,
  rotation,
  onClick,
}: {
  src: string;
  rotation: number;
  onClick: () => void;
}) {
  return (
    <div
      className="relative aspect-square max-w-[320px] rounded-2xl overflow-hidden cursor-pointer transition-transform duration-500 hover:scale-105"
      style={{
        transform: `rotate(${rotation}deg)`,
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
      }}
      onClick={onClick}
    >
      <img src={src} alt="" className="w-full h-full object-cover" />
    </div>
  );
}
