"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { NetworkBackground } from "../../components/NetworkBackground";
import { InfluenceGraph } from "../../components/InfluenceGraph";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Target, 
  TrendingUp, 
  Users, 
  Activity, 
  ChevronRight, 
  Zap,
  ArrowRightLeft,
  ArrowUpRight
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Simulated Data
const CREATOR = {
  name: "Alex Fitness",
  url: "https://instagram.com",
  avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
  niche: "Fitness & Wellness",
  followers: "1.2M Subscribers",
  score: 98,
  description: "This creator drives conversions because their audience overlaps with high-intent fitness buyers who frequently purchase similar products.",
  tags: ["Fitness", "Supplements", "Muscle Gain", "High Intent"],
  breakdown: [
    { label: "Purchase Influence", value: 92, weight: "40%", color: "bg-accent-cyan", text: "text-accent-cyan", glow: "glow-cyan" },
    { label: "Engagement Quality", value: 95, weight: "30%", color: "bg-accent-purple", text: "text-accent-purple", glow: "glow-purple" },
    { label: "Audience Match", value: 99, weight: "30%", color: "bg-accent-pink", text: "text-accent-pink", glow: "glow-pink" },
  ],
  audienceSegments: [
    { label: "Fitness Enthusiasts", value: 45, color: "bg-accent-cyan" },
    { label: "Casual Buyers", value: 35, color: "bg-accent-purple" },
    { label: "Premium Buyers", value: 20, color: "bg-accent-pink" },
  ]
};

const INSIGHTS = [
  {
    title: "High purchase intent cluster detected",
    subtitle: "85% matching audience probability",
    icon: <Target className="w-5 h-5 text-accent-cyan" />,
    glow: "glow-cyan"
  },
  {
    title: "Micro-influencers show higher conversion efficiency",
    subtitle: "Alex outperforms standard benchmark by 3.2x",
    icon: <Zap className="w-5 h-5 text-accent-yellow" />,
    glow: "glow-yellow"
  }
];

