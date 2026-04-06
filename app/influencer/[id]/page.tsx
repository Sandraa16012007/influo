"use client";

import React, { useEffect, useState, useRef } from "react";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { NetworkBackground } from "../../components/NetworkBackground";
import { InfluenceGraph } from "../../components/InfluenceGraph";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Target, 
  TrendingUp, 
  Zap,
  ArrowRightLeft,
  ArrowUpRight,
  Loader2
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

// Utility functions mirroring ResultsPage calculations
function formatFollowers(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toString();
}

const clamp = (val: number) => Math.round(Math.max(0, Math.min(100, val)));

function calculateScore({ followers, engagementRate, reachRate, conversionRate }: { followers: number, engagementRate: number, reachRate: number, conversionRate: number }) {
  const normalizeFollowers = (f: number) => Math.min((f / 1000000) * 100, 100);
  const score = Math.round(
    (0.25 * normalizeFollowers(followers)) +
    (0.30 * engagementRate) +
    (0.25 * reachRate) +
    (0.20 * conversionRate)
  );
  return clamp(score);
}

// Simulated Fallback Data
const DEFAULT_CREATOR = {
  name: "Alex Fitness",
  url: "https://instagram.com",
  avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
  niche: "Fitness & Wellness",
  followersText: "1.2M",
  score: 65,
  description: "This creator drives conversions because their audience overlaps with high-intent fitness buyers who frequently purchase similar products.",
  tags: ["Fitness", "Supplements", "Muscle Gain", "High Intent"],
  rawValues: {
    avgEngagement: "3.5%",
    conversionRate: "55%"
  },
  breakdown: [
    { label: "Purchase Influence", value: 55, weight: "40%", color: "bg-accent-cyan", text: "text-accent-cyan", glow: "glow-cyan" },
    { label: "Engagement Quality", value: 35, weight: "30%", color: "bg-accent-purple", text: "text-accent-purple", glow: "glow-purple" },
    { label: "Audience Match", value: 70, weight: "30%", color: "bg-accent-pink", text: "text-accent-pink", glow: "glow-pink" },
  ],
  audienceSegments: [
    { label: "Male Audience", value: 70, color: "bg-accent-cyan" },
    { label: "Female Audience", value: 30, color: "bg-accent-purple" },
    { label: "Gen Z & Millennials", value: 75, color: "bg-accent-pink" },
  ]
};

const INSIGHTS = [
  {
    title: "High purchase intent cluster detected",
    subtitle: "Matching audience probability is highly correlated with conversions.",
    icon: <Target className="w-5 h-5 text-accent-cyan" />,
    glow: "glow-cyan"
  },
  {
    title: "Micro-influencers show higher conversion efficiency",
    subtitle: "Outperforms standard niche benchmark by ~2x.",
    icon: <Zap className="w-5 h-5 text-accent-yellow" />,
    glow: "glow-yellow"
  }
];

