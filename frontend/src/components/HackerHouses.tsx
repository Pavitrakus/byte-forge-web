import { useState } from 'react';
import { motion } from 'framer-motion';

import kanpurImg from './places/kanpur111.jpg';
import bangluruImg from './places/bangluru111.webp';
import singaporeImg from './places/singapore.avif';
import lucknowImg from './places/lucknow.jpg';

const houses = [
  { city: "kanpur", text: "cohort 4 in kanpur", image: kanpurImg },
  { city: "bangluru", text: "cohort 1 in bangluru", image: bangluruImg },
  { city: "singapore", text: "cohort 0 in singapore", image: singaporeImg },
  { city: "lucknow", text: "cohort 0 in lucknow", image: lucknowImg }
];

const HouseRow = ({ city, text, image, isLast }: { city: string, text: string, image: string, isLast: boolean }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`relative w-full h-48 md:h-72 flex items-center justify-center overflow-hidden cursor-pointer group ${!isLast ? 'border-b border-primary/10' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Water Fill Background */}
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
        <h3 className="text-5xl md:text-8xl font-playfair italic text-primary/90 lowercase tracking-wide">{city}</h3>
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
            className="flex items-center shrink-0 h-full text-[#050505] font-playfair italic text-4xl md:text-5xl lowercase"
            initial={{ x: "0%" }}
            animate={{ x: isHovered ? "-50%" : "0%" }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          >
            {[...Array(8)].map((_, i) => (
              <span key={i} className="flex items-center h-full">
                <span className="px-6">{text}</span>
                <span className="font-mono text-xl text-accent mx-6 not-italic">✦</span>
                <motion.div
                  className="h-full rounded-full overflow-hidden shrink-0 mx-4"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{
                    width: isHovered ? "420px" : 0,
                    opacity: isHovered ? 1 : 0
                  }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img src={image} alt={city} className="w-full h-full object-cover" />
                </motion.div>
                <span className="font-mono text-xl text-accent mx-6 not-italic">✦</span>
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default function HackerHouses() {
  return (
    <section className="relative z-10 py-32 px-6 lg:px-16 flex flex-col items-center border-b border-primary/5 bg-[#050505]">
      <div className="w-full max-w-[1400px] mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <h2 className="text-6xl md:text-9xl font-playfair italic text-primary lowercase tracking-tighter">
          our hacker houses<span className="text-accent">.</span>
        </h2>
        <p className="text-muted text-xl max-w-sm lowercase font-playfair italic leading-relaxed">
          four cohorts, four cities. kanpur is where it started, the world is next.
        </p>
      </div>

      <div className="w-full max-w-[1400px] border border-primary/10 rounded-[3.5rem] overflow-hidden bg-[#0a0a0a] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)]">
        {houses.map((house, index) => (
          <HouseRow 
            key={house.city} 
            city={house.city} 
            text={house.text} 
            image={house.image}
            isLast={index === houses.length - 1} 
          />
        ))}
      </div>
    </section>
  );
}
