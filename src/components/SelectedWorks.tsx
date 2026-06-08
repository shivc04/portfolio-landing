import { useState } from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Automotive Motion',
    col: 7,
    aspect: 'aspect-[4/3]',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&q=80',
  },
  {
    title: 'Urban Architecture',
    col: 5,
    aspect: 'aspect-[4/3]',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=700&q=80',
  },
  {
    title: 'Human Perspective',
    col: 5,
    aspect: 'aspect-[4/3]',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=700&q=80',
  },
  {
    title: 'Brand Identity',
    col: 7,
    aspect: 'aspect-[4/3]',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&q=80',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] } },
};

export default function SelectedWorks() {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="flex items-end justify-between mb-10 md:mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px" style={{ backgroundColor: 'hsl(0 0% 12%)' }} />
              <span className="text-xs uppercase tracking-[0.3em]" style={{ color: 'hsl(0 0% 53%)' }}>
                Selected Work
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl tracking-tight" style={{ color: 'hsl(0 0% 96%)' }}>
              Featured{' '}
              <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}>
                projects
              </em>
            </h2>
            <p className="mt-3 text-sm md:text-base max-w-md" style={{ color: 'hsl(0 0% 53%)' }}>
              A selection of projects I've worked on, from concept to launch.
            </p>
          </div>
          <ViewAllButton className="hidden md:inline-flex" />
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              style={{ gridColumn: `span ${p.col}` }}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.1 }}
            >
              <ProjectCard {...p} />
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-8 md:hidden">
          <ViewAllButton />
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ title, aspect, image }: { title: string; aspect: string; col: number; image: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`group relative ${aspect} rounded-3xl overflow-hidden cursor-pointer`}
      style={{
        backgroundColor: 'hsl(0 0% 8%)',
        border: '1px solid hsl(0 0% 12%)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
        style={{ transform: hovered ? 'scale(1.05)' : 'scale(1)' }}
      />

      {/* Halftone overlay */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-multiply"
        style={{
          backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
          backgroundSize: '4px 4px',
        }}
      />

      {/* Hover overlay */}
      <div
        className="absolute inset-0 flex items-end p-6 transition-opacity duration-300"
        style={{
          backgroundColor: 'rgba(10,10,10,0.7)',
          backdropFilter: hovered ? 'blur(8px)' : 'blur(0px)',
          opacity: hovered ? 1 : 0,
        }}
      >
        {/* Hover label */}
        <HoverLabel title={title} />
      </div>
    </div>
  );
}

function HoverLabel({ title }: { title: string }) {
  return (
    <div className="relative rounded-full" style={{ isolation: 'isolate' }}>
      <div
        className="absolute inset-[-2px] rounded-full"
        style={{ background: 'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)' }}
      />
      <div
        className="relative px-5 py-2.5 rounded-full text-sm"
        style={{ backgroundColor: 'white', color: '#000' }}
      >
        View —{' '}
        <em style={{ fontFamily: "'Instrument Serif', serif" }}>{title}</em>
      </div>
    </div>
  );
}

function ViewAllButton({ className = '' }: { className?: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className={`relative rounded-full cursor-pointer ${className}`}
      style={{ isolation: 'isolate' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="absolute inset-[-2px] rounded-full transition-opacity duration-300"
        style={{
          background: 'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)',
          opacity: hovered ? 1 : 0,
        }}
      />
      <div
        className="relative text-sm px-6 py-2.5 rounded-full border transition-colors duration-200"
        style={{
          borderColor: hovered ? 'transparent' : 'hsl(0 0% 12%)',
          color: 'hsl(0 0% 96%)',
          backgroundColor: 'hsl(0 0% 4%)',
        }}
      >
        View all work →
      </div>
    </div>
  );
}
