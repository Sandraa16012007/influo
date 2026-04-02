"use client";

import React from "react";
import { Zap, Share2, Globe, Users, Mail, ExternalLink } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export const Footer = () => {
  return (
    <footer className="relative pt-24 pb-12 overflow-hidden bg-black/40 backdrop-blur-3xl border-t border-white/5">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-accent-cyan to-transparent opacity-30" />
      
      <div className="container mx-auto px-6 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20 text-center md:text-left">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 bg-accent-yellow rounded-xl flex items-center justify-center glow-yellow shadow-[0_0_20px_rgba(0,245,255,0.4)]">
                <Zap className="text-black w-6 h-6" />
              </div>
              <span className="text-3xl font-black">Influo</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              The neural layer of influencer intelligence. Mapping the future of conversion-driven partnerships.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <motion.a 
                whileHover={{ scale: 1.2, rotate: 10, backgroundColor: "rgba(0,245,255,0.1)" }}
                href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transition-all text-white/50 hover:text-accent-cyan"
              >
                <Globe className="w-4 h-4" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.2, rotate: -10, backgroundColor: "rgba(168,85,247,0.1)" }}
                href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transition-all text-white/50 hover:text-accent-purple"
              >
                <Users className="w-4 h-4" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.2, rotate: 10, backgroundColor: "rgba(255,45,149,0.1)" }}
                href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transition-all text-white/50 hover:text-accent-pink"
              >
                <Share2 className="w-4 h-4" />
              </motion.a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-accent-cyan mb-8">Platform</h4>
            <ul className="space-y-4 text-sm font-bold text-white/40 uppercase tracking-widest">
              {["Features", "Integrations", "API Docs", "Enterprise"].map((link) => (
                <motion.li key={link} whileHover={{ x: 5, color: "#fff" }}>
                  <Link href="#" className="transition-colors">{link}</Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-accent-purple mb-8">Company</h4>
            <ul className="space-y-4 text-sm font-bold text-white/40 uppercase tracking-widest">
              {["About Us", "Careers", "Press Kit", "Contact"].map((link) => (
                <motion.li key={link} whileHover={{ x: 5, color: "#fff" }}>
                  <Link href="#" className="transition-colors">{link}</Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-accent-pink mb-8">Stay Updated</h4>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Neural email..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-accent-pink outline-none transition-all pr-12 text-sm"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 group-hover:text-accent-pink transition-colors">
                <Mail className="w-5 h-5" />
              </button>
            </div>
            <p className="text-[10px] uppercase font-black tracking-widest text-white/20">
              Join 1,200+ brands optimizing influence.
            </p>
          </div>
        </div>

        {/* Legal & Bottom */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:row items-center justify-between gap-8 opacity-40 text-[10px] font-black tracking-[0.2em] uppercase">
          <div className="flex flex-wrap justify-center gap-10">
            <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
            <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
            <span className="cursor-pointer hover:text-white transition-colors">Cookie Policy</span>
          </div>
          <div className="flex items-center gap-2">
            <span>&copy; 2024 Influo Intelligence. Built with Graph-ML</span>
            <div className="w-1 h-1 bg-white/20 rounded-full" />
            <span className="text-accent-cyan">London // Global</span>
          </div>
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent-purple/5 blur-[100px] -z-10 rounded-full" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent-cyan/5 blur-[100px] -z-10 rounded-full" />
    </footer>
  );
};
