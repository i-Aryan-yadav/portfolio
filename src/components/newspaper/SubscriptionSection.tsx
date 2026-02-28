"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Mail, ArrowRight, Send } from "lucide-react";
import { InkSplash } from "@/hooks/use-ink-splash";
import { useState, useEffect } from "react";

const TypewriterPlaceholder = () => {
  const [placeholder, setPlaceholder] = useState("");
  const fullText = "Enter Your Email Address...";
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setPlaceholder(prev => prev + fullText[index]);
        setIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setPlaceholder("");
        setIndex(0);
      }, 3000);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  return placeholder;
};

export const SubscriptionSection = () => {
  const { splashes, handleClick } = InkSplash();
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 3000);
  };

    return (
      <footer className="max-w-7xl mx-auto px-6 py-24 md:py-32 border-b-2 border-black bg-black text-[#f4f1ea] relative overflow-hidden flex flex-col items-center justify-center grain-film">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-2xl text-center relative z-10"
        >
          <div className="mb-10 flex justify-center">
             <motion.div
               animate={{ 
                 y: [0, -10, 0],
                 rotate: [0, 5, -5, 0]
               }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             >
               <Mail className="w-16 h-16 md:w-24 md:h-24 opacity-40" />
             </motion.div>
          </div>
          
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter mb-10 leading-[0.85] ink-bleed text-white">
            Subscribe to <br /> <span className="italic font-serif normal-case text-[#f4f1ea]/80">The Daily Post</span>
          </h2>
          
          <p className="text-lg md:text-xl lg:text-2xl font-serif italic mb-12 text-[#f4f1ea]/70 max-w-lg mx-auto leading-relaxed">
            "Join over 5,000 digital artisans and receive the latest insights directly to your telegraph."
          </p>

          <form 
            onSubmit={handleSubmit}
            className="flex flex-col md:flex-row gap-6 items-center justify-center w-full mt-12 group relative"
          >
            <div className="relative w-full md:flex-grow">
              <input 
                type="email" 
                placeholder={TypewriterPlaceholder()} 
                className="w-full bg-transparent border-b-2 border-[#f4f1ea]/30 text-[#f4f1ea] text-lg md:text-xl font-bold uppercase tracking-widest px-4 py-5 focus:outline-none focus:border-[#f4f1ea] transition-all placeholder:text-[#f4f1ea]/20"
                required
              />
              {/* Ink drop effect on focus */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-500 group-focus-within:w-full"></div>
            </div>
            
            <button 
              type="submit" 
              onClick={handleClick}
              className="w-full md:w-max px-12 py-5 bg-[#f4f1ea] text-black text-lg md:text-xl font-black uppercase tracking-widest hover:bg-[#f4f1ea]/90 transition-all flex items-center justify-center gap-2 group-hover:translate-x-1 relative overflow-hidden shadow-[4px_4px_0px_#444] min-w-[200px]"
            >
              {splashes.map(splash => (
                <span key={splash.id} className="ink-splash bg-black" style={{ left: splash.x, top: splash.y, width: '20px', height: '20px' }} />
              ))}
              <AnimatePresence mode="wait">
                {isSent ? (
                  <motion.span 
                    key="sent"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="relative z-10 flex items-center gap-2"
                  >
                    Sent <Send size={24} className="text-green-800" />
                  </motion.span>
                ) : (
                  <motion.span 
                    key="dispatch"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="relative z-10 flex items-center gap-2"
                  >
                    Dispatch <ArrowRight size={24} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </form>

          <div className="mt-24 pt-10 border-t border-[#f4f1ea]/10 flex flex-wrap justify-center gap-8 md:gap-12 text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] opacity-40">
             <span className="hover:opacity-100 transition-opacity cursor-pointer">Terms of Service</span>
             <span className="hover:opacity-100 transition-opacity cursor-pointer">Privacy Policy</span>
             <span className="hover:opacity-100 transition-opacity cursor-pointer">Archive Access</span>
             <span>© 1920-2026 GAZETTE MEDIA</span>
          </div>
        </motion.div>
        
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] select-none flex items-center justify-center">
            <div className="text-[40vw] font-black uppercase tracking-tighter -rotate-12">
               POST
            </div>
        </div>
      </footer>
    );
};
