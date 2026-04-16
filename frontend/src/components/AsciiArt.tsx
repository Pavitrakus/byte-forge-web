import { useEffect, useState } from 'react';

const AsciiArt = () => {
    const defaultAscii = `
   ▄▄▄▄▄▄▄▄▄▄▄  ▄▄        ▄  ▄▄▄▄▄▄▄▄▄▄▄  ▄▄▄▄▄▄▄▄▄▄▄  
  ▐░░░░░░░░░░░▌▐░░▌      ▐░▌▐░░░░░░░░░░░▌▐░░░░░░░░░░░▌ 
  ▐░█▀▀▀▀▀▀▀█░▌▐░▌░▌     ▐░▌▐░█▀▀▀▀▀▀▀█░▌▐░█▀▀▀▀▀▀▀█░▌ 
  ▐░▌       ▐░▌▐░▌▐░▌    ▐░▌▐░▌       ▐░▌▐░▌       ▐░▌ 
  ▐░█▄▄▄▄▄▄▄█░▌▐░▌ ▐░▌   ▐░▌▐░▌       ▐░▌▐░▌       ▐░▌ 
  ▐░░░░░░░░░░░▌▐░▌  ▐░▌  ▐░▌▐░▌       ▐░▌▐░▌       ▐░▌ 
  ▐░█▀▀▀▀▀▀▀▀▀ ▐░▌   ▐░▌ ▐░▌▐░▌       ▐░▌▐░▌       ▐░▌ 
  ▐░▌          ▐░▌    ▐░▌▐░▌▐░█▄▄▄▄▄▄▄█░▌▐░█▄▄▄▄▄▄▄█░▌ 
  ▐░▌          ▐░▌     ▐░▐░▌▐░░░░░░░░░░░▌▐░░░░░░░░░░░▌ 
   ▀            ▀       ▀▀▀  ▀▀▀▀▀▀▀▀▀▀▀  ▀▀▀▀▀▀▀▀▀▀▀  
                                                       
    `;

    const [ascii, setAscii] = useState<string>('');

    useEffect(() => {
        // Randomly generate some 'static' or glitch in the ascii art
        const interval = setInterval(() => {
            const lines = defaultAscii.split('\n');
            const randomLine = Math.floor(Math.random() * lines.length);
            const line = lines[randomLine];
            if(line && line.trim() !== '') {
                const chars = '!@#$%^&*()_+-=[]{}|;:",.<>?/~`';
                const randomPos = Math.floor(Math.random() * line.length);
                const newChar = chars[Math.floor(Math.random() * chars.length)];
                lines[randomLine] = line.substring(0, randomPos) + newChar + line.substring(randomPos + 1);
            }
            setAscii(lines.join('\n'));
        }, 300);

        return () => clearInterval(interval);
    }, []);


  return (
    <pre className="text-[10px] md:text-xs leading-none text-gray-500 opacity-20 font-mono whitespace-pre overflow-hidden">
      {ascii || defaultAscii}
    </pre>
  );
};

export default AsciiArt;
