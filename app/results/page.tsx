"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { NetworkBackground } from "../components/NetworkBackground";
import { motion } from "framer-motion";
import { ArrowUpRight, Zap, Target as TargetIcon, TrendingUp, Lightbulb } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const INFLUENCERS = [
  {
    id: 1,
    name: "Alex Fitness",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    followers: "1.2M",
    niche: "Fitness",
    score: 98,
    reach: 90,
    engagement: 95,
    conversion: 99,
    url: "https://instagram.com",
    theme: "cyan"
  },
  {
    id: 2,
    name: "Sarah Sweats",
    avatar: "https://i.pravatar.cc/150?u=a04258a2462d826712d",
    followers: "850K",
    niche: "Workout",
    score: 94,
    reach: 85,
    engagement: 98,
    conversion: 92,
    url: "https://youtube.com",
    theme: "purple"
  },
  {
    id: 3,
    name: "Iron Mike",
    avatar: "https://i.pravatar.cc/150?u=a048581f4e29026701d",
    followers: "2.1M",
    niche: "Bodybuilding",
    score: 89,
    reach: 95,
    engagement: 82,
    conversion: 86,
    url: "https://instagram.com",
    theme: "pink"
  },
  {
    id: 4,
    name: "Yoga Jane",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704f",
    followers: "500K",
    niche: "Flexibility",
    score: 87,
    reach: 70,
    engagement: 99,
    conversion: 85,
    url: "https://youtube.com",
    theme: "cyan" // fallback to cyan since yellow is available but standardizing helps
  },
  {
    id: 5,
    name: "Fit Boy",
    avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d",
    followers: "300K",
    niche: "Calisthenics",
    score: 85,
    reach: 60,
    engagement: 95,
    conversion: 88,
    url: "https://instagram.com",
    theme: "purple"
  }
];

const INSIGHTS = [
  {
    title: "High purchase intent cluster detected",
    icon: <TargetIcon className="w-5 h-5 text-accent-cyan" />,
    glow: "glow-cyan"
  },
  {
    title: "Top creators perform strongest in fitness audience",
    icon: <TrendingUp className="w-5 h-5 text-accent-purple" />,
    glow: "glow-purple"
  },
  {
    title: "Micro-influencers show higher conversion rates",
    icon: <Lightbulb className="w-5 h-5 text-accent-pink" />,
    glow: "glow-pink"
  }
];

const getThemeClasses = (theme: string) => {
  switch (theme) {
    case 'cyan': return { text: 'text-accent-cyan', bg: 'bg-accent-cyan/10', bgSolid: 'bg-accent-cyan', border: 'border-accent-cyan/30', glow: 'glow-cyan', from: 'from-accent-cyan', hoverBg: 'hover:bg-accent-cyan/10' };
    case 'purple': return { text: 'text-accent-purple', bg: 'bg-accent-purple/10', bgSolid: 'bg-accent-purple', border: 'border-accent-purple/30', glow: 'glow-purple', from: 'from-accent-purple', hoverBg: 'hover:bg-accent-purple/10' };
    case 'pink': return { text: 'text-accent-pink', bg: 'bg-accent-pink/10', bgSolid: 'bg-accent-pink', border: 'border-accent-pink/30', glow: 'glow-pink', from: 'from-accent-pink', hoverBg: 'hover:bg-accent-pink/10' };
    default: return { text: 'text-accent-cyan', bg: 'bg-accent-cyan/10', bgSolid: 'bg-accent-cyan', border: 'border-accent-cyan/30', glow: 'glow-cyan', from: 'from-accent-cyan', hoverBg: 'hover:bg-accent-cyan/10' };
  }
};

const MiniBar = ({ label, value, themeClasses }: { label: string, value: number, themeClasses: any }) => (
  <div className="w-full">
    <div className="flex justify-between text-[10px] uppercase font-bold tracking-wider text-white/50 mb-1">
      <span>{label}</span>
      <span className={themeClasses.text}>{value}%</span>
    </div>
    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
      <motion.div 
         initial={{ width: 0 }}
         whileInView={{ width: `${value}%` }}
         transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
         className={`h-full ${themeClasses.bgSolid} ${themeClasses.glow}`}
      />
    </div>
  </div>
);

