"use client";

import React from "react";
import { motion } from "framer-motion";

const Node = ({ position, colorClass = "accent-cyan", delay = 0 }: { position: string, colorClass?: string, delay?: number }) => (
  <motion.div
    animate={{ 
      scale: [1, 1.2, 1],
      opacity: [0.1, 0.3, 0.1],
    }}
    transition={{ duration: 5, repeat: Infinity, delay, ease: "easeInOut" }}
    className={`absolute ${position} w-2 h-2 rounded-full bg-${colorClass} blur-[1px] z-0`}
  />
);

const Connection = ({ d, color = "accent-cyan", duration = 10, delay = 0 }: { d: string, color?: string, duration?: number, delay?: number }) => (
  <g className="opacity-10">
    <motion.path
      d={d}
      stroke={`var(--${color})`}
      strokeWidth="0.5"
      fill="none"
      initial={{ pathLength: 0, opacity: 0.1 }}
      animate={{ pathLength: 1, opacity: [0.1, 0.2, 0.1] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    />
  </g>
);

export const NetworkBackground = () => {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden -z-10">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      
      <svg className="w-full h-full">
        <Connection d="M 10% 10% L 30% 25% L 20% 50% L 5% 70%" color="accent-cyan" delay={0} />
        <Connection d="M 90% 15% L 70% 30% L 80% 55% L 95% 40%" color="accent-purple" delay={2} />
        <Connection d="M 50% 5% L 60% 25% L 40% 45% L 55% 70%" color="accent-pink" delay={4} />
        <Connection d="M 15% 85% L 35% 75% L 50% 90% L 75% 80%" color="accent-yellow" delay={1} />
        
        {/* Dynamic paths that cross */}
        <Connection d="M 0 50% Q 50% 10% 100% 50%" color="accent-cyan" duration={15} />
        <Connection d="M 100% 60% Q 50% 90% 0 60%" color="accent-purple" duration={18} />
      </svg>

      <Node position="top-[15%] left-[25%]" colorClass="accent-cyan" delay={0} />
      <Node position="top-[40%] right-[15%]" colorClass="accent-purple" delay={1.5} />
      <Node position="bottom-[30%] left-[10%]" colorClass="accent-pink" delay={3} />
      <Node position="bottom-[20%] right-[25%]" colorClass="accent-yellow" delay={4.5} />
      <Node position="top-[60%] left-[45%]" colorClass="accent-cyan" delay={2.5} />
      
      {/* Ambient moving particles */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              top: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
              left: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
              opacity: [0, 0.2, 0]
            }}
            transition={{ duration: 15 + i * 5, repeat: Infinity, ease: "linear", delay: i * 2 }}
            className={`absolute w-1 h-1 rounded-full bg-accent-cyan blur-[2px]`}
          />
        ))}
      </div>
    </div>
  );
};
