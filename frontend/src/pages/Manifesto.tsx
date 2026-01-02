import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import RevealText from '../components/RevealText';
import ScrambleText from '../components/ScrambleText';

const manifestoImages = Object.values(import.meta.glob('../assets/manifesto/*.{jpg,JPG,avif,webp,png}', { 
  eager: true, 
  import: 'default' 
})) as string[];

export default function Manifesto() {
  return (
    <PageTransition>
      <section className="relative z-10 pt-32 pb-32 px-6 lg:px-16 min-h-screen" id="manifesto">
        <div className="max-w-[1600px] mx-auto">
          <RevealText>
            <div className="flex items-end justify-between mb-12 border-b border-primary/10 pb-4">
              <h2 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tighter lowercase">the manifesto.</h2>
              <span className="text-xs text-muted lowercase tracking-widest italic hidden md:block">
                <ScrambleText text="[core_philosophy_v4]" />
              </span>
            </div>
          </RevealText>

          <div className="grid grid-cols-1 lg:grid-cols-[400px,1fr] gap-12 lg:gap-24 items-start">
            {/* Left: Scrolling Gallery */}
            <div className="hidden lg:block sticky top-32 h-[80vh] overflow-hidden rounded-3xl border border-primary/10 bg-primary/5">
              <motion.div 
                className="flex flex-col gap-4 p-4"
                animate={{ y: ["0%", "-50%"] }}
                transition={{ duration: 40, ease: "linear", repeat: Infinity }}
                style={{ willChange: 'transform' }}
              >
                {[...manifestoImages, ...manifestoImages].map((src, i) => (
                  <div key={i} className="aspect-[4/5] rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                    <img 
                      src={src} 
                      alt="" 
                      loading="lazy" 
                      decoding="async"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                ))}
              </motion.div>
              <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#050505] to-transparent pointer-events-none z-10" />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none z-10" />
            </div>

            {/* Right: Manifesto Content */}
            <div className="flex flex-col gap-16 max-w-4xl">
              <div className="space-y-8">
                <RevealText delay={0.1}>
                  <p className="text-2xl md:text-4xl font-bold tracking-tight lowercase text-primary italic">
                    you were told to study.<br />
                    you built instead.<br />
                    that's not a problem. <span className="text-accent">that's the point.</span>
                  </p>
                </RevealText>

                <RevealText delay={0.2}>
                  <p className="text-lg md:text-xl text-muted leading-relaxed lowercase font-light">
                    ByteForge exists for the ones who couldn't wait. the ones who opened a terminal before they understood what one was. the ones who broke production at 2am and called it a learning experience. the ones who got laughed at in class for talking about things that didn't exist yet — and went home and started building them anyway.
                  </p>
                </RevealText>

                <RevealText delay={0.3}>
                  <p className="text-lg md:text-xl text-muted leading-relaxed lowercase font-light">
                    we don't back the obedient. we don't back the ones who raise their hand and ask permission. we back the ones who already shipped before the question was approved.
                  </p>
                </RevealText>
              </div>

              <div className="space-y-8 border-l-2 border-primary/10 pl-8 md:pl-12">
                <RevealText delay={0.4}>
                  <div className="space-y-2">
                    <p className="text-xs text-accent uppercase tracking-widest font-mono">[the status quo]</p>
                    <p className="text-xl md:text-2xl font-medium lowercase italic">
                      the world has a very specific idea of what a kid under 22 should be doing. sit. learn. absorb. wait your turn.
                    </p>
                  </div>
                </RevealText>

                <RevealText delay={0.5}>
                  <p className="text-lg md:text-xl text-muted leading-relaxed lowercase font-light">
                    we think that's a catastrophic waste of the most dangerous years of your life — the years before anyone expects anything from you, the years before you have mortgages and managers and the slow gravitational pull of comfort. the years when you can afford to be wrong, to be loud, to be completely wrong again, and to ship something that changes the room anyway.
                  </p>
                </RevealText>

                <RevealText delay={0.6}>
                  <p className="text-lg md:text-xl text-primary font-bold lowercase italic">
                    ByteForge is built on a single conviction: the best time to build is before the world tells you that you can.
                  </p>
                </RevealText>
              </div>

              <div className="space-y-8">
                <RevealText delay={0.7}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-8 border border-primary/5 bg-primary/[0.02] rounded-3xl space-y-4">
                      <p className="text-xs text-muted uppercase tracking-[0.3em] font-mono">we are not</p>
                      <ul className="space-y-2 text-xl font-bold lowercase opacity-40">
                        <li>a club</li>
                        <li>a networking group</li>
                        <li>a resume line</li>
                      </ul>
                    </div>
                    <div className="p-8 border border-accent/20 bg-accent/[0.02] rounded-3xl space-y-4">
                      <p className="text-xs text-accent uppercase tracking-[0.3em] font-mono">we are</p>
                      <p className="text-xl font-bold lowercase">a room full of people who took the audacity seriously.</p>
                    </div>
                  </div>
                </RevealText>

                <RevealText delay={0.8}>
                  <p className="text-lg md:text-xl text-muted leading-relaxed lowercase font-light">
                    people who looked at the gap between what exists and what should exist — and chose to close it. not later. not after the degree. not when they had more experience or more funding or more validation.
                  </p>
                </RevealText>

                <RevealText delay={0.9}>
                  <p className="text-3xl md:text-5xl font-bold tracking-tighter lowercase text-accent italic">
                    now. with what they have. imperfect and shipping.
                  </p>
                </RevealText>
              </div>

              <div className="space-y-12 pt-12 border-t border-primary/10">
                <div className="space-y-6">
                  <RevealText delay={1.0}>
                    <div className="space-y-4 text-muted/60 text-lg md:text-xl font-light lowercase italic">
                      <p>if you've ever been told your idea is too early —</p>
                      <p>if you've ever been the youngest person in the room and the only one who saw the problem clearly —</p>
                      <p>if you've ever built something the world wasn't ready for and shipped it anyway —</p>
                    </div>
                  </RevealText>
                  
                  <RevealText delay={1.1}>
                    <p className="text-2xl md:text-4xl font-bold lowercase">you're already one of us.</p>
                  </RevealText>
                </div>

                <RevealText delay={1.2}>
                  <div className="space-y-4">
                    <p className="text-lg text-muted lowercase">ByteForge doesn't manufacture builders.</p>
                    <p className="text-2xl md:text-4xl font-playfair italic lowercase text-primary">
                      we find the ones who were already building in the dark and give them a room with the lights on.
                    </p>
                  </div>
                </RevealText>

                <RevealText delay={1.3}>
                  <div className="flex flex-wrap gap-4 pt-8">
                    {['under 22.', 'unconventional.', 'ungovernable.'].map((tag, i) => (
                      <span key={i} className="px-6 py-2 border border-primary/20 rounded-full text-xs tracking-widest uppercase font-mono text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                </RevealText>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
