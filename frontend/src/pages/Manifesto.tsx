import PageTransition from '../components/PageTransition';
import RevealText from '../components/RevealText';
import ScrambleText from '../components/ScrambleText';

export default function Manifesto() {
  return (
    <PageTransition>
      <section className="relative z-10 pt-44 pb-32 px-6 lg:px-16 min-h-screen flex flex-col" id="manifesto">
        <div className="max-w-7xl mx-auto w-full flex-1">
          <RevealText>
            <div className="flex items-end justify-between mb-20 border-b border-primary/10 pb-4">
              <h2 className="text-4xl md:text-6xl lg:text-[7rem] font-bold tracking-tighter lowercase">our manifesto.</h2>
              <span className="text-xs text-muted lowercase tracking-widest italic hidden md:block">
                <ScrambleText text="[core_philosophy]" />
              </span>
            </div>
          </RevealText>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mt-10 md:mt-20">
            <RevealText delay={0.1}>
              <p className="text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tighter lowercase">
                we bypass standard education to provide brutal, pure
                <span className="italic text-muted"> execution environments.</span>
              </p>
            </RevealText>
            <div className="flex flex-col gap-12 mt-4 lg:mt-0">
              <RevealText delay={0.2}>
                <p className="text-lg text-muted leading-relaxed lowercase">
                  build. innovate. deploy. master coding, robotics, and design with highschoolers worldwide. we orchestrate elite hacker houses and extreme hackathons for the next generation of technical talent.
                </p>
              </RevealText>
              <RevealText delay={0.3}>
                <p className="text-lg text-muted leading-relaxed lowercase">
                  through collaborative innovation, hands-on learning, and leadership development — byte forge empowers the next generation of creators. no fluff. no tutorials. just raw creation.
                </p>
              </RevealText>
              <RevealText delay={0.4}>
                <p className="text-lg text-muted leading-relaxed lowercase">
                  if you're building something the world isn't ready for, this is the room. we don't scale back visions; we help figure out the physics to make them work.
                </p>
              </RevealText>
              <RevealText delay={0.5}>
                <div className="divider-glow w-full" />
              </RevealText>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
