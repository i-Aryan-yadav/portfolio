"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight, Search } from "lucide-react";
import { useState } from "react";

interface ProjectProps {
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export const ProjectCard = ({ title, category, description, image, tags }: ProjectProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex flex-col border-b border-black md:border-b-0 md:border-r last:border-r-0 border-black px-6 py-12 group h-full relative overflow-hidden bg-background hover:bg-black/[0.02] transition-colors duration-500"
    >
      <div className="absolute top-2 right-4 text-[10px] font-bold uppercase tracking-widest text-black/40">Item 001-A</div>
      
      <div className="flex flex-col h-full relative z-10">
        <span className="text-xs font-black uppercase tracking-widest text-muted-foreground border-b border-black/30 pb-1 w-max mb-6">
          {category}
        </span>
        
        <h3 className="text-3xl md:text-5xl font-black uppercase leading-[0.9] mb-8 group-hover:italic transition-all duration-500 ink-bleed">
          {title}
        </h3>

        {/* Polaroid Image Container */}
        <div className="relative mb-10 self-center w-full max-w-[300px]">
          <motion.div 
            animate={{ 
              rotate: isHovered ? 0 : (Math.random() * 4 - 2),
              scale: isHovered ? 1.05 : 1
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="p-3 pb-12 bg-white shadow-[10px_10px_20px_rgba(0,0,0,0.1)] border border-black/10 relative"
          >
            <div className="w-full aspect-square bg-black/5 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-700">
               <motion.img 
                src={image} 
                alt={title} 
                animate={{ scale: isHovered ? 1.2 : 1 }}
                transition={{ duration: 0.7 }}
                className="w-full h-full object-cover" 
               />
               <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
               
               {/* Magnify Icon */}
               <motion.div 
                 initial={{ opacity: 0, scale: 0.5 }}
                 animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.5 }}
                 className="absolute inset-0 flex items-center justify-center pointer-events-none"
               >
                 <div className="p-3 bg-black/80 rounded-full text-white">
                   <Search size={24} />
                 </div>
               </motion.div>
            </div>
            
            {/* Stamp / Tag on Polaroid */}
            <div className="absolute bottom-2 right-2 rotate-12">
              <div className="px-2 py-1 border-2 border-red-900/40 text-red-900/40 text-[8px] font-black uppercase tracking-tighter rounded sm">
                Approved 1926
              </div>
            </div>
          </motion.div>
          
          {/* Decorative Clipping Path / Tape */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-8 bg-black/5 border border-black/10 -rotate-2 mix-blend-multiply"></div>
        </div>

        <p className="text-lg leading-relaxed text-justify mb-8 flex-grow font-serif italic opacity-80 group-hover:opacity-100 transition-opacity">
          {description}
        </p>

        <div className="flex flex-wrap gap-3 mb-10">
          {tags.map((tag, idx) => (
            <span key={tag} className="relative group/tag">
              <span className="text-[10px] font-black uppercase tracking-widest border-2 border-black/80 px-3 py-1 bg-transparent hover:bg-black hover:text-white transition-colors relative z-10 cursor-default">
                {tag}
              </span>
              <div className="absolute inset-0 border-2 border-black/20 translate-x-1 translate-y-1 -z-0"></div>
            </span>
          ))}
        </div>

        <div className="flex justify-between items-center border-t-2 border-black pt-6 mt-auto">
          <div className="flex gap-6">
            <Github className="w-5 h-5 cursor-pointer hover:scale-125 transition-transform hover:text-red-900" />
            <ExternalLink className="w-5 h-5 cursor-pointer hover:scale-125 transition-transform hover:text-red-900" />
          </div>
          <button className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.2em] group-hover:translate-x-2 transition-all group-hover:text-red-900">
            Dispatch <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
