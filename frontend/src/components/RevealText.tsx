import { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

interface RevealTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

const RevealText = ({ children, className = '', delay = 0, direction = 'up' }: RevealTextProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const controls = useAnimation();

  const directionMap = {
    up: { y: 80, x: 0 },
    down: { y: -80, x: 0 },
    left: { x: 80, y: 0 },
    right: { x: -80, y: 0 },
  };

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  return (
    <div ref={ref} style={{ overflow: 'hidden' }}>
      <motion.div
        className={className}
        initial="hidden"
        animate={controls}
        variants={{
          hidden: {
            opacity: 0,
            ...directionMap[direction],
          },
          visible: {
            opacity: 1,
            y: 0,
            x: 0,
            transition: {
              duration: 1,
              ease: [0.16, 1, 0.3, 1],
              delay,
            },
          },
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default RevealText;
