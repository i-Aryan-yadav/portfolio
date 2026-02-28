"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { InkSplash } from "@/hooks/use-ink-splash";

const CharacterReveal = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  return (
    <span className="inline-block">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ 
            duration: 0.1, 
            delay: delay + i * 0.03,
            ease: "easeOut"
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
};

export const HeroSection = ({ 
  onReadMore, 
  onArchive 
}: { 
  onReadMore?: () => void; 
  onArchive?: () => void;
}) => {
  const { splashes: splashes1, handleClick: handleClick1 } = InkSplash();
  const { splashes: splashes2, handleClick: handleClick2 } = InkSplash();

  const handleReadMore = (e: React.MouseEvent) => {
    handleClick1(e);
    if (onReadMore) setTimeout(onReadMore, 600);
  };

  const handleArchive = (e: React.MouseEvent) => {
    handleClick2(e);
    if (onArchive) setTimeout(onArchive, 600);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 border-b-2 border-black">
      <div className="lg:col-span-8 flex flex-col space-y-8">
        <div>
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm font-bold uppercase tracking-[0.3em] text-muted-foreground border-b border-black/30 pb-1"
          >
            Special Edition: Front Page News
          </motion.span>
          
            <h2 className="text-5xl md:text-8xl font-black mt-4 leading-[0.9] ink-bleed tracking-tight uppercase">
              <span className="block overflow-hidden">
                <CharacterReveal text="Engineering" delay={0.5} />
              </span>
              <span className="block overflow-hidden">
                <CharacterReveal text="Intelligence" delay={1} />
              </span>
              <span className="block overflow-hidden italic font-serif normal-case lowercase first-letter:uppercase">
                <CharacterReveal text="Building Scalable Systems" delay={1.5} />
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-black uppercase tracking-[0.2em] italic border-b border-black pb-4">
             {['AI Systems', 'Data Engineering', 'Cloud Architecture', 'Machine Learning'].map((domain, i) => (
               <motion.span 
                 key={domain}
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ delay: 2 + i * 0.2 }}
                 className="flex items-center gap-2"
               >
                 {i > 0 && <span className="text-red-900">•</span>} {domain}
               </motion.span>
             ))}
          </div>

          <div className="newspaper-column text-lg md:text-xl leading-relaxed text-justify mt-8">
            <p className="drop-cap">
              Aryan Yadav is a Data Engineer and AI Developer focused on building scalable data pipelines, intelligent ML systems, and cloud-native architectures. Based in Hyderabad, India, he works at the intersection of artificial intelligence, distributed data processing, and real-world problem solving.
            </p>
            <p>
              He specializes in designing end-to-end data workflows — from ingestion and transformation to modeling and analytics — using modern cloud ecosystems and big data frameworks. His work combines system design thinking with practical machine learning implementation.
            </p>
            <p>
              With experience in AI solution prototyping and data engineering architecture, he has built systems that process, analyze, and derive insights from structured and unstructured data. His approach emphasizes scalability, performance optimization, and production readiness.
            </p>
          </div>

        <div className="flex flex-wrap gap-6 pt-8 border-t border-black/10">
          <motion.button 
            whileHover={{ scale: 1.05, rotate: -1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReadMore}
            className="px-8 py-4 bg-black text-[#f4f1ea] text-lg font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-black/90 transition-all relative overflow-hidden shadow-[4px_4px_0px_#dcd7c9,8px_8px_0px_#000]"
          >
            {splashes1.map(splash => (
              <span key={splash.id} className="ink-splash bg-[#f4f1ea]" style={{ left: splash.x, top: splash.y, width: '20px', height: '20px' }} />
            ))}
            <span className="relative z-10 flex items-center gap-2">Read More <ArrowRight size={20} /></span>
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05, rotate: 1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleArchive}
            className="px-8 py-4 border-2 border-black text-black text-lg font-bold uppercase tracking-widest hover:bg-black/5 transition-all relative overflow-hidden shadow-[4px_4px_0px_#dcd7c9]"
          >
            {splashes2.map(splash => (
              <span key={splash.id} className="ink-splash" style={{ left: splash.x, top: splash.y, width: '20px', height: '20px' }} />
            ))}
            <span className="relative z-10">Archive</span>
          </motion.button>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="lg:col-span-4 flex flex-col items-center justify-center relative p-6 border-4 border-double border-black bg-black/5 grain-film"
      >
        <div className="absolute top-4 left-4 text-xs font-black uppercase tracking-widest opacity-30">Archive No. 1926</div>
        <div className="w-full aspect-square bg-[#dcd7c9] border-2 border-black relative overflow-hidden flex items-center justify-center shadow-xl">
            <div className="absolute inset-0 bg-black opacity-10 mix-blend-overlay"></div>
            <img 
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800" 
              alt="Vintage Tech" 
              className="w-full h-full object-cover grayscale sepia brightness-90 contrast-125 transition-transform hover:scale-110 duration-700"
            />
        </div>
        <p className="mt-4 text-center text-sm font-bold italic tracking-wide">
          "The engine of innovation never sleeps, driven by the relentless pursuit of perfection."
        </p>
        <div className="w-full mt-6 pt-4 border-t-2 border-black border-dashed flex justify-between items-center text-xs font-bold uppercase">
          <span>Plate No. 44</span>
          <span>© 1920-2026</span>
        </div>
      </motion.div>
    </section>
  );
};
