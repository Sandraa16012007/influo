"use client";

import React from "react";
import { motion } from "framer-motion";
import { History, ArrowUpRight, Star } from "lucide-react";

interface AnalysisItem {
  id: string;
  brand: string;
  product: string;
  category: string;
  influencer: string;
  score: number;
  date: string;
  color: string;
}

const dummyData: AnalysisItem[] = [
  {
    id: "1",
    brand: "Nike",
    product: "Alphafly 3",
    category: "Running",
    influencer: "Eliud Kip",
    score: 98,
    date: "2 mins ago",
    color: "accent-cyan"
  },
  {
    id: "2",
    brand: "L'Oreal",
    product: "Hyaluronic Acid",
    category: "Skincare",
    influencer: "Sasha Glow",
    score: 84,
    date: "1 hour ago",
    color: "accent-pink"
  },
  {
    id: "3",
    brand: "Optimum",
    product: "Gold Standard Whey",
    category: "Fitness",
    influencer: "Riya Fit",
    score: 91,
    date: "3 hours ago",
    color: "accent-yellow"
  },
  {
    id: "4",
    brand: "Apple",
    product: "Vision Pro",
    category: "Tech",
    influencer: "TechGuru",
    score: 78,
    date: "5 hours ago",
    color: "accent-purple"
  }
];

interface RecentAnalysesProps {
  orientation?: "horizontal" | "vertical";
}

export const RecentAnalyses = ({ orientation = "vertical" }: RecentAnalysesProps) => {
  return (
    <div className={`space-y-6 ${orientation === "horizontal" ? "w-full" : "w-full"}`}>
      <div className="flex items-center gap-3 px-4">
        <History className="w-4 h-4 text-white/40" />
        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white/40">Recent Analyses</h3>
      </div>

      <div className={orientation === "horizontal" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" : "flex flex-col gap-4"}>
        {dummyData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, x: orientation === "vertical" ? -5 : 0 }}
            className="group glass p-5 rounded-3xl border border-white/5 hover:border-white/20 transition-all cursor-pointer relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className={`absolute -right-10 -bottom-10 w-20 h-20 bg-${item.color}/10 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity`} />
            
            <div className="flex items-start justify-between">
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-black text-white group-hover:text-gradient transition-all">
                    {item.brand} <span className="text-white/40">•</span> {item.product}
                  </h4>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1">
                    {item.category}
                  </p>
                </div>

                <div className="flex items-center gap-4 bg-white/[0.03] p-3 rounded-2xl border border-white/5">
                  <div className={`w-8 h-8 rounded-full bg-${item.color}/10 flex items-center justify-center border border-${item.color}/20 text-[10px] font-black text-${item.color}`}>
                    {item.influencer[0]}
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-white/60">Top: {item.influencer}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Star className="w-2.5 h-2.5 text-accent-yellow fill-accent-yellow" />
                      <span className="text-[9px] font-black text-accent-yellow">SCORE: {item.score}</span>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                whileHover={{ rotate: 45 }}
                className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover:bg-accent-cyan group-hover:text-black transition-all"
              >
                <ArrowUpRight className="w-4 h-4" />
              </motion.div>
            </div>
            
            <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em] mt-4">
              {item.date}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ color: "#fff" }}
        className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 hover:text-white transition-colors w-full py-4 glass border border-white/5 rounded-2xl mt-2"
      >
        View Full History
      </motion.button>
    </div>
  );
};
