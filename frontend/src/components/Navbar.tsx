import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import MagneticButton from './MagneticButton';

const ease = [0.16, 1, 0.3, 1] as const;

export default function Navbar({ visible }: { visible: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!visible) return null;

  const links = [
    { name: 'Manifesto', path: '/manifesto' },
    { name: 'Infrastructure', path: '/infrastructure' },
    { name: 'Team', path: '/team' },
    { name: 'Events', path: '/events' },
    { name: 'Certifications', path: '/certifications' },
    { name: 'Prompthus', path: '/prompthus' },

  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }} animate={{ y: 0 }}
        transition={{ duration: 1, ease }}
        className={`fixed top-0 w-full z-[1000] px-6 lg:px-12 py-5 flex justify-between items-center transition-all duration-700 ${scrolled || isOpen ? 'bg-background/80 backdrop-blur-xl border-b border-primary/5' : ''}`}
      >
        <Link to="/" className="text-xl tracking-tight hoverable font-bold italic font-playfair" onClick={() => setIsOpen(false)}>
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
          
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 relative z-[1001]"
            >
              <motion.span 
                animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 6 : 0 }}
                className="w-6 h-0.5 bg-primary block origin-center"
              />
              <motion.span 
                animate={{ opacity: isOpen ? 0 : 1 }}
                className="w-6 h-0.5 bg-primary block"
              />
              <motion.span 
                animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -6 : 0 }}
                className="w-6 h-0.5 bg-primary block origin-center"
              />
            </button>
          </div>

          <div className="hidden md:block">
            <MagneticButton className="px-5 py-2.5 border border-primary/20 text-xs lowercase tracking-wide flex items-center gap-2 text-primary hover:text-background transition-colors duration-300">
              <span>initialize</span><ArrowUpRight size={14} />
            </MagneticButton>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={false}
        animate={{ 
          clipPath: isOpen ? 'circle(150% at 100% 0%)' : 'circle(0% at 100% 0%)',
        }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 bg-background z-[999] md:hidden flex flex-col justify-center px-6"
        style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
      >
        <div className="flex flex-col gap-8">
          {links.map((l, i) => (
            <motion.div
              key={l.name}
              initial={{ opacity: 0, x: 20 }}
              animate={{ 
                opacity: isOpen ? 1 : 0, 
                x: isOpen ? 0 : 20 
              }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <Link 
                to={l.path} 
                onClick={() => setIsOpen(false)}
                className="text-4xl font-bold tracking-tighter lowercase italic"
              >
                {l.name}
              </Link>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: isOpen ? 1 : 0, 
              y: isOpen ? 0 : 20 
            }}
            transition={{ delay: 0.8 }}
            className="pt-12 border-t border-primary/10"
          >
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                setIsOpen(false);
                alert("applications open soon");
              }}
              className="flex items-center gap-4 text-accent text-xl font-bold lowercase italic"
            >
              apply to bf <ArrowUpRight size={24} />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}