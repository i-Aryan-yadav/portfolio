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

    const archives = [
      {
        id: "2026-XJ",
        title: "Archive No. 2026-XJ",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
        quote: "The engine of innovation never sleeps, driven by the relentless pursuit of perfection in every byte of data.",
        plate: "Plate No. 44-B"
      },
      {
        id: "2026-YK",
        title: "Archive No. 2026-YK",
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800",
        quote: "Intelligence is not the ability to store information, but to find it when needed, and to process it with purpose.",
        plate: "Plate No. 45-C"
      },
      {
        id: "2026-ZL",
        title: "Archive No. 2026-ZL",
        image: "https://images.unsplash.com/photo-1535451801241-b5395e1d4a1b?auto=format&fit=crop&q=80&w=800",
        quote: "Data is the new oil, but only when refined through the lens of intelligence does it truly power the machines of progress.",
        plate: "Plate No. 46-D"
      }
    ];

      return (
        <section className="max-w-7xl mx-auto px-4 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 border-b-2 border-black relative">
          <div className="lg:col-span-8 flex flex-col space-y-10 md:space-y-14">
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xs md:text-sm font-black uppercase tracking-[0.3em] md:tracking-[0.5em] text-muted-foreground border-b-2 border-black/10 pb-2 inline-block"
              >
                Special Edition: Front Page News
              </motion.span>
              
                <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black mt-6 leading-[0.85] ink-bleed tracking-tighter uppercase">
                  <span className="block overflow-hidden pb-1">
                    <CharacterReveal text="Engineering" delay={0.5} />
                  </span>
                  <span className="block overflow-hidden pb-1">
                    <CharacterReveal text="Intelligence" delay={1} />
                  </span>
                  <span className="block overflow-hidden italic font-serif normal-case lowercase first-letter:uppercase">
                    <CharacterReveal text="Building Scalable Systems" delay={1.5} />
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-3 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] italic border-b-2 border-black/10 pb-6">
                 {['AI Systems', 'Data Engineering', 'Cloud Architecture', 'Machine Learning'].map((domain, i) => (
                   <motion.span 
                     key={domain}
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     transition={{ delay: 2 + i * 0.2 }}
                     className="flex items-center gap-2 whitespace-nowrap"
                   >
                     {i > 0 && <span className="text-red-900">•</span>} {domain}
                   </motion.span>
                 ))}
              </div>

              <div className="newspaper-column text-lg md:text-xl lg:text-2xl leading-relaxed text-justify mt-4">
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

            <div className="flex flex-col sm:flex-row gap-6 pt-10 border-t-2 border-black/10">
              <motion.button 
                whileHover={{ scale: 1.05, rotate: -1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleReadMore}
                className="px-10 py-5 bg-black text-[#f4f1ea] text-lg md:text-xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-black/90 transition-all relative overflow-hidden shadow-[6px_6px_0px_#dcd7c9,10px_10px_0px_#000]"
              >
                {splashes1.map(splash => (
                  <span key={splash.id} className="ink-splash bg-[#f4f1ea]" style={{ left: splash.x, top: splash.y, width: '20px', height: '20px' }} />
                ))}
                <span className="relative z-10 flex items-center gap-2">Read More <ArrowRight size={24} /></span>
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleArchive}
                className="px-10 py-5 border-2 border-black text-black text-lg md:text-xl font-bold uppercase tracking-widest hover:bg-black/5 transition-all relative overflow-hidden shadow-[6px_6px_0px_#dcd7c9]"
              >
                {splashes2.map(splash => (
                  <span key={splash.id} className="ink-splash" style={{ left: splash.x, top: splash.y, width: '20px', height: '20px' }} />
                ))}
                <span className="relative z-10">Historical Archive</span>
              </motion.button>
            </div>
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
            <div className="flex lg:flex-col gap-6 overflow-x-auto lg:overflow-x-visible no-scrollbar snap-x snap-mandatory lg:snap-none pb-4 lg:pb-0">
              {archives.map((archive, idx) => (
                <motion.div 
                  key={archive.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2.5 + idx * 0.3 }}
                  className="min-w-[85vw] sm:min-w-[400px] lg:min-w-0 snap-center flex flex-col items-center justify-center p-6 md:p-8 border-4 border-double border-black bg-black/[0.03] grain-film relative"
                >
                  <div className="absolute top-4 left-4 text-[10px] font-black uppercase tracking-widest opacity-30">{archive.title}</div>
                  <div className="w-full aspect-[4/5] bg-[#dcd7c9] border-2 border-black relative overflow-hidden flex items-center justify-center shadow-2xl mb-8 group">
                      <div className="absolute inset-0 bg-black opacity-10 mix-blend-overlay z-10"></div>
                      <img 
                        src={archive.image} 
                        alt={archive.title} 
                        className="w-full h-full object-cover grayscale sepia brightness-90 contrast-125 transition-transform duration-1000 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 border-[16px] border-[#f4f1ea] pointer-events-none z-20 opacity-20"></div>
                  </div>
                  <p className="text-center text-lg md:text-xl font-serif italic tracking-wide leading-relaxed opacity-80">
                    "{archive.quote}"
                  </p>
                  <div className="w-full mt-10 pt-6 border-t-2 border-black border-dashed flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em]">
                    <span>{archive.plate}</span>
                    <span>© 1920-2026</span>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Mobile Swipe Indicator */}
            <div className="flex lg:hidden justify-center items-center gap-2 mt-4 opacity-30">
              <div className="w-8 h-px bg-black"></div>
              <span className="text-[8px] font-black uppercase tracking-widest">Swipe for more archives</span>
              <div className="w-8 h-px bg-black"></div>
            </div>
          </div>
        </section>
      );
  };

