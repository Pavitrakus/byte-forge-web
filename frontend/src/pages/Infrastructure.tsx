import { Code, Palette, Cpu, ArrowUpRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import RevealText from '../components/RevealText';
import ScrambleText from '../components/ScrambleText';
import BigCTA from '../components/BigCTA';
import TiltCard from '../components/TiltCard';

const pillars = [
  { icon: Code, title: 'Code & AI', desc: 'Full-stack development, machine learning, and competitive programming. 48-hour sprints. No sleep, pure code.', label: '01' },
  { icon: Palette, title: 'Design & UX', desc: 'Human-centered design and modern UI/UX practices. We shape experiences that redefine what interfaces can feel like.', label: '02' },
  { icon: Cpu, title: 'Robotics', desc: 'Hardware engineering, sensors, and embedded systems. Autonomous line-followers to advanced perception stacks.', label: '03' },
];

const projects = [
  { name: 'Cryptolio', desc: 'Decentralized student portfolio — Full-Stack & Blockchain.', tags: ['Web3', 'React', 'Solidity'] },
  { name: 'Sentinel 3.0', desc: 'Autonomous line-following robot — Robotics & Embedded.', tags: ['C++', 'Arduino', 'CV'] },
  { name: 'Insight Lens', desc: 'AI-powered data visualization — Design & ML.', tags: ['Python', 'TensorFlow', 'D3'] },
];

export default function Infrastructure() {
  return (
    <PageTransition>
      <section className="relative z-10 pt-44 pb-32 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <RevealText>
            <div className="flex items-end justify-between mb-20 border-b border-primary/10 pb-4">
              <h2 className="text-4xl md:text-6xl lg:text-[7rem] font-bold tracking-tighter lowercase">the infrastructure.</h2>
              <span className="text-xs text-muted lowercase tracking-widest italic hidden md:block">
                <ScrambleText text="[three_pillars]" />
              </span>
            </div>
          </RevealText>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-primary/10 border border-primary/10 mb-32">
            {pillars.map((p, i) => (
              <RevealText key={i} delay={i * 0.15}>
                <TiltCard glow>
                  <div className="bg-background p-10 md:p-14 group cursor-default hoverable min-h-[320px] flex flex-col justify-between h-full">
                    <div>
                      <div className="flex justify-between items-start mb-10">
                        <p.icon className="text-muted group-hover:text-accent transition-colors duration-700 stroke-[1]" size={32} />
                        <span className="text-xs text-muted/40 tracking-widest lowercase italic">{p.label}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-5 group-hover:text-accent transition-colors duration-700 lowercase">{p.title}</h3>
                      <p className="text-sm text-muted leading-relaxed lowercase">{p.desc}</p>
                    </div>
                    <div className="mt-8 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                      <span className="text-[10px] text-accent lowercase tracking-widest italic">explore</span>
                      <ArrowUpRight size={12} className="text-accent" />
                    </div>
                  </div>
                </TiltCard>
              </RevealText>
            ))}
          </div>

          <RevealText>
            <div className="flex items-end justify-between mb-20 border-b border-primary/10 pb-4 mt-32">
              <h2 className="text-4xl md:text-6xl lg:text-[7rem] font-bold tracking-tighter lowercase">project pipeline.</h2>
              <span className="text-xs text-muted lowercase tracking-widest italic hidden md:block">
                <ScrambleText text="[being_forged]" />
              </span>
            </div>
          </RevealText>
          <div className="flex flex-col">
            {projects.map((p, i) => (
              <RevealText key={i} delay={i * 0.1}>
                <div className="group border-b border-primary/10 py-10 md:py-14 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hoverable cursor-pointer">
                  <div className="flex items-start gap-6 md:gap-10">
                    <span className="text-xs text-muted/40 tracking-widest pt-2 italic">0{i + 1}</span>
                    <div>
                      <h3 className="text-3xl md:text-5xl font-bold group-hover:text-accent transition-colors duration-500 lowercase">{p.name}</h3>
                      <p className="text-sm text-muted mt-3 max-w-md lowercase">{p.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex gap-2">
                      {p.tags.map(t => (
                        <span key={t} className="text-[10px] text-muted border border-primary/10 px-3 py-1 lowercase tracking-wider italic">{t}</span>
                      ))}
                    </div>
                    <ArrowUpRight size={20} className="text-muted group-hover:text-accent group-hover:rotate-45 transition-all duration-500" />
                  </div>
                </div>
              </RevealText>
            ))}
          </div>
        </div>
      </section>
      <BigCTA />
    </PageTransition>
  );
}
