import { motion } from 'framer-motion';

/* ── Load all seeus images at build time ── */
const imageModules = import.meta.glob('../assets/seeus/*.{jpg,JPG,avif,webp,png}', {
  eager: true,
  import: 'default',
});

/* ── Deterministic shuffle so columns are stable for the whole session ── */
function seededShuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  // Use index-based pseudo-random for stability (no Math.random → no re-shuffle on re-render)
  for (let i = a.length - 1; i > 0; i--) {
    const j = (i * 37 + 7) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const ALL = seededShuffle(Object.values(imageModules) as string[]);
const THIRD = Math.ceil(ALL.length / 3);

/* Each column has a UNIQUE subset — no image can appear in two columns simultaneously */
const COL1 = ALL.slice(0, THIRD);
const COL2 = ALL.slice(THIRD, THIRD * 2);
const COL3 = ALL.slice(THIRD * 2);

/* ── CSS keyframes injected once ── */
const KEYFRAME_STYLE = `
  @keyframes scrollDown { from { transform: translateY(0); } to { transform: translateY(-50%); } }
  @keyframes scrollUp   { from { transform: translateY(-50%); } to { transform: translateY(0); } }
`;

/* ── Single column component ── */
function Col({
  images,
  direction,
  duration,
  className = '',
}: {
  images: string[];
  direction: 'down' | 'up';
  duration: number;
  className?: string;
}) {
  /* Double the images for seamless loop — each half is identical */
  const doubled = [...images, ...images];

  return (
    <div className={`flex-1 overflow-hidden relative min-w-0 ${className}`}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          animation: `${direction === 'down' ? 'scrollDown' : 'scrollUp'} ${duration}s linear infinite`,
          willChange: 'transform',
          /* GPU layer */
          transform: direction === 'up' ? 'translateY(-50%)' : 'translateY(0)',
        }}
      >
        {doubled.map((src, i) => (
          <div
            key={i}
            className={`rounded-[2rem] overflow-hidden shadow-xl shrink-0 w-full ${
              i % 2 === 0 ? 'aspect-square' : 'aspect-[4/5]'
            }`}
            style={{ contain: 'layout paint' }}
          >
            <img
              src={src}
              alt="Byte Forge moment"
              loading="lazy"
              decoding="async"
              fetchPriority={i < 3 ? 'high' : 'low'}
              className="w-full h-full object-cover"
              style={{ display: 'block' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SeeUsSection() {
  return (
    <>
      {/* Inject keyframes once */}
      <style>{KEYFRAME_STYLE}</style>

      <section className="relative z-10 py-32 px-6 lg:px-16 flex flex-col items-center border-b border-primary/5 bg-[#050505] overflow-hidden">
        {/* Heading */}
        <div className="w-full max-w-[1400px] mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-20">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-9xl font-playfair italic text-primary lowercase tracking-tighter"
          >
            see us<span className="text-accent"> :))</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-muted text-xl max-w-sm lowercase font-playfair italic leading-relaxed"
          >
            moments forged in the late nights and early mornings.
          </motion.p>
        </div>

        {/* Gallery */}
        <div className="w-full max-w-[1400px] h-[600px] md:h-[900px] overflow-hidden rounded-[3.5rem] bg-[#0a0a0a] flex gap-4 md:gap-6 p-4 md:p-6 border border-primary/10 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)] relative"
          style={{ contain: 'layout paint' }}>
          {/* Top + bottom fades */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0a0a0a] to-transparent pointer-events-none z-20" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none z-20" />

          <Col images={COL1} direction="down" duration={38} />
          <Col images={COL2} direction="up"   duration={46} />
          <Col images={COL3} direction="down" duration={30} className="hidden md:block" />
        </div>
      </section>
    </>
  );
}
