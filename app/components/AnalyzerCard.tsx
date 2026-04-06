"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Tag, Package, Building2, ChevronDown, Check } from "lucide-react";

const categories = [
  "Fitness & Wellness",
  "Skincare & Beauty",
  "Fashion & Apparel",
  "Food & Nutrition",
  "Technology & Gadgets",
  "Finance & Investing",
  "Travel & Hospitality",
  "Gaming & Esports",
  "Education & Learning",
  "Health & Medical",
  "Parenting & Kids",
  "Home & Lifestyle",
  "Luxury & Premium",
  "Automotive",
  "Entertainment & Media"
];

export default function CategoryDropdown({ category , setCategory }: { category: string, setCategory: (category: string) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-2 relative">
      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-1">
        Category
      </label>

      {/* Trigger */}
      <div
        onClick={() => setOpen(!open)}
        className="w-full cursor-pointer bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-10 text-white flex items-center justify-between hover:bg-white/[0.05] transition-all"
      >
        <Tag className="absolute left-4 w-4 h-4 text-white/20" />

        <span className={`${!category ? "text-white/30" : ""}`}>
          {category || "Select Category"}
        </span>

        <ChevronDown
          className={`w-4 h-4 text-white/40 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute z-50 mt-2 w-full max-h-60 overflow-y-auto rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl shadow-2xl animate-in fade-in slide-in-from-top-2">
          {categories.map((item, i) => (
            <div
              key={i}
              onClick={() => {
                setCategory(item);
                setOpen(false);
              }}
              className={`px-4 py-3 cursor-pointer text-sm transition-all hover:bg-white/10 ${
                category === item ? "bg-white/10 text-accent-pink" : "text-white/80"
              }`}
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface AnalyzerCardProps {
  onAnalyze: (data: { brand: string; product: string; category: string; description: string }) => void;
}

export const AnalyzerCard = ({ onAnalyze }: AnalyzerCardProps) => {
  const [brand, setBrand] = useState("");
  const [product, setProduct] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Mock tag detection logic
  useEffect(() => {
    const detectTags = () => {
      const input = (brand + " " + product + " " + category + " " + description).toLowerCase();
      const detected: string[] = [];

      if (input.includes("fit") || input.includes("gym") || input.includes("protein")) detected.push("fitness", "supplements");
      if (input.includes("skin") || input.includes("cream") || input.includes("face")) detected.push("skincare", "beauty");
      if (input.includes("tech") || input.includes("phone") || input.includes("gadget")) detected.push("technology", "consumer-electronics");
      if (input.includes("money") || input.includes("bank") || input.includes("invest")) detected.push("finance", "high-intent");
      if (input.includes("shoe") || input.includes("nike") || input.includes("clothes")) detected.push("fashion", "lifestyle");

      setTags([...new Set(detected)]);
    };

    const timer = setTimeout(detectTags, 500);
    return () => clearTimeout(timer);
  }, [brand, product, category, description]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden group"
    >
      {/* Decorative background glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent-cyan/10 blur-[100px] pointer-events-none group-hover:bg-accent-cyan/20 transition-all duration-700" />
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent-purple/10 blur-[100px] pointer-events-none group-hover:bg-accent-purple/20 transition-all duration-700" />

      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-accent-cyan/20 flex items-center justify-center border border-accent-cyan/30">
          <Sparkles className="w-5 h-5 text-accent-cyan glow-cyan" />
        </div>
        <h2 className="text-xl font-black uppercase tracking-widest text-white">
          Campaign Context
        </h2>
      </div>

      <div className="space-y-6">
        {/* Brand Input */}
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-1">Brand Name</label>
          <div className="relative group/input">
            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within/input:text-accent-cyan transition-colors" />
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="e.g., Nike"
              className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-accent-cyan/50 focus:bg-white/[0.05] transition-all"
            />
          </div>
        </div>

        {/* Product Input */}
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-1">Product</label>
          <div className="relative group/input">
            <Package className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within/input:text-accent-purple transition-colors" />
            <input
              type="text"
              value={product}
              onChange={(e) => {
                setProduct(e.target.value);
                setShowSuggestions(e.target.value.length > 2);
              }}
              placeholder="e.g., Protein Powder"
              className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-accent-purple/50 focus:bg-white/[0.05] transition-all"
            />
          </div>
        </div>

        <CategoryDropdown category={category} setCategory={setCategory} />

        {/* Description Textarea */}
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-1">Campaign Goal / Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Describe your goals (e.g., Target Gen Z fitness enthusiasts in New York...)"
            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-white placeholder:text-white/30 focus:outline-none focus:border-accent-yellow/50 focus:bg-white/[0.05] transition-all resize-none"
          />
        </div>

        {/* Tag Detection Section */}
        <div className="min-h-[60px]">
          <AnimatePresence>
            {tags.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-3"
              >
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-cyan">Detected signals:</p>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <motion.span
                      key={tag}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-[9px] font-black uppercase tracking-widest text-accent-cyan glow-cyan"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(0, 245, 255, 0.4)" }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onAnalyze({ brand, product, category, description })}
          className="w-full py-5 bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-pink rounded-2xl text-black font-black uppercase tracking-[0.2em] text-sm overflow-hidden relative group/btn"
        >
          <span className="relative z-10">Analyze Influence</span>
          <motion.div
            className="absolute inset-0 bg-white/20"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.5 }}
          />
          <div className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity bg-[radial-gradient(circle_at_center,_var(--accent-cyan)_0%,_transparent_70%)] animate-pulse-slow pointer-events-none" />
        </motion.button>

        <p className="text-[9px] font-bold text-center text-white/30 uppercase tracking-[0.3em] mt-4">
          Powered by AI + Graph Intelligence
        </p>
      </div>
    </motion.div>
  );
};
