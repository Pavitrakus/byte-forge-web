import { motion } from 'framer-motion';

const BackingSection = () => {
  return (
    <section className="relative z-10 py-32 px-6 lg:px-16 border-b border-primary/5 flex flex-col items-center bg-[#050505]">
      <div className="w-full max-w-[1400px]">
        <motion.p 
          className="text-5xl md:text-8xl lg:text-9xl font-playfair italic leading-[1.1] lowercase tracking-tight text-primary/90"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          our founders are backed by <br className="hidden md:block" />
          <motion.a 
            href="https://www.ycombinator.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#FF4D00] hover:text-[#FF6A00] transition-all duration-300 inline-block"
            whileHover={{ scale: 1.02, x: 10 }}
            style={{ textShadow: '0 0 30px rgba(255,77,0,0.4)' }}
          >
            y combinator
          </motion.a>
          <span className="text-primary/20 mx-4 md:mx-8">,</span>
          <motion.a 
            href="https://a16z.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#39FF14] hover:text-[#5DFF44] transition-all duration-300 inline-block"
            whileHover={{ scale: 1.02, x: 10 }}
            style={{ textShadow: '0 0 30px rgba(57,255,20,0.4)' }}
          >
            a16z
          </motion.a> 
          <span className="text-primary/20 mx-4 md:mx-8">&</span> 
          <motion.a 
            href="https://lsvp.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#00F3FF] hover:text-[#44F7FF] transition-all duration-300 inline-block"
            whileHover={{ scale: 1.02, x: 10 }}
            style={{ textShadow: '0 0 30px rgba(0,243,255,0.4)' }}
          >
            lightspeed
          </motion.a>
          <span className="text-accent">.</span>
        </motion.p>
      </div>
    </section>
  );
};

export default BackingSection;
