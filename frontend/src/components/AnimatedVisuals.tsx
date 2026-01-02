import { motion } from 'framer-motion';

export const TradingGraph = () => {
  return (
    <div className="w-full h-full bg-[#0a0a0a] flex items-center justify-center overflow-hidden relative border border-white/5">
      {/* Grid lines */}
      <div className="absolute inset-0 opacity-10" 
        style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} 
      />
      
      <svg width="100%" height="100%" viewBox="0 0 400 200" className="relative z-10">
        {/* Animated Path */}
        <motion.path
          d="M 0 150 Q 50 130 100 160 T 200 100 T 300 140 T 400 80"
          fill="transparent"
          stroke="#39FF14"
          strokeWidth="3"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Pulsing Dots */}
        {[100, 200, 300].map((x, i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={i === 0 ? 160 : i === 1 ? 100 : 140}
            r="4"
            fill="#39FF14"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
          />
        ))}
      </svg>
      
      {/* Candlestick-like bars */}
      <div className="absolute bottom-4 left-4 flex gap-1 items-end h-12">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="w-1 bg-[#00F3FF]"
            initial={{ height: 0 }}
            animate={{ height: [10, 30, 20, 40, 15][i % 5] }}
            transition={{ duration: 1.5, delay: i * 0.1, repeat: Infinity, repeatType: "reverse" }}
          />
        ))}
      </div>
    </div>
  );
};

export const MediaAnimation = () => {
  return (
    <div className="w-full h-full bg-[#0a0a0a] flex items-center justify-center overflow-hidden relative border border-white/5">
      {/* Rotating CD / Reel */}
      <motion.div 
        className="w-48 h-48 rounded-full border-4 border-dashed border-white/20 flex items-center justify-center relative"
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-40 h-40 rounded-full border-2 border-white/10 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-white/20" />
        </div>
        {/* Animated Play Button */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white/60 border-b-[15px] border-b-transparent ml-2" />
        </motion.div>
      </motion.div>

      {/* Waveform bars */}
      <div className="absolute bottom-8 flex gap-1 items-center">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="w-1.5 bg-accent"
            initial={{ height: 10 }}
            animate={{ height: [15, 40, 10, 50, 20][i % 5] }}
            transition={{ duration: 0.8, delay: i * 0.05, repeat: Infinity, repeatType: "reverse" }}
          />
        ))}
      </div>
    </div>
  );
};
