import { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

interface SplitTextProps {
  text: string;
  className?: string;
  charDelay?: number;
  startDelay?: number;
}

const SplitText = ({ text, className = '', charDelay = 0.03, startDelay = 0 }: SplitTextProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  const words = text.split(' ');
  let charIndex = 0;

  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={wIdx} style={{ display: 'inline-block', whiteSpace: 'pre' }}>
          {word.split('').map((char) => {
            const idx = charIndex++;
            return (
              <motion.span
                key={`${wIdx}-${idx}`}
                initial="hidden"
                animate={controls}
                variants={{
                  hidden: { opacity: 0, y: 50, rotateX: -90 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    transition: {
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                      delay: startDelay + idx * charDelay,
                    },
                  },
                }}
                style={{ display: 'inline-block', transformOrigin: 'bottom' }}
              >
                {char}
              </motion.span>
            );
          })}
          {wIdx < words.length - 1 && (
            <span style={{ display: 'inline-block' }}>&nbsp;</span>
          )}
        </span>
      ))}
    </span>
  );
};

export default SplitText;
