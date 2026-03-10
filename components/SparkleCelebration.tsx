import React from 'react';
import { motion } from 'motion/react';

const SparkleCelebration: React.FC = () => {
  const sparkles = Array.from({ length: 20 });

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {sparkles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            scale: 0, 
            x: Math.random() * window.innerWidth, 
            y: Math.random() * window.innerHeight 
          }}
          animate={{ 
            opacity: [0, 1, 0], 
            scale: [0, 1.5, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 1 + Math.random() * 2, 
            repeat: Infinity, 
            delay: Math.random() * 2 
          }}
          className="absolute text-3xl text-yellow-400"
        >
          ✨
        </motion.div>
      ))}
    </div>
  );
};

export default SparkleCelebration;
