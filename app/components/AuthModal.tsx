"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, ArrowRight, Zap, Eye, EyeOff, Globe } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "login" | "signup";
}

export const AuthModal = ({ isOpen, onClose, initialMode = "login" }: AuthModalProps) => {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-[440px] glass overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl flex flex-col pt-8 pb-8 px-8 gap-6"
          >
            {/* Background Glows */}
            <div className={`absolute top-0 right-0 w-32 h-32 blur-[80px] -z-10 transition-colors duration-500 ${mode === "login" ? "bg-accent-cyan/20" : "bg-accent-pink/20"}`} />
            <div className={`absolute bottom-0 left-0 w-32 h-32 blur-[80px] -z-10 transition-colors duration-500 ${mode === "signup" ? "bg-accent-purple/20" : "bg-accent-cyan/20"}`} />

            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-white/20 hover:text-white transition-colors p-2"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex flex-col items-center text-center space-y-2">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${mode === "login" ? "bg-accent-cyan glow-cyan" : "bg-accent-pink glow-pink"}`}>
                <Zap className="text-black w-5 h-5 fill-current" />
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tight">
                {mode === "login" ? "Log In" : "Create Account"}
              </h2>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest">
                {mode === "login" ? "Enter your details below" : "Enter your details to join"}
              </p>
            </div>

            {/* Toggle Tabs */}
            <div className="flex p-1 bg-white/5 rounded-xl border border-white/5 self-center w-full max-w-xs scale-90">
              <button 
                onClick={() => setMode("login")}
                className={`flex-1 py-2.5 text-[13px] font-black uppercase tracking-widest rounded-lg transition-all ${mode === "login" ? "bg-white/10 text-white shadow-xl border border-white/5" : "text-white/30 hover:text-white/60"}`}
              >
                Log In
              </button>
              <button 
                onClick={() => setMode("signup")}
                className={`flex-1 py-2.5 text-[13px] font-black uppercase tracking-widest rounded-lg transition-all ${mode === "signup" ? "bg-white/10 text-white shadow-xl border border-white/5" : "text-white/30 hover:text-white/60"}`}
              >
                Sign Up
              </button>
            </div>

            {/* Forms */}
            <div className="space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, x: mode === "login" ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: mode === "login" ? 10 : -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  {mode === "signup" && (
                    <div className="relative group">
                      <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-accent-pink transition-colors" />
                      <input 
                        type="text" 
                        placeholder="Full Name" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 py-3 focus:border-accent-pink outline-none transition-all font-bold text-sm"
                      />
                    </div>
                  )}
                  <div className="relative group">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-accent-cyan transition-colors" />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 py-3 focus:border-accent-cyan outline-none transition-all font-bold text-sm"
                    />
                  </div>
                  <div className="relative group">
                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-accent-cyan transition-colors" />
                    <input 
                      type={showPassword ? "text" : "password"} 
                      placeholder="Password" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-12 py-3 focus:border-accent-cyan outline-none transition-all font-bold text-sm"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="space-y-3">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => router.push("/analyse")}
                  className={`w-full py-3.5 font-black rounded-xl transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-[10px] shadow-xl ${mode === "login" ? "bg-accent-cyan text-black glow-cyan hover:bg-cyan-400" : "bg-accent-pink text-black glow-pink hover:bg-pink-400"}`}
                >
                  {mode === "login" ? "Log In" : "Create Account"} <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>

                <motion.button 
                  whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => router.push("/analyse")}
                  className="w-full py-3.5 glass border border-white/10 rounded-xl transition-all flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest group"
                >
                  <Globe className="w-3.5 h-3.5 text-white/40 group-hover:text-accent-cyan" />
                  Continue as Guest
                </motion.button>
              </div>
            </div>

            {/* Bottom Toggle */}
            <p className="text-center text-[10px] font-black tracking-widest text-white/20 uppercase">
              {mode === "login" ? (
                <>New here? <span onClick={() => setMode("signup")} className="text-accent-pink cursor-pointer hover:underline">Create Account</span></>
              ) : (
                <>Already a member? <span onClick={() => setMode("login")} className="text-accent-cyan cursor-pointer hover:underline">Log In</span></>
              )}
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
