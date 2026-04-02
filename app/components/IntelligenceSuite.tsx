"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Share2, Users, BarChart3, TrendingUp } from "lucide-react";

const features = [
  {
    title: "Top Influencers by Purchase Impact",
    description: "Filter creators not by likes, but by the actual GMV they generate across specialized categories.",
    icon: ShoppingCart,
    color: "cyan"
  },
  {
    title: "Influence Score Breakdown",
    description: "Proprietary 100-point metric combining trust, relevance, and history of active conversion.",
    icon: Star,
    color: "purple"
  },
  {
    title: "Influence Path Visualization",
    description: "Track exactly how content leads to carts with visual 360-degree intelligence mapping.",
    icon: Share2,
    color: "pink"
  },
  {
    title: "Audience Intelligence",
    description: "Deep dive into demographics, purity, bot-detection, and psychographic affinity matching.",
    icon: Users,
    color: "yellow"
  },
  {
    title: "Engagement vs Conversion Insights",
    description: "Identify who actually converts, not just performs. Bridge the gap between vanity and ROI.",
    icon: BarChart3,
    color: "cyan"
  }
];

export const IntelligenceSuite = () => {
  return (
    <section className="py-12 container mx-auto px-12 relative overflow-hidden">
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent-purple/10 blur-[120px] -z-10" />
      
      <div className="mb-20 space-y-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4"
        >
          <div className="h-px w-12 bg-accent-yellow" />
          <span className="text-xs font-black uppercase tracking-[0.3em] text-accent-yellow">Intelligence Suite</span>
        </motion.div>
        <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tightest leading-none">
          Built for decision-<br />making, <span className="text-accent-pink">not guessing</span>
        </h2>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ 
              y: -25, 
              scale: 1.05, 
              boxShadow: `0 30px 60px rgba(0,0,0,0.6), 0 0 40px var(--accent-${feature.color})` 
            }}
            className={`glass glass-hover p-10 rounded-[3rem] relative overflow-hidden group border border-white/5 flex flex-col justify-between min-h-[320px] transition-all duration-500 perspective-1000 ${i === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}
          >
            {/* Corner Accent */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-accent-${feature.color}/10 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10`} />
            
            <motion.div 
              whileHover={{ rotate: 360, scale: 1.2 }}
              transition={{ duration: 0.8, ease: "anticipate" }}
              className={`w-14 h-14 rounded-2xl bg-accent-${feature.color}/5 border border-accent-${feature.color}/20 flex items-center justify-center mb-10 group-hover:bg-accent-${feature.color}/20 transition-all duration-500`}
            >
              <feature.icon className={`w-7 h-7 text-accent-${feature.color} group-hover:filter group-hover:drop-shadow-[0_0_8px_rgba(var(--accent-${feature.color}),0.8)]`} />
            </motion.div>
            
            <div className="space-y-4">
              <h3 className="text-2xl font-black leading-tight uppercase">{feature.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed font-medium">{feature.description}</p>
            </div>
            
            {/* Interactive Element Decoration */}
            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
              <div className="flex gap-1">
                {[1, 2, 3].map((_, j) => (
                  <motion.div
                    key={j}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: j * 0.2 }}
                    className={`h-1 w-4 rounded-full bg-accent-${feature.color}`}
                  />
                ))}
              </div>
              <TrendingUp className="w-4 h-4 text-white/20 group-hover:text-white transition-colors" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
