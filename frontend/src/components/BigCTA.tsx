import { Mail } from 'lucide-react';
import MagneticButton from './MagneticButton';
import RevealText from './RevealText';

export default function BigCTA() {
  return (
    <section className="relative z-10 py-32 md:py-44 px-6 lg:px-16 border-t border-primary/5">
      <div className="max-w-7xl mx-auto text-center">
        <RevealText>
          <p className="font-mono text-[10px] text-accent uppercase tracking-[0.4em] mb-8">GET IN TOUCH</p>
        </RevealText>
        <RevealText delay={0.1}>
          <h2 className="font-playfair text-5xl md:text-7xl lg:text-[8rem] font-medium tracking-tight leading-[0.9] mb-12">
            Ready to build<br /><span className="italic text-muted">something great?</span>
          </h2>
        </RevealText>
        <RevealText delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
            <MagneticButton href="mailto:contact@paxus.in"
              className="px-10 py-5 border border-primary/20 font-mono text-[10px] uppercase tracking-[0.2em] flex items-center gap-4 text-primary hover:text-background"
            >
              <Mail size={14} /><span>Email Us</span>
            </MagneticButton>
            <MagneticButton href="https://www.instagram.com/byteforgespace?igsh=ZjgxemVvbXlmamlt" 
              className="px-10 py-5 border border-primary/20 font-mono text-[10px] uppercase tracking-[0.2em] flex items-center gap-4 text-primary hover:text-background"
            >
              <span className="text-xs">✦</span><span>Follow @byteforge.space</span>
            </MagneticButton>
          </div>
          <p className="mt-8 text-sm text-muted lowercase tracking-wide">
            contact the founder below and my mail - <a href="mailto:pavitra@paxus.in" className="text-primary hover:text-background">pavitra@paxus.in</a>
          </p>
        </RevealText>
      </div>
    </section>
  );
}
