"use client";

import React, { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { AuthModal } from "../components/AuthModal";
import { AnalyzerCard } from "../components/AnalyzerCard";
import { RecentAnalyses } from "../components/RecentAnalyses";
import { NetworkBackground } from "../components/NetworkBackground";
import { ProcessingOverlay } from "../components/ProcessingOverlay";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function AnalysePage() {
  const router = useRouter();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [isProcessing, setIsProcessing] = useState(false);

  const openAuth = (mode: "login" | "signup" = "login") => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const handleStartAnalysis = (data: { brand: string; product: string; category: string; description: string }) => {
    sessionStorage.setItem("selectedBrand", data.brand || "Nike");
    sessionStorage.setItem("selectedProduct", data.product || "Protein Powder");
    sessionStorage.setItem("selectedCategory", data.category || "Fitness");
    sessionStorage.setItem("selectedDescription", data.description || "");

    setIsProcessing(true);
    // Simulate processing time
    setTimeout(() => {
      setIsProcessing(false);
      router.push("/results");
    }, 6000); // 6 seconds for animation cycle
  };

  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <NetworkBackground />
      <Navbar onOpenAuth={openAuth} />
      
      <div className="relative pt-32 pb-20 px-6 md:px-16 lg:px-24 flex flex-col items-center">
        {/* Animated Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-white">
            Influencer <span className="text-gradient">Intelligence</span>
          </h1>
          <p className="text-white/50 text-sm md:text-base font-medium tracking-widest uppercase">
            Mission Control for Conversion-Driven Growth
          </p>
        </motion.div>

        {/* Main Content Layout */}
        <div className="w-full flex flex-col lg:flex-row gap-12 items-start justify-center max-w-7xl mx-auto">
          {/* Analyzer Section */}
          <div className="w-full lg:w-3/5">
            <AnalyzerCard onAnalyze={handleStartAnalysis} />
          </div>

          {/* Recent Analyses Section (Desktop) */}
          <div className="hidden lg:block lg:w-2/5 sticky top-32">
             <RecentAnalyses orientation="vertical" />
          </div>
          
          {/* Recent Analyses Section (Mobile/Tablet) */}
          <div className="lg:hidden w-full">
             <RecentAnalyses orientation="horizontal" />
          </div>
        </div>
      </div>

      <Footer />

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        initialMode={authMode} 
      />

      {/* Processing State Overlay */}
      <AnimatePresence>
        {isProcessing && <ProcessingOverlay onClose={() => setIsProcessing(false)} />}
      </AnimatePresence>
    </main>
  );
}
