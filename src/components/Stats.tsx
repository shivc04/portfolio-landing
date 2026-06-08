import { motion } from 'framer-motion';

const stats = [
  { value: '20+', label: 'Years Experience', desc: 'Crafting digital experiences across industries.' },
  { value: '95+', label: 'Projects Done', desc: 'From startups to Fortune 500 companies.' },
  { value: '200%', label: 'Satisfied Clients', desc: 'Exceeding expectations every single time.' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number], delay: i * 0.15 },
  }),
};

export default function Stats() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-px rounded-3xl overflow-hidden"
          style={{ backgroundColor: 'hsl(0 0% 12%)' }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="flex flex-col items-center text-center p-10 md:p-14"
              style={{ backgroundColor: 'hsl(0 0% 4%)' }}
            >
              <span
                className="text-5xl md:text-6xl lg:text-7xl mb-3"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: 'italic',
                  background: 'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {stat.value}
              </span>
              <span
                className="text-base font-medium mb-2"
                style={{ color: 'hsl(0 0% 96%)' }}
              >
                {stat.label}
              </span>
              <p className="text-sm" style={{ color: 'hsl(0 0% 53%)' }}>
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
