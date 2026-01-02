import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ScrambleText from '../components/ScrambleText';
import PageTransition from '../components/PageTransition';
import MarqueeDivider from '../components/MarqueeDivider';
import RevealText from '../components/RevealText';
import AnimatedCounter from '../components/AnimatedCounter';
import BigCTA from '../components/BigCTA';
import TweetCard from '../components/TweetCard';
import HackerHouses from '../components/HackerHouses';
import FloatingImages from '../components/FloatingImages';
import BackingSection from '../components/BackingSection';
import ExtrasSection from '../components/ExtrasSection';
import MeetsSection from '../components/MeetsSection';
import SeeUsSection from '../components/SeeUsSection';

const ease = [0.16, 1, 0.3, 1] as const;

/* ——— HERO ——— */
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const blur = useTransform(scrollYProgress, [0, 1], ['blur(0px)', 'blur(10px)']);

  return (
    <motion.section ref={ref} style={{ opacity }} className="relative min-h-screen flex flex-col justify-center px-6 lg:px-16 pt-28 pb-20 overflow-hidden" id="hero">
      <div className="grid-bg" />
      <motion.div style={{ scale, filter: blur }} className="max-w-7xl mx-auto w-full flex flex-col justify-between flex-1 relative z-10">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2, ease }}
          className="flex justify-between items-start border-t border-primary/10 pt-4 mb-16 md:mb-28 mix-blend-difference"
        >
          <div className="text-xs text-muted lowercase tracking-widest italic">
            <ScrambleText text="[sys.core.init]" /><br />v.4.0.9 // est. 2024
          </div>
          <div className="text-xs text-muted lowercase tracking-widest text-right italic">
            <ScrambleText text="loc: earth" />
          </div>
        </motion.div>
        
        <motion.div style={{ y: y1 }} className="mb-16 relative z-20">
          <h1 className="hero-title text-[18vw] md:text-[13vw] font-bold tracking-tighter leading-[0.8] lowercase md:whitespace-nowrap mix-blend-difference">
            <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.3, ease }}>
              this is
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.5, ease }} className="italic text-muted/60 md:ml-[10vw]">
              byte forge<span className="text-accent">.</span>
            </motion.div>
          </h1>
        </motion.div>
        
        <motion.div style={{ y: y2 }} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 1.2, ease }}
          className="flex flex-col md:flex-row justify-between items-end gap-10 relative z-30 mt-10 md:mt-20 mix-blend-difference"
        >
          <div className="max-w-xl">
            <p className="text-xl md:text-3xl text-muted leading-tight lowercase font-light italic">
              we back the ones bold enough to build what the world hasn't caught up to yet. if you're making something that breaks the existing framework — you belong here.
            </p>
            <div className="mt-12 flex gap-4">
              <a href="#" onClick={(e) => { e.preventDefault(); alert("applications open soon"); }} className="px-10 py-5 border border-primary/20 text-sm lowercase tracking-wide flex items-center gap-6 text-primary hover:text-background relative overflow-hidden group transition-transform duration-500 hover:scale-[1.02]">
                <div className="absolute inset-0 bg-primary transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
                <span className="relative z-10 group-hover:text-background transition-colors duration-500">apply to bf</span>
                <ArrowUpRight size={18} className="relative z-10 group-hover:text-background transition-colors duration-500" />
              </a>
            </div>
          </div>
          <div className="hidden lg:block font-mono text-[10px] text-muted/30 text-right leading-tight whitespace-pre opacity-50">
{`    ██████╗ ███████╗
    ██╔══██╗██╔════╝
    ██████╔╝█████╗  
    ██╔══██╗██╔══╝  
    ██████╔╝██║     
    ╚═════╝ ╚═╝`}
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

/* ——— STATS ——— */
const stats = [
  { value: 500, suffix: '+', label: 'Community Members' },
  { value: 12, suffix: '', label: 'Projects Shipped' },
  { value: 3, suffix: '', label: 'Hackathons Hosted' },
  { value: 48, suffix: 'h', label: 'Longest Sprint' },
];

function Stats() {
  return (
    <section className="relative z-10 py-24 px-6 lg:px-16 border-y border-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((s, i) => (
            <RevealText key={i} delay={i * 0.1}>
              <div className="text-center md:text-left p-6 md:border-l border-primary/10 first:border-l-0">
                <div className="text-4xl md:text-6xl font-bold italic mb-3">
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </div>
                <p className="text-sm text-muted lowercase tracking-widest">{s.label}</p>
              </div>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <PageTransition>
      <div className="relative">
        <FloatingImages />
        <Hero />
        <MarqueeDivider />
        <TweetCard />
        <HackerHouses />
        <BackingSection />
        <ExtrasSection />
        <MeetsSection />
        <SeeUsSection />
        <Stats />
        <BigCTA />
      </div>
    </PageTransition>
  );
}
