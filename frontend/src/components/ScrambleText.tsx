import { useEffect, useState } from 'react';

const ScrambleText = ({ text, className = '' }: { text: string; className?: string }) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = '!<>-_\\\\/[]{}—=+*^?#________';

  useEffect(() => {
    let iteration = 0;
    let interval: number;

    const startScramble = () => {
      clearInterval(interval);
      interval = setInterval(() => {
        setDisplayText((prevText) => {
          return prevText
            .split('')
            .map((_, index) => {
              if (index < iteration) {
                return text[index];
              }
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');
        });

        if (iteration >= text.length) {
          clearInterval(interval);
        }

        iteration += 1 / 1.5;
      }, 15);
    };

    startScramble();

    return () => clearInterval(interval);
  }, [text]);

  return <span className={className}>{displayText}</span>;
};

export default ScrambleText;
