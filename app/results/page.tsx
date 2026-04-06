"use client";

import React, { useEffect, useState, useRef } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { NetworkBackground } from "../components/NetworkBackground";
import { motion } from "framer-motion";
import { ArrowUpRight, Zap, Target as TargetIcon, TrendingUp, Lightbulb, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Base types
type ThemeVariant = "cyan" | "purple" | "pink";

interface InfluencerType {
  id: number;
  name: string;
  avatar: string;
  followers: string;
  niche: string;
  score: number;
  reach: number;
  engagement: number;
  conversion: number;
  url: string;
  theme: ThemeVariant;
}

const INFLUENCERS: InfluencerType[] = [
  {
    id: 1,
    name: "Alex Fitness",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    followers: "1.2M",
    niche: "Fitness",
    score: 65,
    reach: 70,
    engagement: 35,
    conversion: 55,
    url: "https://instagram.com",
    theme: "cyan"
  },
  {
    id: 2,
    name: "Sarah Sweats",
    avatar: "https://i.pravatar.cc/150?u=a04258a2462d826712d",
    followers: "850K",
    niche: "Workout",
    score: 60,
    reach: 65,
    engagement: 30,
    conversion: 50,
    url: "https://youtube.com",
    theme: "purple"
  },
  {
    id: 3,
    name: "Iron Mike",
    avatar: "https://i.pravatar.cc/150?u=a048581f4e29026701d",
    followers: "2.1M",
    niche: "Bodybuilding",
    score: 55,
    reach: 75,
    engagement: 25,
    conversion: 40,
    url: "https://instagram.com",
    theme: "pink"
  },
  {
    id: 4,
    name: "Yoga Jane",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704f",
    followers: "500K",
    niche: "Flexibility",
    score: 58,
    reach: 60,
    engagement: 40,
    conversion: 45,
    url: "https://youtube.com",
    theme: "cyan"
  },
  {
    id: 5,
    name: "Fit Boy",
    avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d",
    followers: "300K",
    niche: "Calisthenics",
    score: 52,
    reach: 55,
    engagement: 28,
    conversion: 48,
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

const InfluencerCard = ({ inf, idx }: { inf: InfluencerType, idx: number }) => {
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
           <div className="flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-black text-white leading-tight break-words line-clamp-2">{inf.name}</h3>
              <p className="text-[10px] text-white/60 font-bold mt-1">{inf.followers} Followers</p>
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

// --- DATA CALCULATION UTILITIES ---

function formatFollowers(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toString();
}

function calculateScore({ followers, engagementRate, reachRate, conversionRate }: { followers: number, engagementRate: number, reachRate: number, conversionRate: number }) {
  const normalizeFollowers = (f: number) => Math.min((f / 1000000) * 100, 100);
  const score = Math.round(
    (0.25 * normalizeFollowers(followers)) +
    (0.30 * engagementRate) +
    (0.25 * reachRate) +
    (0.20 * conversionRate)
  );
  return Math.max(0, Math.min(100, score)); // Clamp final score 0-100
}

function processApiInfluencer(attrs: any, id: number): InfluencerType {
  const followers = attrs.followers || 1;
  
  // 1. Engagement Rate calculation (Scaled 10x for UI impact)
  let engagementRate = (attrs.er || attrs["@engagement"] || 0) * 10;
  if (attrs.likes !== undefined) {
    const rawEngagement = attrs.likes + (attrs.comments || 0) + (attrs.shares || 0);
    engagementRate = ((rawEngagement / followers) * 100) * 10;
  }
  
  // 2. Reach Rate calculation
  let reachRate = attrs["@audienceMatch"] || 50; // fallback
  if (attrs.reach) {
    reachRate = (attrs.reach / followers) * 100;
  }
  
  // 3. Conversion Rate calculation
  let conversionRate = attrs["@purchase"] ? attrs["@purchase"] * 100 : 30; // fallback
  const conversions = attrs.conversions || attrs.clicks;
  if (conversions && attrs.reach) {
    conversionRate = (conversions / attrs.reach) * 100;
  }

  // Use clamping logic to 0-100 scale for UI bars
  const clamp = (val: number) => Math.round(Math.max(0, Math.min(100, val)));
  
  const finalEr = clamp(engagementRate);
  const finalRr = clamp(reachRate);
  const finalCr = clamp(conversionRate);
  
  const score = calculateScore({
    followers,
    engagementRate: finalEr,
    reachRate: finalRr,
    conversionRate: finalCr
  });

  // Randomize theme
  const themes: ThemeVariant[] = ["cyan", "purple", "pink"];
  const randomTheme = themes[Math.floor(Math.random() * themes.length)];

  // Default avatar if no 'http' pic exists
  const isHttpPic = attrs.pic && typeof attrs.pic === 'string' && attrs.pic.startsWith('http');

  return {
    id,
    name: attrs.name || "Unknown Creator",
    avatar: isHttpPic ? attrs.pic : `https://i.pravatar.cc/150?u=${encodeURIComponent(attrs.name || id)}`,
    followers: formatFollowers(followers),
    niche: attrs.niche || "Creator",
    score: score,
    reach: finalRr,
    engagement: finalEr,
    conversion: finalCr,
    url: "https://instagram.com",
    theme: randomTheme
  };
}

export default function ResultsPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [influencers, setInfluencers] = useState<InfluencerType[]>([]);
  const [loading, setLoading] = useState(true);
  const hasFetched = useRef(false);

  const [queryDetails, setQueryDetails] = useState({ brand: "Nike", product: "Protein Powder", category: "Fitness" });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || hasFetched.current) return;
    hasFetched.current = true;

    async function loadData() {
      try {
        setLoading(true);
        // We get brand from localStorage/sessionStorage assuming Analyse Page saved it
        // Or if it's missing, default to "Nike"
        const storedBrand = typeof window !== 'undefined' ? sessionStorage.getItem("selectedBrand") || "Nike" : "Nike";
        const storedProduct = typeof window !== 'undefined' ? sessionStorage.getItem("selectedProduct") || "Protein Powder" : "Protein Powder";
        const storedCategory = typeof window !== 'undefined' ? sessionStorage.getItem("selectedCategory") || "Fitness" : "Fitness";
        
        setQueryDetails({ brand: storedBrand, product: storedProduct, category: storedCategory });
        
        // Match the API exactly. The user API is a GET endpoint taking brand in search params: /api/influencers?brand=...
        const res = await fetch(`/api/influencers?brand=${encodeURIComponent(storedBrand)}`);
        
        if (!res.ok) throw new Error("API FAILED");
        
        const data = await res.json();
        
        let apiInfluencers: InfluencerType[] = [];
        
        // Traverse tigergraph response structure
        if (!data.error && data.results && data.results.length > 0) {
           const topCreatorsArr = data.results[0].TopCreators || [];
           apiInfluencers = topCreatorsArr.map((item: any, i: number) => {
              // Extract attributes
              const attrs = item.attributes || {};
              // Ensure uniqueness from fallbacks by starting ids at 100+
              return processApiInfluencer(attrs, 100 + i);
           });
        }
        
        // Take up to 5 influencers from API.
        const finalizedList: InfluencerType[] = apiInfluencers.slice(0, 5);
        
        // If API returns LESS than 5, fill remaining slots using existing hardcoded
        if (finalizedList.length < 5) {
           const needed = 5 - finalizedList.length;
           const usedIds = new Set(finalizedList.map(inf => inf.id));
           for (const fallback of INFLUENCERS) {
              if (finalizedList.length >= 5) break;
              if (!usedIds.has(fallback.id)) {
                 finalizedList.push(fallback);
                 usedIds.add(fallback.id);
              }
           }
        }
        
        setInfluencers(finalizedList);
      } catch (err) {
        console.error("Failed to load backend influencers:", err);
        // Fallback to all hardcoded influencers if API fails as per instructions
        setInfluencers(INFLUENCERS);
      } finally {
        setLoading(false);
      }
    }
    
    loadData();
  }, [mounted]);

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
              <span className="text-white font-bold text-xs md:text-sm tracking-widest uppercase">{queryDetails.brand}</span>
              <div className="w-1 h-1 rounded-full bg-white/40" />
              <span className="text-white font-bold text-xs md:text-sm tracking-widest uppercase">{queryDetails.product}</span>
              <div className="w-1 h-1 rounded-full bg-white/40" />
              <span className="text-white font-bold text-xs md:text-sm tracking-widest uppercase">{queryDetails.category}</span>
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
              
              <div className="flex gap-6 overflow-x-auto pb-12 pt-4 snap-x snap-mandatory hide-scrollbar min-h-[400px]">
                {loading ? (
                    <div className="w-full h-full flex items-center justify-center min-h-[300px]">
                        <Loader2 className="w-8 h-8 text-accent-cyan animate-spin" />
                    </div>
                ) : influencers.length === 0 ? (
                    <div className="w-full text-center text-white/50 py-20 font-medium">No influencers found.</div>
                ) : (
                    influencers.map((inf, idx) => (
                        <InfluencerCard key={inf.id} inf={inf} idx={idx} />
                    ))
                )}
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

