"use client";

import React from "react";
import { motion } from "framer-motion";
import { Brain, MapPin, BarChart, Search, Network, PieChart } from "lucide-react";

const steps = [
  {
    title: "Understand",
    description: "AI extracts product intent, audience signals, and semantic meaning.",
    icon: Search,
    color: "accent-cyan"
  },
  {
    title: "Map",
    description: "We build a graph connecting brands, products, audiences, and creators.",
    icon: Network,
    color: "accent-purple"
  },
  {
    title: "Analyze",
    description: "TigerGraph identifies influencers based on real purchase behavior.",
    icon: PieChart,
    color: "accent-pink"
  }
];

export const NeuralPipeline = () => {
  return (
    <section id="features" className="py-24 container mx-auto px-6 relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/5 blur-[100px] -z-10" />
      
      <div className="text-center mb-20 space-y-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl lg:text-6xl font-black uppercase tracking-tight"
        >
          How Influo Finds Real Influence
        </motion.h2>
        <div className="h-1 w-24 bg-gradient-to-r from-accent-cyan to-accent-purple mx-auto rounded-full" />
      </div>
      
      <div className="grid md:grid-cols-3 gap-12 relative">
        {/* Connecting Lines (Desktop) */}
        <div className="hidden md:block absolute top-[60px] left-0 w-full h-[2px] bg-white/5 -z-10" />
        
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ y: -10, scale: 1.02, boxShadow: "0 0 30px rgba(0,245,255,0.2)" }}
            className="glass glass-hover p-10 rounded-[3rem] space-y-8 group relative border border-white/5 cursor-default transition-all duration-500"
          >
            <motion.div 
              whileHover={{ rotate: 360, scale: 1.2 }}
              transition={{ duration: 0.8, ease: "anticipate" }}
              className={`w-16 h-16 rounded-[1.5rem] bg-${step.color}/10 border border-${step.color}/30 flex items-center justify-center glow-${step.color.split('-')[1]} group-hover:bg-${step.color}/20 transition-all duration-500`}
            >
              <step.icon className={`w-8 h-8 text-${step.color}`} />
            </motion.div>
            
            <div className="space-y-4">
              <h3 className="text-3xl font-black uppercase tracking-tight group-hover:text-white transition-colors">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed font-medium group-hover:text-white/80 transition-colors">
                {step.description}
              </p>
            </div>
            
            {/* Number Indicator */}
            <motion.div 
              whileHover={{ scale: 1.2, opacity: 0.1 }}
              className="absolute top-6 right-8 text-6xl font-black text-white/[0.03] select-none group-hover:text-white/[0.08] transition-all"
            >
              0{i + 1}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
