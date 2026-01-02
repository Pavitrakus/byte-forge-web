import { useState } from 'react';
import { motion } from 'framer-motion';
import tradingImg from '../assets/extras/trading.png';

import tradingImg2 from '../assets/extras/trading2.png';
import designImg from '../assets/extras/design.png';
import designImg2 from '../assets/extras/design2.png';

const extras = [
  { 
    title: "the trading land", 
    text: "crypto trading • abstract graphs • financial logic • alpha generation", 
    images: [tradingImg, tradingImg2]
  },
  { 
    title: "design and production land", 
    text: "cinema cameras • film rolls • design tools • architectural scenery", 
    images: [designImg, designImg2]
  }
];

const ExtraRow = ({ title, text, images, isLast }: { title: string, text: string, images: string[], isLast: boolean }) => {

  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`relative w-full h-48 md:h-64 flex items-center justify-center overflow-hidden cursor-pointer group ${!isLast ? 'border-b border-primary/10' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Fill */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 bg-[#F2F2F2] z-0"
        initial={{ height: "0%" }}
        animate={{ height: isHovered ? "100%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
      
      {/* Default Text */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
        animate={{ 
          opacity: isHovered ? 0 : 1, 
          y: isHovered ? -20 : 0,
          scale: isHovered ? 0.95 : 1
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <h3 className="text-5xl md:text-8xl font-playfair italic text-primary/90 lowercase tracking-wide text-center px-4">
          {title}
        </h3>
      </motion.div>

      {/* Marquee Text */}
      <motion.div 
        className="absolute inset-0 flex items-center z-10 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4, delay: isHovered ? 0.1 : 0 }}
      >
        <div className="whitespace-nowrap overflow-hidden w-full h-full flex">
          <motion.div 
            className="flex items-center shrink-0 h-full text-[#050505] font-playfair italic text-4xl md:text-6xl lowercase"
            initial={{ x: "0%" }}
            animate={{ x: isHovered ? "-50%" : "0%" }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            {[...Array(6)].map((_, i) => (
              <span key={i} className="flex items-center h-full">
                <motion.div
                  className="h-[80%] aspect-video rounded-[2.5rem] overflow-hidden shrink-0 mx-12 shadow-2xl border border-black/5"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ 
                    width: isHovered ? "450px" : 0, 
                    opacity: isHovered ? 1 : 0 
                  }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img src={images[0]} alt={title} className="w-full h-full object-cover" />
                </motion.div>
                <span className="px-20 text-3xl md:text-5xl font-playfair italic leading-none whitespace-nowrap">
                  {text}
                </span>
                <span className="font-mono text-xl text-accent mx-10 not-italic">✦</span>
                <motion.div
                  className="h-[80%] aspect-video rounded-[2.5rem] overflow-hidden shrink-0 mx-12 shadow-2xl border border-black/5"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ 
                    width: isHovered ? "450px" : 0, 
                    opacity: isHovered ? 1 : 0 
                  }}
                  transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img src={images[1]} alt={title} className="w-full h-full object-cover" />
                </motion.div>
                <span className="px-20 text-3xl md:text-5xl font-playfair italic leading-none whitespace-nowrap">
                  {text}
                </span>
                <span className="font-mono text-xl text-accent mx-10 not-italic">✦</span>
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default function ExtrasSection() {
  return (
    <section className="relative z-10 py-32 px-6 lg:px-16 flex flex-col items-center border-b border-primary/5 bg-[#050505]">
      <div className="w-full max-w-[1400px] mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <h2 className="text-6xl md:text-9xl font-playfair italic text-primary lowercase tracking-tighter">
          the extras<span className="text-accent">.</span>
        </h2>
        <p className="text-muted text-xl max-w-sm lowercase font-playfair italic leading-relaxed">
          exploring the boundaries of trade and craft.
        </p>
      </div>

      <div className="w-full max-w-[1400px] border border-primary/10 rounded-[3.5rem] overflow-hidden bg-[#0a0a0a] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)]">
        {extras.map((extra, index) => (
          <ExtraRow 
            key={extra.title} 
            title={extra.title} 
            text={extra.text} 
            images={extra.images}
            isLast={index === extras.length - 1} 
          />
        ))}
      </div>
    </section>
  );
}
