"use client";

import { motion } from "framer-motion";
import { PenTool, Send, Twitter, Linkedin, Github } from "lucide-react";

export const EditorialSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 border-b-2 border-black">
      <div className="lg:col-span-4 flex flex-col items-center justify-center border-4 border-double border-black p-8 bg-black/5 h-max sticky top-8">
        <h3 className="text-3xl font-black uppercase tracking-tighter mb-8 border-b-2 border-black/30 pb-4 w-full text-center">
          The Editor's Note
        </h3>
        
        <div className="w-full aspect-square bg-[#dcd7c9] border-2 border-black relative overflow-hidden flex items-center justify-center grayscale contrast-125 mb-8">
          <img 
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800" 
            alt="The Creator" 
            className="w-full h-full object-cover grayscale sepia brightness-90 contrast-125 transition-transform hover:scale-110 duration-700"
          />
        </div>

        <div className="text-center italic font-serif text-lg mb-8 leading-relaxed">
          "The digital frontier is the new canvas for the creative spirit. We strive to create experiences that transcend the ordinary, 
          merging the wisdom of the past with the possibilities of tomorrow."
        </div>

        <div className="w-full mt-4 flex flex-col items-center justify-center">
            <span className="text-4xl font-serif italic mb-4 ink-bleed">The Editor</span>
            <div className="h-px w-24 bg-black/30 mb-8"></div>
            <div className="flex gap-6">
                <Github className="w-6 h-6 hover:scale-125 transition-transform cursor-pointer" />
                <Linkedin className="w-6 h-6 hover:scale-125 transition-transform cursor-pointer" />
                <Twitter className="w-6 h-6 hover:scale-125 transition-transform cursor-pointer" />
            </div>
        </div>
      </div>

      <div className="lg:col-span-8 flex flex-col">
        <div className="flex justify-between items-end border-b border-black/30 pb-4 mb-12">
           <h2 className="text-5xl md:text-7xl font-black uppercase ink-bleed leading-[0.8]">
             Behind the <br /> <span className="italic font-serif normal-case">Chronicle</span>
           </h2>
           <span className="text-sm font-black uppercase tracking-widest text-muted-foreground italic mb-2">Editorial Section</span>
        </div>

        <div className="newspaper-column text-lg leading-relaxed text-justify mb-12">
          <p className="drop-cap">
            For over a decade, the pursuit of digital excellence has been the driving force behind every line of code written and every pixel placed. 
            The journey began in the early days of the modern web, where experimentation was the norm and innovation was the only currency. 
            Today, that same spirit continues to fuel the creation of robust, scalable, and visually stunning applications.
          </p>
          <p>
            The philosophy is simple: build things that matter. Whether it's a high-performance e-commerce platform or a simple personal blog, the commitment to quality remains unwavering. 
            The marriage of technical precision and artistic vision is what sets this work apart.
          </p>
          <p>
            As we look towards the future, the lessons of the past remain more relevant than ever. The principles of good design—clarity, balance, and purpose—are timeless. 
            By adhering to these principles, we can create digital experiences that are not only functional but also meaningful.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 pt-12 border-t-2 border-black border-dashed">
            <div className="flex flex-col gap-4 border-r border-black/20 pr-8">
                <h4 className="text-xl font-black uppercase tracking-widest flex items-center gap-2 border-b border-black pb-2">
                    <PenTool className="w-5 h-5" /> The Tools
                </h4>
                <div className="flex flex-wrap gap-2 pt-2">
                    {['React', 'Next.js', 'TypeScript', 'Tailwind', 'Framer Motion', 'Node.js', 'PostgreSQL', 'Docker'].map(tool => (
                        <span key={tool} className="text-xs font-bold border-2 border-black px-3 py-1 bg-black/5 uppercase tracking-widest hover:bg-black hover:text-white transition-all cursor-default">
                            {tool}
                        </span>
                    ))}
                </div>
            </div>
            <div className="flex flex-col gap-4">
                <h4 className="text-xl font-black uppercase tracking-widest flex items-center gap-2 border-b border-black pb-2">
                    <Send className="w-5 h-5" /> Direct Contact
                </h4>
                <div className="space-y-4 pt-2">
                   <div className="flex flex-col group cursor-pointer">
                      <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover:text-black transition-colors">Electronic Mail</span>
                      <span className="text-xl font-black uppercase ink-bleed underline underline-offset-4 decoration-1 group-hover:decoration-2">editor@gazette.io</span>
                   </div>
                   <div className="flex flex-col group cursor-pointer">
                      <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover:text-black transition-colors">Office Location</span>
                      <span className="text-xl font-black uppercase ink-bleed underline underline-offset-4 decoration-1 group-hover:decoration-2">New York City, NY</span>
                   </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};
