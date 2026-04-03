"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Loader2, Sparkles, Network, Database, Cpu } from "lucide-react";

interface ProcessingOverlayProps {
  onClose: () => void;
}

const steps = [
  { icon: Database, text: "Understanding product context...", detail: "Parsing brand identity & market segment", color: "accent-cyan" },
  { icon: Network, text: "Mapping audience relationships...", detail: "Identifying high-intent connection nodes", color: "accent-purple" },
  { icon: Cpu, text: "Calculating conversion probability...", detail: "Processing historical influence paths", color: "accent-pink" },
  { icon: Sparkles, text: "Optimizing influencer selection...", detail: "Ranking creators by conversion-driving ROI", color: "accent-yellow" }
];

export const ProcessingOverlay = ({ onClose }: ProcessingOverlayProps) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-background/80 backdrop-blur-3xl flex items-center justify-center p-6"
    >
      {/* Background Neural Web (Intense version) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <svg className="w-full h-full">
          {[...Array(20)].map((_, i) => (
            <motion.line
              key={i}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="var(--accent-yellow)"
              strokeWidth="0.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 0.5, 0] }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                delay: Math.random() * 2,
                ease: "easeInOut" 
              }}
            />
          ))}
        </svg>
      </div>

      <div className="max-w-md w-full relative">
        <div className="text-center mb-12">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 mx-auto mb-6 relative flex items-center justify-center"
          >
             <div className="absolute inset-0 rounded-full border-4 border-accent-yellow/10 border-t-accent-yellow glow-yellow animate-pulse-slow" />
             <Zap className="w-10 h-10 text-accent-yellow glow-yellow" />
          </motion.div>
          <h2 className="text-2xl font-black uppercase tracking-tighter text-white mb-2">
            Synthesizing Intelligence
          </h2>
          <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em]">
            Influo engine is mapping the network
          </p>
        </div>

        <div className="space-y-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isActive = i === currentStep;
            const isCompleted = i < currentStep;
            
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0.2, x: -20 }}
                animate={{ 
                  opacity: isActive ? 1 : (isCompleted ? 0.6 : 0.2),
                  x: isActive ? 0 : (isCompleted ? 0 : -10),
                  scale: isActive ? 1.05 : 1
                }}
                className={`flex items-start gap-5 p-5 rounded-3xl border transition-all duration-500 ${
                  isActive 
                    ? `bg-white/5 border-${step.color}/40 glow-${step.color.split('-')[1]}` 
                    : "border-white/5"
                }`}
              >
                <div className={`p-3 rounded-2xl ${isActive ? `bg-${step.color}/20 text-${step.color}` : "bg-white/5 text-white/20"}`}>
                  {isActive ? (
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity }}>
                      <Icon className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>
                
                <div className="flex-1">
                   <div className="flex items-center justify-between">
                     <p className={`text-xs font-black uppercase tracking-widest ${isActive ? "text-white" : "text-white/40"}`}>
                       {step.text}
                     </p>
                     {isActive && <Loader2 className="w-3 h-3 text-accent-cyan animate-spin" />}
                   </div>
                   <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mt-1">
                     {step.detail}
                   </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