export default function InfluencerDashboard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-x-hidden selection:bg-accent-cyan/30 flex flex-col">
      <NetworkBackground />
      <Navbar />
      
      <div className="flex-1 relative pt-32 pb-20 px-6 md:px-12 lg:px-24 max-w-[1800px] mx-auto w-full">
        <div className="flex flex-col xl:flex-row gap-12">
          
          {/* LEFT COLUMN - MAIN ANALYTICS */}
          <div className="flex-1 min-w-0 flex flex-col gap-10">
            
            {/* SECTION 1: HEADER */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 glass p-8 rounded-[2rem] border border-white/10 relative overflow-hidden"
            >
              {/* Shimmer Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent animate-[shimmer_2s_infinite] pointer-events-none" />
              
              <div className="flex items-center gap-6 relative z-10">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full border border-accent-cyan animate-[spin_4s_linear_infinite] glow-cyan opacity-50" />
                  <div className="absolute inset-2 rounded-full border border-accent-purple animate-[spin_3s_linear_infinite_reverse] glow-purple opacity-50" />
                  <img src={CREATOR.avatar} alt={CREATOR.name} className="w-24 h-24 rounded-full object-cover border-4 border-background relative z-10" />
                </div>
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
                      {CREATOR.name}
                    </h1>
                    <Link href={CREATOR.url} target="_blank" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/50 hover:text-white group/link relative z-20 tooltip-trigger">
                       <ArrowUpRight className="w-5 h-5 group-hover/link:animate-pulse" />
                    </Link>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 text-[10px] font-black uppercase tracking-widest text-accent-cyan glow-cyan">
                      {CREATOR.niche}
                    </span>
                    <span className="text-xs font-bold text-white/50 uppercase tracking-widest">
                      {CREATOR.followers}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end relative z-10 text-right">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-1">Influence Score</p>
                <div className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-white/40 drop-shadow-[0_0_20px_rgba(255,255,255,0.4)] animate-pulse-slow">
                  {CREATOR.score}
                </div>
                <p className="text-[9px] text-white/30 tracking-widest uppercase max-w-[250px] mt-2">
                  Based on purchase behavior, engagement quality, & audience match
                </p>
              </div>
            </motion.div>

            {/* TAGS */}
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.2 }}
               className="flex flex-wrap gap-2"
            >
              {CREATOR.tags.map((tag, i) => (
                <span key={i} className="px-4 py-1.5 rounded-lg bg-white/[0.2] border border-white/5 text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white transition-colors cursor-default">
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* SECTION 3: "WHY THIS INFLUENCER?" (Moved up for better narrative flow) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass p-6 rounded-2xl border border-accent-cyan/20 glow-cyan relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent-cyan to-accent-purple" />
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent-cyan/10 rounded-xl group-hover:bg-accent-cyan/20 transition-colors pointer-events-none">
                  <Sparkles className="w-6 h-6 text-accent-cyan" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-[0.15em] text-accent-cyan mb-2">AI Verdict</h3>
                  <p className="text-sm md:text-base text-white/90 font-medium leading-relaxed">
                    "{CREATOR.description}"
                  </p>
                </div>
              </div>
            </motion.div>

            {/* SECTION 2: BREAKDOWN */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass p-8 rounded-[2rem] border border-white/10"
            >
              <div className="flex justify-between items-end mb-8 border-b border-white/5 pb-4">
                 <div>
                    <h2 className="text-xl font-black uppercase tracking-widest text-white">Score Breakdown</h2>
                    <p className="text-[10px] tracking-widest uppercase text-white/40 mt-1">Weighted toward actual purchase behavior</p>
                 </div>
              </div>

              <div className="space-y-6">
                {CREATOR.breakdown.map((item, i) => (
                  <div key={i} className="group cursor-help relative">
                    <div className="flex justify-between text-[11px] font-black uppercase tracking-widest mb-2">
                      <div className="flex gap-2 items-center">
                         <span className="text-white/60">{item.label}</span>
                         <span className="text-white/20 text-[9px]">({item.weight})</span>
                      </div>
                      <span className={item.text}>{item.value}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.2 }}
                        className={`h-full ${item.color} ${item.glow}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* SECTION 4: INFLUENCE PATH VISUALIZATION */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass p-8 rounded-[2rem] border border-white/10 flex flex-col"
            >
              <div className="mb-6">
                <h2 className="text-xl font-black uppercase tracking-widest text-white">How influence flows</h2>
                <p className="text-[10px] tracking-widest uppercase text-white/40 mt-1">This shows how audiences connect your product to this creator</p>
              </div>
              <div className="w-full h-[500px] lg:h-[600px] border border-white/5 rounded-xl overflow-hidden glass bg-black/40 relative">
                 <InfluenceGraph />
              </div>
            </motion.div>

          </div>

          {/* RIGHT COLUMN - STICKY PANELS */}
          <div className="w-full xl:w-[400px] shrink-0 flex flex-col gap-8">
            <div className="xl:sticky xl:top-32 flex flex-col gap-8">
              
              {/* SECTION 5: AUDIENCE CLUSTER VIEW */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="glass p-8 rounded-[2rem] border border-white/10"
              >
                <div className="mb-8">
                   <h2 className="text-sm font-black uppercase tracking-[0.2em] text-white/50 flex items-center gap-3">
                     <span className="w-2 h-2 rounded-full bg-accent-purple glow-purple" />
                     Audience Composition
                   </h2>
                   <p className="text-[9px] uppercase font-bold tracking-widest text-white/30 mt-2">Clusters based on behavior</p>
                </div>

                <div className="space-y-4 relative group">
                  {/* Segmented Bar Visual */}
                  <div className="h-4 w-full rounded-md overflow-hidden flex shadow-[0_0_20px_rgba(255,255,255,0.05)] cursor-crosshair">
                     {CREATOR.audienceSegments.map((seg, i) => (
                       <motion.div 
                         key={i} 
                         initial={{ width: 0 }}
                         animate={{ width: `${seg.value}%` }}
                         transition={{ duration: 1, delay: 0.5 + (i * 0.2) }}
                         className={`h-full ${seg.color} border-r border-background hover:brightness-150 transition-all`}
                       />
                     ))}
                  </div>
                  
                  {/* Legend */}
                  <div className="pt-4 grid grid-cols-1 gap-3">
                    {CREATOR.audienceSegments.map((seg, i) => (
                      <div key={i} className="flex items-center justify-between group/item hover:bg-white/[0.03] p-2 rounded-lg transition-colors">
                        <div className="flex items-center gap-3">
                           <span className={`w-2 h-2 rounded-full ${seg.color} shadow-[0_0_10px_var(--tw-shadow-color)] shadow-${seg.color.replace('bg-', '')}`} />
                           <span className="text-xs font-bold text-white/80 uppercase tracking-widest group-hover/item:text-white transition-colors">{seg.label}</span>
                        </div>
                        <span className="text-sm font-black text-white/50 group-hover/item:text-white transition-colors">{seg.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* SECTION 6: RIGHT PANEL (STACKED CARDS) */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="glass p-8 rounded-[2rem] border border-white/10"
              >
                <h2 className="text-sm font-black uppercase tracking-[0.2em] text-white/50 mb-8 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent-pink glow-pink" />
                  Quick Insights
                </h2>
                
                <div className="space-y-4">
                  {INSIGHTS.map((insight, idx) => (
                    <div 
                      key={idx}
                      className="glass-hover rounded-2xl p-5 border border-white/5 flex gap-4 items-start group transition-all duration-300 hover:scale-[1.02]"
                    >
                      <div className={`p-3 rounded-xl bg-white/[0.03] border border-white/10 group-hover:${insight.glow} transition-all duration-300 shrink-0`}>
                        {insight.icon}
                      </div>
                      <div>
                        <p className="text-sm text-white/90 font-bold mb-1 leading-snug">
                          {insight.title}
                        </p>
                        <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                          {insight.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-2 gap-4">
                   <div className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/5">
                      <p className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold mb-1">Avg Engagement</p>
                      <p className="text-xl font-black text-accent-cyan">12.4%</p>
                   </div>
                   <div className="text-center p-4 rounded-xl bg-white/[0.01] border border-white/5">
                      <p className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold mb-1">Conversion %</p>
                      <p className="text-xl font-black text-accent-purple">94%</p>
                   </div>
                </div>
              </motion.div>

              {/* SECTION 7: COMPARISON CTA */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <button className="w-full py-6 rounded-[2rem] glass hover:bg-white/[0.08] hover:border-white/30 border border-white/10 transition-all duration-300 group relative overflow-hidden flex flex-col items-center justify-center gap-2">
                   <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                   <ArrowRightLeft className="w-6 h-6 text-white/50 group-hover:text-white transition-colors mb-1" />
                   <span className="text-sm font-black uppercase tracking-[0.2em] text-white">Compare Influencers</span>
                   <span className="text-[10px] font-bold text-white/40 tracking-widest uppercase mt-1">Choose based on impact, not popularity</span>
                </button>
              </motion.div>

            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
