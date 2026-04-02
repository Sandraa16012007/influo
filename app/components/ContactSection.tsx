"use client";

import React from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-12 container mx-auto px-6">
      <div className="glass p-12 rounded-[3.5rem] relative overflow-hidden backdrop-blur-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/10 blur-[100px] -z-10" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-purple/10 blur-[100px] -z-10" />
        
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-5xl font-bold">Start making smarter influencer decisions</h2>
            <p className="text-white/40 leading-relaxed">
              We help you find influencers who actually drive results. No spam, just data.
            </p>
          </div>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest px-2">Name</label>
                <input 
                  type="text" 
                  placeholder="John Matrix" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-accent-cyan outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest px-2">Email</label>
                <input 
                  type="email" 
                  placeholder="john@august.inc" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-accent-cyan outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest px-2">Message</label>
              <textarea 
                rows={4} 
                placeholder="How can we help your brand scale?" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-accent-cyan outline-none transition-all resize-none"
              ></textarea>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(0,245,255,0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-accent-cyan text-black font-bold rounded-2xl hover:bg-cyan-400 transition-all glow-cyan flex items-center justify-center gap-2 group"
            >
              Get in touch <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
};
