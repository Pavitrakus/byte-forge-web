import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import MagneticButton from './MagneticButton';

const ease = [0.16, 1, 0.3, 1] as const;

export default function Navbar({ visible }: { visible: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  if (!visible) return null;

  const links = [
    { name: 'Manifesto', path: '/manifesto' },
    { name: 'Infrastructure', path: '/infrastructure' },
    { name: 'Team', path: '/team' },
    { name: 'Events', path: '/events' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }} animate={{ y: 0 }}
      transition={{ duration: 1, ease }}
      className={`fixed top-0 w-full z-[1000] px-6 lg:px-12 py-5 flex justify-between items-center transition-all duration-700 ${scrolled ? 'bg-background/80 backdrop-blur-xl border-b border-primary/5' : ''}`}
    >
      <Link to="/" className="text-xl tracking-tight hoverable font-bold italic font-playfair">
        byte forge<span className="text-accent">.</span>
      </Link>
      
      <div className="hidden md:flex gap-10 text-sm tracking-wide text-muted">
        {links.map(l => (
          <Link 
            key={l.name} 
            to={l.path} 
            className={`transition-colors duration-500 hoverable lowercase ${location.pathname === l.path ? 'text-primary' : 'hover:text-primary'}`}
          >
            {l.name}
          </Link>
        ))}
      </div>
      
      <div className="flex items-center gap-5">
        <div className="hidden sm:flex items-center gap-2 text-xs text-muted lowercase tracking-widest italic">
          <span className="w-1.5 h-1.5 bg-accent rounded-full glow-pulse" />
          active
        </div>
        <MagneticButton className="px-5 py-2.5 border border-primary/20 text-xs lowercase tracking-wide flex items-center gap-2 text-primary hover:text-background transition-colors duration-300">
          <span>initialize</span><ArrowUpRight size={14} />
        </MagneticButton>
      </div>
    </motion.nav>
  );
}
