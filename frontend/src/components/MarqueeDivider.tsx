export default function MarqueeDivider() {
  return (
    <section className="relative z-10 py-10 border-y border-primary/5 overflow-hidden bg-background">
      <div className="whitespace-nowrap overflow-hidden">
        <div className="marquee-track font-playfair text-[4rem] md:text-[7rem] lowercase italic tracking-tight">
          {[0, 1].map(i => (
            <div key={i} className="flex items-center shrink-0">
              <span className="px-6 text-stroke">deploy.</span>
              <span className="font-mono text-lg text-[#00FF41] mx-3 not-italic">✦</span>
              <span className="px-6 text-primary">iterate.</span>
              <span className="font-mono text-lg text-[#00FF41] mx-3 not-italic">✦</span>
              <span className="px-6 text-stroke">conquer.</span>
              <span className="font-mono text-lg text-[#00FF41] mx-3 not-italic">✦</span>
              <span className="px-6 text-primary/60">build.</span>
              <span className="font-mono text-lg text-[#00FF41] mx-3 not-italic">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
