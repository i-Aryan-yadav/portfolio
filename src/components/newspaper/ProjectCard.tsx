"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

interface ProjectProps {
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export const ProjectCard = ({ title, category, description, image, tags }: ProjectProps) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col border-b border-black md:border-b-0 md:border-r last:border-r-0 border-black px-6 py-12 group h-full relative"
    >
      <div className="absolute top-2 right-4 text-[10px] font-bold uppercase tracking-widest text-black/40">Item 001-A</div>
      <div className="flex flex-col h-full">
        <span className="text-xs font-black uppercase tracking-widest text-muted-foreground border-b border-black/30 pb-1 w-max mb-4">{category}</span>
        
        <h3 className="text-3xl md:text-5xl font-black uppercase leading-[0.9] mb-4 group-hover:italic transition-all duration-300 ink-bleed">
          {title}
        </h3>

        <div className="w-full aspect-[4/3] bg-black/10 border-2 border-black overflow-hidden relative mb-6 grayscale hover:grayscale-0 transition-all duration-700">
           <img src={image} alt={title} className="w-full h-full object-cover grayscale brightness-90 hover:scale-110 transition-transform duration-700" />
           <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
        </div>

        <p className="text-lg leading-relaxed text-justify mb-8 flex-grow">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {tags.map(tag => (
            <span key={tag} className="text-[10px] font-black uppercase tracking-widest border border-black/30 px-2 py-0.5 bg-black/5 rounded-none">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex justify-between items-center border-t border-black/30 pt-6 mt-auto">
          <div className="flex gap-4">
            <Github className="w-5 h-5 cursor-pointer hover:scale-125 transition-transform" />
            <ExternalLink className="w-5 h-5 cursor-pointer hover:scale-125 transition-transform" />
          </div>
          <button className="flex items-center gap-1 text-sm font-bold uppercase tracking-widest group-hover:translate-x-1 transition-transform">
            View Project <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