export default function InfluencerDashboard() {
  const [mounted, setMounted] = useState(false);
  const [creator, setCreator] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const hasFetched = useRef(false);
  const params = useParams();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || hasFetched.current) return;
    hasFetched.current = true;

    async function loadData() {
      try {
        setLoading(true);
        const storedBrand = typeof window !== 'undefined' ? sessionStorage.getItem("selectedBrand") || "Nike" : "Nike";
        const res = await fetch(`/api/influencers?brand=${encodeURIComponent(storedBrand)}`);
        
        if (!res.ok) throw new Error("API FAILED");
        const data = await res.json();
        
        let apiInfluencers: any[] = [];
        if (!data.error && data.results && data.results.length > 0) {
           const topCreatorsArr = data.results[0].TopCreators || [];
           apiInfluencers = topCreatorsArr.map((item: any, i: number) => {
              const attrs = item.attributes || {};
              const followers = attrs.followers || 1;
              const id = 100 + i;

              // Base metrics
              let engagementRate = (attrs.er || attrs["@engagement"] || 0) * 10;
              if (attrs.likes !== undefined) {
                const rawEngagement = attrs.likes + (attrs.comments || 0) + (attrs.shares || 0);
                engagementRate = ((rawEngagement / followers) * 100) * 10;
              }
              const finalEr = clamp(engagementRate);

              let reachRate = attrs["@audienceMatch"] || 50;
              if (attrs.reach) reachRate = (attrs.reach / followers) * 100;
              const finalRr = clamp(reachRate);

              let conversionRate = attrs["@purchase"] ? attrs["@purchase"] * 100 : 30;
              const conversions = attrs.conversions || attrs.clicks;
              if (conversions && attrs.reach) conversionRate = (conversions / attrs.reach) * 100;
              const finalCr = clamp(conversionRate);

              const score = calculateScore({
                followers,
                engagementRate: finalEr,
                reachRate: finalRr,
                conversionRate: finalCr
              });

              // Breakdowns specific to this page
              const tagsArray = attrs.tag ? attrs.tag.split(',').map((t: string) => t.trim()) : ["Creator", "Influencer"];
              const pic = attrs.pic && typeof attrs.pic === 'string' && attrs.pic.startsWith('http') 
                ? attrs.pic 
                : `https://i.pravatar.cc/150?u=${encodeURIComponent(attrs.name || id)}`;

              // Audience Segments
              const maleAudience = attrs.m || 50;
              const femaleAudience = attrs.f || (100 - maleAudience);
              const totalAge = (attrs.a1 || 40) + (attrs.a2 || 35);
              const youngSegment = clamp(((attrs.a1 || 40) + (attrs.a2 || 35)) / Math.max(totalAge, 1) * 100) || 75;

              return {
                id,
                name: attrs.name || "Unknown",
                avatar: pic,
                niche: attrs.niche || "Creator",
                followersText: formatFollowers(followers),
                score: score,
                tags: tagsArray,
                description: attrs.bio || "An active creator consistently driving interaction and conversions among their highly engaged audience base.",
                url: "https://instagram.com",
                rawValues: {
                  avgEngagement: `${finalEr}%`,
                  conversionRate: `${finalCr}%`
                },
                breakdown: [
                  { label: "Purchase Influence", value: finalCr, weight: "40%", color: "bg-accent-cyan", text: "text-accent-cyan", glow: "glow-cyan" },
                  { label: "Engagement Quality", value: finalEr, weight: "30%", color: "bg-accent-purple", text: "text-accent-purple", glow: "glow-purple" },
                  { label: "Audience Match", value: finalRr, weight: "30%", color: "bg-accent-pink", text: "text-accent-pink", glow: "glow-pink" },
                ],
                audienceSegments: [
                  { label: "Male Audience", value: maleAudience, color: "bg-accent-cyan" },
                  { label: "Female Audience", value: femaleAudience, color: "bg-accent-purple" },
                  { label: "Gen Z & Millennials", value: youngSegment, color: "bg-accent-pink" },
                ]
              };
           });
        }
        
        // Find matching API influencer or default fallback
        const targetId = Number(params?.id);
        const match = apiInfluencers.find(inf => inf.id === targetId);
        
        if (match) {
          setCreator(match);
        } else {
          // If viewing a hardcoded fallback 1-5, just show DEFAULT
          setCreator(DEFAULT_CREATOR);
        }
      } catch (err) {
        console.error("Failed to load backend influencer details:", err);
        setCreator(DEFAULT_CREATOR);
      } finally {
        setLoading(false);
      }
    }
    
    loadData();
  }, [mounted, params]);

  if (!mounted || loading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-accent-cyan animate-spin" />
      </main>
    );
  }

  const activeCreator = creator || DEFAULT_CREATOR;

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
                  <img src={activeCreator.avatar} alt={activeCreator.name} className="w-24 h-24 rounded-full object-cover border-4 border-background relative z-10" />
                </div>
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
                      {activeCreator.name}
                    </h1>
                    <Link href={activeCreator.url} target="_blank" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/50 hover:text-white group/link relative z-20 tooltip-trigger">
                       <ArrowUpRight className="w-5 h-5 group-hover/link:animate-pulse" />
                    </Link>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 text-[10px] font-black uppercase tracking-widest text-accent-cyan glow-cyan">
                      {activeCreator.niche}
                    </span>
                    <span className="text-xs font-bold text-white/50 uppercase tracking-widest">
                      {activeCreator.followersText} Followers
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end relative z-10 text-right">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-1">Influence Score</p>
                <div className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-white/40 drop-shadow-[0_0_20px_rgba(255,255,255,0.4)] animate-pulse-slow">
                  {activeCreator.score}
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
              {activeCreator.tags.map((tag: string, i: number) => (
                <span key={i} className="px-4 py-1.5 rounded-lg bg-white/[0.2] border border-white/5 text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white transition-colors cursor-default">
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* SECTION 3: "WHY THIS INFLUENCER?" */}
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
                    "{activeCreator.description}"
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
                {activeCreator.breakdown.map((item: any, i: number) => (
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
                   <p className="text-[9px] uppercase font-bold tracking-widest text-white/30 mt-2">Clusters based on age & gender</p>
                </div>

                <div className="space-y-4 relative group">
                  {/* Segmented Bar Visual */}
                  <div className="h-4 w-full rounded-md overflow-hidden flex shadow-[0_0_20px_rgba(255,255,255,0.05)] cursor-crosshair">
                     {activeCreator.audienceSegments.map((seg: any, i: number) => (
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
                    {activeCreator.audienceSegments.map((seg: any, i: number) => (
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
                      <p className="text-xl font-black text-accent-cyan">{activeCreator.rawValues.avgEngagement}</p>
                   </div>
                   <div className="text-center p-4 rounded-xl bg-white/[0.01] border border-white/5">
                      <p className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold mb-1">Conversion %</p>
                      <p className="text-xl font-black text-accent-purple">{activeCreator.rawValues.conversionRate}</p>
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
