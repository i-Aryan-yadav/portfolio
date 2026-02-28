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
              <CharacterReveal text="A NEW STANDARD" delay={0.5} />
            </span>
            <span className="block overflow-hidden">
              <CharacterReveal text="FOR MODERN" delay={1} />
            </span>
            <span className="block overflow-hidden italic font-serif normal-case lowercase first-letter:uppercase">
              <CharacterReveal text="digital design" delay={1.5} />
            </span>
          </h2>
        </div>

        <div className="newspaper-column text-lg md:text-xl leading-relaxed text-justify mt-8">
          <p className="drop-cap">
            In the ever-evolving landscape of software engineering and digital craftsmanship, a singular focus on quality and elegance has emerged. 
            This portfolio chronicles the achievements of a dedicated creator, blending 1920s vintage aesthetics with 2020s technological prowess.
            Each project documented within these columns represents a milestone in technical mastery and visual refinement.
          </p>
          <p>
            The transition from legacy systems to modern, high-performance web applications requires more than just code; it requires a vision that spans decades of design history.
            By revisiting the golden age of print, we find inspiration for the next generation of user interfaces.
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
