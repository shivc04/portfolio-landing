import { motion } from 'framer-motion';

const entries = [
  {
    title: 'The art of minimal interaction design',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&q=80',
    readTime: '5 min read',
    date: 'Mar 2026',
  },
  {
    title: 'Building design systems that scale effortlessly',
    image: 'https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?w=200&q=80',
    readTime: '8 min read',
    date: 'Feb 2026',
  },
  {
    title: 'Typography as the soul of visual communication',
    image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=200&q=80',
    readTime: '4 min read',
    date: 'Jan 2026',
  },
  {
    title: 'Why motion design defines modern interfaces',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=200&q=80',
    readTime: '6 min read',
    date: 'Dec 2025',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] } },
};

export default function Journal() {
  return (
    <section className="py-16 md:py-24">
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
                Journal
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl tracking-tight" style={{ color: 'hsl(0 0% 96%)' }}>
              Recent{' '}
              <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}>
                thoughts
              </em>
            </h2>
            <p className="mt-3 text-sm md:text-base max-w-md" style={{ color: 'hsl(0 0% 53%)' }}>
              Musings on design, technology, and the creative process.
            </p>
          </div>
          <ViewAllButton className="hidden md:inline-flex" />
        </motion.div>

        {/* Entries */}
        <div className="flex flex-col gap-3">
          {entries.map((entry, i) => (
            <motion.div
              key={entry.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08 }}
            >
              <JournalEntry {...entry} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JournalEntry({ title, image, readTime, date }: (typeof entries)[0]) {
  return (
    <div
      className="group flex items-center gap-5 p-4 rounded-[40px] sm:rounded-full border cursor-pointer transition-all duration-300"
      style={{
        backgroundColor: 'rgba(20,20,20,0.3)',
        borderColor: 'hsl(0 0% 12%)',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.backgroundColor = 'hsl(0 0% 8%)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(20,20,20,0.3)';
      }}
    >
      <img
        src={image}
        alt={title}
        className="w-12 h-12 rounded-full object-cover flex-shrink-0"
      />
      <p className="flex-1 text-sm md:text-base font-medium" style={{ color: 'hsl(0 0% 96%)' }}>
        {title}
      </p>
      <div className="hidden sm:flex items-center gap-4 flex-shrink-0">
        <span className="text-xs" style={{ color: 'hsl(0 0% 53%)' }}>{readTime}</span>
        <span className="text-xs" style={{ color: 'hsl(0 0% 53%)' }}>{date}</span>
        <span style={{ color: 'hsl(0 0% 53%)' }}>→</span>
      </div>
    </div>
  );
}

function ViewAllButton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative rounded-full cursor-pointer group ${className}`}
      style={{ isolation: 'isolate' }}
    >
      <div
        className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)' }}
      />
      <div
        className="relative text-sm px-6 py-2.5 rounded-full border"
        style={{
          borderColor: 'hsl(0 0% 12%)',
          color: 'hsl(0 0% 96%)',
          backgroundColor: 'hsl(0 0% 4%)',
        }}
      >
        View all →
      </div>
    </div>
  );
}
