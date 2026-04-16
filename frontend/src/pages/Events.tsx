import PageTransition from '../components/PageTransition';
import RevealText from '../components/RevealText';
import ScrambleText from '../components/ScrambleText';
import BigCTA from '../components/BigCTA';

const events = [
  { name: 'EXECRON 1.0', status: 'Closed', desc: 'Our flagship hackathon — 48 hours of pure execution.', date: 'Oct 2024' },
  { name: 'OC Hiring', status: 'Closed', desc: 'Organizing committee recruitment for next season.', date: 'Nov 2024' },
  { name: 'Cohort 04', status: 'Active', desc: 'The next generation of builders. Apply now to join our upcoming residency.', link: '/apply', date: 'Upcoming' },
  { name: 'Feedback Survey', status: 'Active', desc: 'Shape the future of Byte Forge with your input.', link: 'https://docs.google.com/forms/d/e/1FAIpQLSfeG1cDqSvH_sfQydtA6bs7KIGdBULFRl9leqSXBn8giaDtEw/viewform', date: 'Ongoing' },
];

export default function Events() {
  return (
    <PageTransition>
      <section className="relative z-10 pt-44 pb-32 px-6 lg:px-16" id="events">
        <div className="max-w-7xl mx-auto">
          <RevealText>
            <div className="flex items-end justify-between mb-20 border-b border-primary/10 pb-4">
              <h2 className="text-4xl md:text-6xl lg:text-[7rem] font-bold tracking-tighter lowercase">deployments.</h2>
              <span className="text-xs text-muted lowercase tracking-widest italic hidden md:block">
                <ScrambleText text="[events_and_sprints]" />
              </span>
            </div>
          </RevealText>
          <div className="flex flex-col">
            {events.map((e, i) => (
              <RevealText key={i} delay={i * 0.1}>
                <a href={e.link || '#'} target={e.link?.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                  className="group border-b border-primary/10 py-10 md:py-14 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hoverable"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12 w-full md:w-auto">
                    <span className="text-xs text-muted/40 tracking-widest w-20 lowercase italic">{e.date}</span>
                    <h3 className="text-3xl md:text-5xl font-bold group-hover:text-accent transition-colors duration-500 lowercase">{e.name}</h3>
                    <span className={`w-max text-[10px] lowercase tracking-widest px-3 py-1 border italic ${e.status === 'Active' ? 'text-accent border-accent/30' : 'text-muted border-primary/10'}`}>
                      {e.status === 'Active' && <span className="inline-block w-1.5 h-1.5 bg-accent rounded-full mr-2 glow-pulse" />}
                      {e.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted max-w-sm mt-4 md:mt-0 lowercase">{e.desc}</p>
                </a>
              </RevealText>
            ))}
          </div>
        </div>
      </section>
      <BigCTA />
    </PageTransition>
  );
}
