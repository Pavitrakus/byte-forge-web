import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative z-10 pt-24 pb-8 px-6 lg:px-16 border-t border-primary/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16 mb-24">
        <div className="flex flex-col gap-8">
           <p className="text-xl md:text-3xl font-bold tracking-tight lowercase max-w-sm">
             architecting the trajectory of the precocious and ungovernable.
           </p>
           <a href="mailto:contact@byteforge.space" className="text-muted hover:text-primary transition-colors text-sm lowercase tracking-wide underline underline-offset-4 decoration-primary/20 hover:decoration-primary">
             contact@byteforge.space
           </a>
        </div>
        
        <div className="flex gap-16 md:gap-32 w-full md:w-auto justify-between md:justify-end">
          <div className="flex flex-col gap-5 text-sm lowercase tracking-wide">
             <span className="text-muted/50 mb-2 italic">navigation</span>
             <Link to="/" className="hoverable hover:text-muted transition-colors">home</Link>
             <Link to="/manifesto" className="hoverable hover:text-muted transition-colors">manifesto</Link>
             <Link to="/infrastructure" className="hoverable hover:text-muted transition-colors">infrastructure</Link>
             <Link to="/team" className="hoverable hover:text-muted transition-colors">team</Link>
             <Link to="/events" className="hoverable hover:text-muted transition-colors">events</Link>
          </div>
          <div className="flex flex-col gap-5 text-sm lowercase tracking-wide">
             <span className="text-muted/50 mb-2 italic">socials</span>
             <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hoverable hover:text-muted transition-colors flex items-center gap-2">x (twitter) <ArrowUpRight size={12}/></a>
             <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hoverable hover:text-muted transition-colors flex items-center gap-2">github <ArrowUpRight size={12}/></a>
             <a href="https://www.instagram.com/byteforgespace?igsh=ZjgxemVvbXlmamlt" target="_blank" rel="noopener noreferrer" className="hoverable hover:text-muted transition-colors flex items-center gap-2">instagram <ArrowUpRight size={12}/></a>
          </div>
        </div>
      </div>
      
      <div className="w-full relative mt-auto border-t border-primary/10 pt-12 flex flex-col items-center">
         <div className="w-full flex justify-between items-center mb-8 px-4 text-xs text-muted lowercase tracking-widest italic">
            <div className="flex items-center gap-2 font-playfair font-bold">
              <span className="w-1.5 h-1.5 bg-primary/20 rounded-full" />
              © {new Date().getFullYear()} byte forge<span className="text-accent">.</span>
            </div>
            <span>all rights reserved.</span>
         </div>
         
         <div className="w-full text-center flex justify-center items-end pb-16 pt-8">
           <h1 className="text-[13vw] leading-normal font-light tracking-tighter lowercase italic font-playfair inline-flex items-baseline relative select-none text-primary/30">
             byte forge<span className="text-accent">.</span>
           </h1>
         </div>
      </div>
    </footer>
  );
}
