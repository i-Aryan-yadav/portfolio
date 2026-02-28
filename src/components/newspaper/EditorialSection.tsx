"use client";

import { motion } from "framer-motion";
import { PenTool, Send, Twitter, Linkedin, Github, Coffee, Ruler, Scissors } from "lucide-react";
import { useState } from "react";

const ToolItem = ({ icon: Icon, label, delay = 0 }: { icon: any; label: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    whileHover={{ y: -5, rotate: Math.random() * 10 - 5 }}
    className="flex flex-col items-center gap-2 group cursor-pointer"
  >
    <div className="p-3 border-2 border-black bg-white shadow-[4px_4px_0px_#000] group-hover:bg-black group-hover:text-white transition-all">
      <Icon size={20} />
    </div>
    <span className="text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
      {label}
    </span>
  </motion.div>
);

export const EditorialSection = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section id="editorial" className="max-w-7xl mx-auto px-4 py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 border-b-2 border-black scroll-mt-10">
      <div className="lg:col-span-4 flex flex-col items-center justify-center border-4 border-double border-black p-8 bg-black/5 h-max sticky top-8 grain-film">
        <h3 className="text-3xl font-black uppercase tracking-tighter mb-8 border-b-2 border-black/30 pb-4 w-full text-center ink-bleed">
          The Editor's Note
        </h3>
        
        <div className="w-full aspect-square bg-[#dcd7c9] border-2 border-black relative overflow-hidden flex items-center justify-center grayscale contrast-125 mb-8 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800" 
            alt="The Creator" 
            className="w-full h-full object-cover grayscale sepia brightness-90 contrast-125 transition-transform hover:scale-110 duration-700"
          />
          <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
        </div>

        <div className="text-center italic font-serif text-lg mb-8 leading-relaxed opacity-80">
          "The digital frontier is the new canvas for the creative spirit. We strive to create experiences that transcend the ordinary, 
          merging the wisdom of the past with the possibilities of tomorrow."
        </div>

        <div 
          className="w-full mt-4 flex flex-col items-center justify-center relative cursor-default"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
              <motion.span 
                animate={{ 
                  scale: isHovered ? 1.1 : 1,
                  rotate: isHovered ? -2 : 0
                }}
                className="text-5xl font-serif italic mb-2 ink-bleed text-red-900/80 select-none tracking-tighter"
                style={{ fontFamily: "'Dancing Script', cursive, serif" }}
              >
                Aryan Yadav
              </motion.span>
              <div className="text-xs font-black uppercase tracking-[0.3em] opacity-40 mb-8">Data Engineer & AI Developer</div>
            
            <div className="flex gap-6">
                <motion.a whileHover={{ y: -5, scale: 1.2 }} href="#" className="p-2 border border-black/20 hover:border-black transition-colors"><Github size={20} /></motion.a>
                <motion.a whileHover={{ y: -5, scale: 1.2 }} href="#" className="p-2 border border-black/20 hover:border-black transition-colors"><Linkedin size={20} /></motion.a>
                <motion.a whileHover={{ y: -5, scale: 1.2 }} href="#" className="p-2 border border-black/20 hover:border-black transition-colors"><Twitter size={20} /></motion.a>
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

        <div className="newspaper-column text-lg leading-relaxed text-justify mb-16">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 pt-12 border-t-2 border-black border-dashed relative">
            {/* Interactive Editor's Desk Tools Decoration */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-8 z-10 bg-background px-8">
              <ToolItem icon={PenTool} label="Stylus" delay={0.1} />
              <ToolItem icon={Ruler} label="Grid" delay={0.2} />
              <ToolItem icon={Scissors} label="Crop" delay={0.3} />
              <ToolItem icon={Coffee} label="Fuel" delay={0.4} />
            </div>

            <div className="flex flex-col gap-6 pt-8">
                <h4 className="text-xl font-black uppercase tracking-widest flex items-center gap-2 border-b border-black pb-4">
                  Archive Tags
                </h4>
                <div className="flex flex-wrap gap-3">
                    {['React', 'Next.js', 'TypeScript', 'Tailwind', 'Framer Motion', 'Node.js', 'PostgreSQL', 'Docker'].map((tool, idx) => (
                        <motion.span 
                          key={tool} 
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          whileHover={{ rotate: Math.random() * 6 - 3, scale: 1.1 }}
                          className="text-xs font-bold border-2 border-black px-4 py-2 bg-black/5 uppercase tracking-widest hover:bg-black hover:text-white transition-all cursor-pointer shadow-[2px_2px_0px_#000]"
                        >
                            {tool}
                        </motion.span>
                    ))}
                </div>
            </div>
            
            <div className="flex flex-col gap-6 pt-8">
                <h4 className="text-xl font-black uppercase tracking-widest flex items-center gap-2 border-b border-black pb-4">
                  Direct Dispatch
                </h4>
                <div className="space-y-6">
                   <motion.div whileHover={{ x: 10 }} className="flex flex-col group cursor-pointer border-b border-black/10 pb-2">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground group-hover:text-red-900 transition-colors">Electronic Mail</span>
                      <span className="text-2xl font-black uppercase ink-bleed group-hover:text-red-900 transition-colors">editor@gazette.io</span>
                   </motion.div>
                   <motion.div whileHover={{ x: 10 }} className="flex flex-col group cursor-pointer border-b border-black/10 pb-2">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground group-hover:text-red-900 transition-colors">Office Location</span>
                      <span className="text-2xl font-black uppercase ink-bleed group-hover:text-red-900 transition-colors">New York City, NY</span>
                   </motion.div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};
