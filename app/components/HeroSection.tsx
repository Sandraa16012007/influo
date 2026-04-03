"use client";

import React, { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { ArrowRight, Star, Zap, Users, ShoppingBag, Target, Rocket, Heart, Sparkles, Globe } from "lucide-react";

interface FloatingElementProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  depth?: number;
}

const FloatingElement = ({ children, delay = 0, duration = 20, className = "", depth = 1 }: FloatingElementProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ 
        opacity: 1,
        y: [0, -20 * depth, 0, 20 * depth, 0],
        x: [0, 15 * depth, 0, -15 * depth, 0],
        rotate: [0, 2 * depth, -2 * depth, 0]
      }}
      transition={{ 
        duration: duration / depth, 
        repeat: Infinity, 
        ease: "easeInOut",
        delay 
      }}
      whileHover={{ scale: 1.1, zIndex: 100 }}
      className={`absolute transition-all duration-700 ${className}`}
      style={{ zIndex: depth * 10 }}
    >
      {children}
    </motion.div>
  );
};

const NeuralPath = ({ d, color = "accent-cyan", duration = 8, delay = 0 }: { d: string, color?: string, duration?: number, delay?: number }) => (
  <g className="opacity-20">
    <motion.path
      d={d}
      stroke={`var(--${color})`}
      strokeWidth="1"
      fill="none"
      initial={{ pathLength: 0, opacity: 0.2 }}
      animate={{ pathLength: 1, opacity: [0.2, 0.5, 0.2] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    />
    {/* Traveling Data Packet */}
    <motion.circle
      r="2"
      fill={`var(--${color})`}
      initial={{ offset: 0 }}
      animate={{ offset: 1 }}
      transition={{ duration: duration / 2, repeat: Infinity, ease: "linear", delay }}
    >
      <animateMotion dur={`${duration / 2}s`} repeatCount="indefinite" path={d} />
    </motion.circle>
    <motion.circle
      r="4"
      fill={`var(--${color})`}
      className="blur-[4px]"
      transition={{ duration: duration / 2, repeat: Infinity, ease: "linear", delay }}
    >
      <animateMotion dur={`${duration / 2}s`} repeatCount="indefinite" path={d} />
    </motion.circle>
  </g>
);

interface NodeNodeProps {
  position: string;
  colorClass?: string;
  delay?: number;
}

const NodeNode = ({ position, colorClass = "accent-cyan", delay = 0 }: NodeNodeProps) => (
  <motion.div
    animate={{ 
      scale: [1, 1.3, 1],
      opacity: [0.3, 0.8, 0.3],
      boxShadow: [
        `0 0 10px var(--${colorClass})`,
        `0 0 40px var(--${colorClass})`,
        `0 0 10px var(--${colorClass})`
      ]
    }}
    transition={{ duration: 4, repeat: Infinity, delay }}
    className={`absolute ${position} w-3 h-3 rounded-full bg-${colorClass} blur-[0.5px] z-0`}
  />
);

export const HeroSection = ({ onOpenAuth }: { onOpenAuth: (mode?: "login" | "signup") => void }) => {
  const containerRef = useRef(null);
  const router = useRouter();

  const tags = [
    { text: "fitness", color: "accent-cyan", pos: "top-[15%] left-[15%]", depth: 0.8 },
    { text: "skincare", color: "accent-pink", pos: "top-[25%] right-[10%]", depth: 1.2 },
    { text: "finance", color: "accent-yellow", pos: "bottom-[50%] left-[10%]", depth: 1.5 },
    { text: "high intent", color: "accent-purple", pos: "bottom-[20%] right-[15%]", depth: 0.9 },
    { text: "premium", color: "accent-cyan", pos: "top-[40%] right-[5%]", depth: 1.1 },
  ];

  const influencers = [
    { name: "RiyaFit", score: 82, avatar: <Users />, pos: "top-[10%] right-[35%]", depth: 2 },
    { name: "AlexTech", score: 91, avatar: <Sparkles />, pos: "bottom-[25%] left-[10%]", depth: 1.5 },
    { name: "SashaGlow", score: 78, avatar: <Heart />, pos: "top-[25%] left-[8%]", depth: 1.8 },
    { name: "MarcoBiz", score: 95, avatar: <Globe />, pos: "bottom-[40%] right-[10%]", depth: 2.2 },
  ];

  return (
    <section ref={containerRef} className="relative min-h-[90vh] w-full flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* BACKGROUND LAYER (Depth 1) */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-tr from-accent-cyan/5 via-background to-accent-purple/5 -z-20 opacity-50" />
      
      {/* ADVANCED SVG NEURAL WEB (Depth 1) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <svg className="w-full h-full">
          <defs>
            <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="0.1" />
              <stop offset="50%" stopColor="var(--accent-purple)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--accent-pink)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <NeuralPath d="M 0 0 Q 50% 50% 100% 100%" color="accent-cyan" duration={12} />
          <NeuralPath d="M 100% 0 Q 50% 50% 0 100%" color="accent-purple" duration={15} delay={2} />
          <NeuralPath d="M 50% 0 L 50% 100%" color="accent-pink" duration={20} delay={5} />
          <NeuralPath d="M 0 50% L 100% 50%" color="accent-yellow" duration={18} delay={1} />
          {/* Constellation lines */}
          <motion.path
            d="M 15% 15% L 35% 10% L 65% 35% L 90% 10% M 10% 25% L 10% 75% L 25% 50% L 50% 50% L 90% 60%"
            stroke="url(#pathGrad)"
            strokeWidth="0.5"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.8 }}
            transition={{ duration: 5, ease: "easeInOut" }}
          />
        </svg>
        <NodeNode position="top-[20%] left-[10%]" colorClass="accent-cyan" delay={0} />
        <NodeNode position="bottom-[20%] right-[10%]" colorClass="accent-purple" delay={1} />
        <NodeNode position="top-[10%] right-[20%]" colorClass="accent-pink" delay={2} />
        <NodeNode position="bottom-[30%] left-[20%]" colorClass="accent-yellow" delay={3} />
        <NodeNode position="top-[50%] left-[50%]" colorClass="accent-cyan" delay={4} />
      </div>

      {/* CENTRAL CONTENT */}
      <div className="relative z-50 text-center max-w-4xl px-8 flex flex-col items-center space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 glass text-[10px] font-bold text-accent-yellow uppercase tracking-widest glow-yellow animate-breathing"
        >
          
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-black leading-[0.9] tracking-tighter uppercase text-white"
        >
          Find influencers <br />
          <span className="text-gradient filter drop-shadow-[0_0_20px_rgba(0,245,255,0.4)]">who actually drive purchases</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 0.5 }}
          className="text-xl text-white max-w-2xl leading-relaxed font-medium"
        >
          Influo uses AI and graph intelligence to map relationships between brands, audiences, and creators — revealing who truly drives conversions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center gap-6"
        >
          <motion.button 
            whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(0,245,255,0.6)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push("/analyse")}
            className="px-10 py-5 bg-accent-cyan text-black font-black rounded-2xl hover:bg-cyan-400 transition-all glow-cyan flex items-center gap-3 group shadow-[0_0_30px_rgba(0,245,255,0.3)]"
          >
            Find Influencers <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onOpenAuth("login")}
            className="px-10 py-5 glass text-white font-black rounded-2xl glass-hover border border-white/10 transition-all hover:scale-110 active:scale-95"
          >
            See how it works
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1.2 }}
          className="text-xs font-black uppercase tracking-[0.3em] text-white"
        >
          No vanity metrics. Only conversion-driven insights.
        </motion.p>
      </div>

      {/* FLOATING ELEMENTS */}
      
      {/* Tags */}
      {tags.map((tag, i) => (
        <FloatingElement key={i} delay={i * 0.1} depth={tag.depth} className={tag.pos}>
          <motion.div 
            whileHover={{ y: -5, scale: 1.1 }}
            className={`px-4 py-2 rounded-full glass border border-${tag.color}/30 text-[10px] font-black uppercase tracking-widest text-${tag.color} glow-${tag.color.split('-')[1]} cursor-default`}
          >
           {tag.text}
          </motion.div>
        </FloatingElement>
      ))}

      {/* Influencer Cards */}
      {influencers.map((card, i) => (
        <FloatingElement key={i} delay={i * 0.1} depth={card.depth} className={card.pos}>
          <motion.div
            whileHover={{ scale: 1.15, rotateY: 15, rotateX: -10, boxShadow: "0 0 40px rgba(168,85,247,0.4)" }}
            className="glass p-5 rounded-[2rem] border border-white/10 shadow-2xl min-w-[180px] backdrop-blur-2xl transition-all duration-300 group cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-purple/20 flex items-center justify-center p-2 border border-accent-purple/40 group-hover:bg-accent-purple/50 group-hover:scale-110 transition-all">
                {card.avatar}
              </div>
              <div>
                <p className="text-sm font-black text-white group-hover:text-accent-pink transition-colors">{card.name}</p>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-accent-yellow fill-accent-yellow" />
                  <span className="text-[10px] font-black text-accent-yellow">SCORE: {card.score}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </FloatingElement>
      ))}

      {/* Ambient data paths in foreground */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-50">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              top: ["0%", "100%"],
              left: [`${20 + i * 30}%`, `${30 + i * 30}%`],
              opacity: [0, 1, 0]
            }}
            transition={{ duration: 10 + i * 5, repeat: Infinity, ease: "linear", delay: i * 3 }}
            className="absolute w-px h-32 bg-gradient-to-b from-transparent via-accent-cyan to-transparent"
          />
        ))}
      </div>
    </section>
  );
};
