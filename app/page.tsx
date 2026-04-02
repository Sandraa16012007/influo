"use client";

import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { NeuralPipeline } from "./components/NeuralPipeline";
import { IntelligenceSuite } from "./components/IntelligenceSuite";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { AuthModal } from "./components/AuthModal";

export default function Home() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");

  const openAuth = (mode: "login" | "signup" = "login") => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar onOpenAuth={openAuth} />
      <div className="px-2 pt-15 md:px-6 lg:px-12 space-y-12">
        <HeroSection onOpenAuth={openAuth} />
        <NeuralPipeline />
        <IntelligenceSuite />
        <ContactSection />
        <Footer />
      </div>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        initialMode={authMode} 
      />
    </main>
  );
}
