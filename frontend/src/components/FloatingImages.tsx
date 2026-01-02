import { useMemo, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Dynamically import all scattered images
const imageModules = import.meta.glob([
  '../assets/scattered/*.{jpg,JPG,avif,webp,png}',
], { 
  eager: true, 
  import: 'default' 
});

const imageData = Object.entries(imageModules).map(([path, src]) => ({
  src: src as string,
  alt: path.split('/').pop()?.split('.')[0] || 'bg',
}));

// Sub-component for safe hook usage (useTransform per item)
const FloatingImageItem = ({ img, scrollYProgress }: { img: any; scrollYProgress: any }) => {
  const yTransform = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -img.speed]
  );

  return (
    <motion.div
      className="absolute gpu-layer"
      style={{
        top: img.top,
        left: img.left,
        width: img.size,
        rotate: img.rotate,
        y: yTransform,
        zIndex: img.zIndex,
        willChange: 'transform',
      }}
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: img.opacity, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 2, delay: img.delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <img
        src={img.src}
        alt={img.alt}
        className="w-full h-auto rounded-[3rem] shadow-2xl border border-white/5"
        loading="lazy"
        decoding="async"
        style={{ opacity: 0.8 }}
      />
    </motion.div>
  );
};

const FloatingImages = () => {
  const { scrollYProgress } = useScroll();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const images = useMemo(() => {
    const shuffled = [...imageData].sort(() => Math.random() - 0.5);
    // Drastically reduce on mobile for buttery performance
    const count = isMobile ? Math.min(6, shuffled.length) : Math.min(18, shuffled.length);
    const finalSelection = shuffled.slice(0, count);
    
    return finalSelection.map((data, i) => {
      const sidePicker = Math.random();
      const isLeft = sidePicker < 0.35;
      const isRight = sidePicker > 0.65;
      
      const verticalPosition = (i / finalSelection.length) * 100; 
      const top = `${verticalPosition + (Math.random() * 8 - 4)}%`;

      let left;
      if (isLeft) {
        left = `${-12 + Math.random() * 18}%`;
      } else if (isRight) {
        left = `${82 + Math.random() * 18}%`;
      } else {
        left = `${15 + Math.random() * 70}%`;
      }

      const sizeMultiplier = isMobile ? 0.5 : 1;
      const size = (350 + Math.random() * 400) * sizeMultiplier;
      const rotate = -30 + Math.random() * 60;
      const speed = (150 + Math.random() * 350) * (isMobile ? 0.4 : 1);
      
      const isCenter = !isLeft && !isRight;
      const opacity = isCenter ? 0.03 + Math.random() * 0.04 : 0.06 + Math.random() * 0.12;
      
      return {
        ...data,
        size,
        top,
        left,
        rotate,
        delay: Math.random() * 2,
        speed,
        opacity,
        zIndex: isCenter ? -10 : -5,
      };
    });
  }, [isMobile]);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {images.map((img, i) => (
        <FloatingImageItem 
          key={`${isMobile ? 'm' : 'd'}-${i}`} 
          img={img} 
          scrollYProgress={scrollYProgress} 
        />
      ))}
    </div>
  );
};

export default FloatingImages;
