"use client";

import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { InkSplash } from "@/hooks/use-ink-splash";

export const SubscriptionSection = () => {
  const { splashes, handleClick } = InkSplash();

  return (
    <footer className="max-w-7xl mx-auto px-4 py-24 border-b-2 border-black bg-black text-[#f4f1ea] relative overflow-hidden flex flex-col items-center justify-center grain-film">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-2xl text-center relative z-10"
      >
        <div className="mb-8 flex justify-center">
           <Mail className="w-16 h-16 opacity-30 animate-pulse" />
        </div>
        
        <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-[0.8]">
          Subscribe to <br /> <span className="italic font-serif normal-case text-[#f4f1ea]/80">The Daily Post</span>
        </h2>
        
        <p className="text-xl md:text-2xl font-serif italic mb-12 text-[#f4f1ea]/70">
          "Join over 5,000 digital artisans and receive the latest insights directly to your telegraph."
        </p>

        <form 
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col md:flex-row gap-4 items-center justify-center w-full mt-12 group"
        >
          <input 
            type="email" 
            placeholder="Enter Your Email Address" 
            className="w-full md:flex-grow bg-transparent border-b-2 border-[#f4f1ea]/30 text-[#f4f1ea] text-xl font-bold uppercase tracking-widest px-4 py-4 focus:outline-none focus:border-[#f4f1ea] transition-colors placeholder:text-[#f4f1ea]/20"
          />
          <button 
            type="submit" 
            onClick={handleClick}
            className="w-full md:w-max px-12 py-4 bg-[#f4f1ea] text-black text-xl font-black uppercase tracking-widest hover:bg-[#f4f1ea]/90 transition-all flex items-center justify-center gap-2 group-hover:translate-x-1 relative overflow-hidden"
          >
            {splashes.map(splash => (
              <span key={splash.id} className="ink-splash bg-black" style={{ left: splash.x, top: splash.y, width: '20px', height: '20px' }} />
            ))}
            <span className="relative z-10 flex items-center gap-2">Dispatch <ArrowRight className="w-6 h-6" /></span>
          </button>
        </form>

        <div className="mt-16 pt-8 border-t border-[#f4f1ea]/20 flex flex-wrap justify-center gap-12 text-xs font-black uppercase tracking-[0.2em] opacity-50">
           <span>Terms of Service</span>
           <span>Privacy Policy</span>
           <span>Archive Access</span>
           <span>© 1920-2026 GAZETTE MEDIA</span>
        </div>
      </motion.div>
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-black uppercase tracking-tighter select-none">
             NEWS
          </div>
      </div>
    </footer>
  );
};