const InfluencerCard = ({ inf, idx }: { inf: typeof INFLUENCERS[0], idx: number }) => {
  const theme = getThemeClasses(inf.theme);
  
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: idx * 0.1 }}
      className={`snap-center shrink-0 w-[320px] md:w-[340px] glass rounded-3xl p-6 relative group overflow-hidden border border-white/10 hover:border-white/40 transition-all duration-500 transform-gpu hover:-translate-y-2 hover:shadow-2xl hover:shadow-${inf.theme}/20`}
    >
      <div className={`absolute -top-20 -right-20 w-40 h-40 ${theme.bg} blur-[60px] pointer-events-none group-hover:scale-150 transition-all duration-700`} />
      
      {/* Shimmer Effect */}
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.1] to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />

      <div className="flex items-start justify-between mb-6 relative z-10">
        <div className="flex items-center gap-4">
           <div className={`w-14 h-14 rounded-full p-0.5 bg-gradient-to-br ${theme.from} to-transparent`}>
              <img src={inf.avatar} alt={inf.name} className="w-full h-full rounded-full object-cover border-2 border-background" />
           </div>
           <div>
              <h3 className="text-lg font-black text-white">{inf.name}</h3>
              <p className="text-xs text-white/50 font-bold">{inf.followers} Followers</p>
           </div>
        </div>
        <Link href={inf.url} target="_blank" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/50 hover:text-white group/link">
           <ArrowUpRight className="w-4 h-4 group-hover/link:animate-pulse" />
        </Link>
      </div>

      <div className="mb-6 relative z-10">
         <div className={`px-3 py-1 rounded-full bg-white/5 border border-white/10 inline-block text-[10px] font-black uppercase ${theme.text} tracking-widest mb-4`}>
            {inf.niche}
         </div>
         <div className="text-center group-hover:scale-105 transition-transform duration-500">
            <p className="text-[10px] text-white/40 font-black uppercase tracking-widest mb-1">Influence Score</p>
            <div className={`text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 ${theme.glow}`}>
                {inf.score}
            </div>
         </div>
      </div>

      <div className="space-y-4 mb-8 relative z-10">
         <MiniBar label="Reach" value={inf.reach} themeClasses={theme} />
         <MiniBar label="Engagement" value={inf.engagement} themeClasses={theme} />
         <MiniBar label="Conversion" value={inf.conversion} themeClasses={theme} />
      </div>

      <button 
         onClick={() => window.location.href = `/influencer/${inf.id}`}
         className={`w-full py-4 rounded-xl font-black uppercase tracking-widest text-xs border ${theme.border} ${theme.hoverBg} ${theme.text} transition-all duration-300 group-hover:${theme.glow} relative overflow-hidden z-10 backdrop-blur-sm bg-black/20`}
      >
         View Insights
      </button>

    </motion.div>
  );
};

export default function ResultsPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-x-hidden selection:bg-accent-cyan/30">
      <NetworkBackground />
      <Navbar />
      
      <div className="relative pt-32 pb-20 px-6 md:px-16 lg:px-24 max-w-[1600px] mx-auto min-h-screen flex flex-col">
        
        {/* QUERY SUMMARY BAR */}
        <div className="w-full flex justify-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="glass rounded-full px-5 py-2 md:px-8 md:py-3 flex flex-wrap items-center justify-center gap-3 md:gap-4 glow-cyan border border-accent-cyan/10 shadow-[0_0_40px_rgba(0,245,255,0.1)]"
          >
            <div className="flex items-center gap-2 md:gap-3">
              <span className="text-white font-bold text-xs md:text-sm tracking-widest uppercase">Nike</span>
              <div className="w-1 h-1 rounded-full bg-white/40" />
              <span className="text-white font-bold text-xs md:text-sm tracking-widest uppercase">Protein Powder</span>
              <div className="w-1 h-1 rounded-full bg-white/40" />
              <span className="text-white font-bold text-xs md:text-sm tracking-widest uppercase">Fitness</span>
            </div>
            <div className="hidden md:block w-px h-4 bg-white/20 mx-2" />
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/20">
              <Zap className="w-3 h-3 text-accent-cyan animate-pulse" />
              <span className="text-[9px] md:text-[10px] font-black uppercase text-accent-cyan tracking-widest">AI Matched Cluster</span>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col xl:flex-row gap-12 flex-1">
          {/* LEFT CONTENT */}
          <div className="flex-1 min-w-0">
            {/* SECTION TITLE */}
            <div className="mb-10">
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white drop-shadow-2xl"
              >
                Top Influencers by <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-pink glow-cyan inline-block mt-2">
                  Purchase Impact
                </span>
              </motion.h1>
            </div>

            {/* INFLUENCER CARDS */}
            <div className="relative">
              {/* Fade masks for scroll area */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background to-transparent z-20 pointer-events-none hidden md:block" />
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background to-transparent z-20 pointer-events-none hidden md:block" />
              
              <div className="flex gap-6 overflow-x-auto pb-12 pt-4 snap-x snap-mandatory hide-scrollbar">
                {INFLUENCERS.map((inf, idx) => (
                    <InfluencerCard key={inf.id} inf={inf} idx={idx} />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE PANEL */}
          <div className="w-full xl:w-[380px] shrink-0">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="xl:sticky top-32 glass rounded-[2rem] p-8 border border-white/10"
            >
              <h2 className="text-sm font-black uppercase tracking-[0.2em] text-white/50 mb-8 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-accent-cyan glow-cyan" />
                Quick Insights
              </h2>
              
              <div className="space-y-4">
                {INSIGHTS.map((insight, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + (idx * 0.1) }}
                    className="glass-hover rounded-2xl p-5 border border-white/5 flex gap-4 items-start group"
                  >
                    <div className={`p-3 rounded-xl bg-white/[0.03] border border-white/10 group-hover:${insight.glow} transition-all duration-300`}>
                      {insight.icon}
                    </div>
                    <p className="text-sm text-white/80 font-medium leading-relaxed mt-1">
                      {insight.title}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-[10px] font-bold text-center text-white/30 uppercase tracking-[0.3em]">
                  Real-time network analysis
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
