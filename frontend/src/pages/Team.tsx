import PageTransition from '../components/PageTransition';
import RevealText from '../components/RevealText';
import ScrambleText from '../components/ScrambleText';
import BigCTA from '../components/BigCTA';
import TiltCard from '../components/TiltCard';

const teamMembers = [
  {
    category: "Founders",
    members: [
      { name: 'Pavitra Kushwaha', role: 'Co-Founder', desc: 'Envisioned and co-founded Byte Forge to bridge the gap between ideas and execution for young tech enthusiasts.', initial: 'PK' },
      { name: 'Aditya Bhatiia', role: 'Co-Founder', desc: 'Co-founded Byte Forge with a mission to create a community where highschoolers build real-world projects together.', initial: 'AB' },
    ]
  },
  {
    category: "Leadership Core",
    members: [
      { name: 'Aryan Giri', role: 'Operations Lead', desc: 'Oversees all operations and sets the strategic direction for Byte Forge\'s initiatives and growth.', initial: 'AG' },
      { name: 'Tanish Anand', role: 'Executive Support', desc: 'Supports the President and ensures smooth coordination across all teams and projects.', initial: 'TA' },
      { name: 'Shresth Agarwal', role: 'Finance Head', desc: 'Manages budgets, tracks expenditures, and ensures financial transparency across all operations.', initial: 'SA' },
    ]
  },
  {
    category: "Production & Execution",
    members: [
      { name: 'Krishna Rathaur', role: 'Production Lead', desc: 'Leads the production team — overseeing video edits, 3D graphics, and all visual content for Byte Forge.', initial: 'KR' },
      { name: 'Aaradhya Gupta', role: 'Data & Tools', desc: 'Maintains member records, event data, and internal tools that keep Byte Forge running smoothly.', initial: 'AG' },
      { name: 'Shinaya Sriram', role: 'Venue Coordinator', desc: 'Coordinates venues, equipment, and scheduling to ensure flawless event execution.', initial: 'SS' },
      { name: 'Krishika Shahdadpuri', role: 'PR & Outreach', desc: 'Builds and maintains Byte Forge\'s public image, handles press, and manages community outreach.', initial: 'KS' },
    ]
  }
];

export default function Team() {
  return (
    <PageTransition>
      <section className="relative z-10 pt-44 pb-32 px-6 lg:px-16" id="team">
        <div className="max-w-7xl mx-auto">
          <RevealText>
            <div className="flex items-end justify-between mb-20 border-b border-primary/10 pb-4">
              <h2 className="text-4xl md:text-6xl lg:text-[7rem] font-bold tracking-tighter lowercase">
                built by <span className="italic text-muted">builders.</span>
              </h2>
              <span className="text-xs text-muted lowercase tracking-widest italic hidden md:block">
                <ScrambleText text="[the_team]" />
              </span>
            </div>
          </RevealText>
          
          <RevealText delay={0.2}>
            <p className="text-lg text-muted max-w-2xl mb-24 leading-relaxed lowercase">
              byte forge is powered by a diverse team of high schoolers passionate about technology, leadership, and creating impactful experiences. here's everyone who makes it happen.
            </p>
          </RevealText>

          {teamMembers.map((group) => (
            <div key={group.category} className="mb-24 last:mb-0">
              <RevealText delay={0.1}>
                <h3 className="text-sm text-accent lowercase tracking-[0.3em] mb-10 italic">{group.category}</h3>
              </RevealText>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-primary/10 border border-primary/10">
                {group.members.map((t, i) => (
                  <RevealText key={t.name} delay={i * 0.1}>
                    <TiltCard>
                      <div className="team-card bg-background p-8 md:p-10 group hoverable h-full flex flex-col">
                        <div className="w-16 h-16 md:w-20 md:h-20 border border-primary/10 flex items-center justify-center mb-8 group-hover:border-accent/40 transition-colors duration-700">
                          <span className="text-xl md:text-2xl font-bold text-muted group-hover:text-accent transition-colors duration-700 italic">{t.initial}</span>
                        </div>
                        <h3 className="text-xl md:text-3xl font-bold mb-3 lowercase">{t.name}</h3>
                        <p className="text-xs text-accent lowercase tracking-widest mb-6 italic">{t.role}</p>
                        <p className="text-sm text-muted leading-relaxed mt-auto lowercase">{t.desc}</p>
                      </div>
                    </TiltCard>
                  </RevealText>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <BigCTA />
    </PageTransition>
  );
}
