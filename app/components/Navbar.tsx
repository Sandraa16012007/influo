"use client";

import React from "react";
import Link from "next/link";
import { Zap } from "lucide-react";
import { motion } from "framer-motion";

export const Navbar = ({ onOpenAuth }: { onOpenAuth: (mode?: "login" | "signup") => void }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-16 lg:px-24 py-6 glass border-b border-white/5">
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="flex items-center gap-2 cursor-pointer group"
      >
        <div className="w-8 h-8 bg-accent-yellow rounded-lg flex items-center justify-center glow-yellow group-hover:shadow-[0_0_20px_rgba(239,255,0,0.6)] transition-all">
          <Zap className="text-black w-5 h-5 fill-accent-yellow" />
        </div>
        <span className="text-2xl font-black tracking-tight">Influo</span>
      </motion.div>
      
      <div className="hidden md:flex items-center gap-12 text-sm font-black uppercase tracking-widest text-white/50">
        {["Home", "Features", "Contact"].map((item) => (
          <Link key={item} href={item === "Home" ? "#" : `#${item.toLowerCase()}`} className="relative group">
            <motion.span 
              whileHover={{ color: "#fff", scale: 1.1 }}
              className="transition-colors"
            >
              {item}
            </motion.span>
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent-cyan group-hover:w-full transition-all duration-300" />
          </Link>
        ))}
      </div>
      
      <div className="flex items-center gap-6">
        <motion.button 
          whileHover={{ color: "#fff", scale: 1.05 }}
          onClick={() => onOpenAuth("login")}
          className="text-xs font-black uppercase tracking-widest text-white/50 transition-colors"
        >
          Login
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(0,245,255,0.4)" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onOpenAuth("signup")}
          className="px-6 py-3 bg-accent-cyan text-black text-xs font-black rounded-xl hover:bg-cyan-400 transition-all glow-cyan uppercase tracking-widest"
        >
          Get Started
        </motion.button>
      </div>
    </nav>
  );
};
