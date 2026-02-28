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
      <section id="editorial" className="max-w-7xl mx-auto px-4 py-20 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 border-b-2 border-black scroll-mt-10">
        <div className="lg:col-span-4 flex flex-col items-center justify-center border-4 border-double border-black p-8 md:p-12 bg-black/[0.03] h-max lg:sticky lg:top-24 grain-film">
          <h3 className="text-3xl font-black uppercase tracking-tighter mb-10 border-b-2 border-black/10 pb-4 w-full text-center ink-bleed">
            The Editor's Note
          </h3>
          
            <div className="w-full aspect-[4/5] bg-[#dcd7c9] border-2 border-black relative overflow-hidden flex items-center justify-center grayscale contrast-125 mb-10 shadow-2xl">
                <img 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/33640928-cccb-4d9f-bbe6-47ed9714aea4/IMG_0498-1772276054487.png?width=800&height=1000&resize=contain" 
                  alt="Aryan Yadav" 
                  className="w-full h-full object-cover grayscale sepia brightness-90 contrast-125 transition-transform duration-1000 hover:scale-110"
                />
              <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
            </div>

          <div className="text-center italic font-serif text-lg md:text-xl mb-10 leading-relaxed opacity-70">
            "Currently focused on advanced data pipeline architecture, applied NLP systems, and cloud-based analytics infrastructure. Open to full-time opportunities, internships, and research collaborations."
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
                  className="text-5xl md:text-6xl font-serif italic mb-2 ink-bleed text-red-900/80 select-none tracking-tighter"
                  style={{ fontFamily: "'Dancing Script', cursive, serif" }}
                >
                  Aryan Yadav
                </motion.span>
                <div className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] md:tracking-[0.4em] opacity-40 mb-10">Data Engineer & AI Developer</div>
              
              <div className="flex gap-8">
                  <motion.a whileHover={{ y: -5, scale: 1.2 }} href="#" className="p-3 border border-black/10 hover:border-black transition-colors opacity-60 hover:opacity-100"><Github size={24} /></motion.a>
                  <motion.a whileHover={{ y: -5, scale: 1.2 }} href="#" className="p-3 border border-black/10 hover:border-black transition-colors opacity-60 hover:opacity-100"><Linkedin size={24} /></motion.a>
                  <motion.a whileHover={{ y: -5, scale: 1.2 }} href="#" className="p-3 border border-black/10 hover:border-black transition-colors opacity-60 hover:opacity-100"><Twitter size={24} /></motion.a>
              </div>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b-2 border-black/10 pb-6 mb-16 gap-6">
             <h2 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase ink-bleed leading-[0.8] tracking-tighter">
               Behind the <br /> <span className="italic font-serif normal-case">Chronicle</span>
             </h2>
             <span className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground italic mb-2">Editorial Section — Vol. 01</span>
          </div>

            <div className="newspaper-column text-lg md:text-xl leading-relaxed text-justify mb-20">
              <p className="drop-cap">
                Aryan's work combines system design thinking with practical machine learning implementation. With experience in AI solution prototyping and data engineering architecture, he has built systems that process, analyze, and derive insights from structured and unstructured data.
              </p>
              <p>
                He specializes in designing end-to-end data workflows — from ingestion and transformation to modeling and analytics — using modern cloud ecosystems and big data frameworks. His approach emphasizes scalability, performance optimization, and production readiness.
              </p>
              <p>
                Bachelor’s Degree in Engineering with relevant coursework in Data Structures, Machine Learning, Cloud Computing, and Database Systems. Awarded Hardware Hackathon Winner and served as Team President in leadership roles.
              </p>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mt-12 pt-16 border-t-2 border-black border-dashed relative">
              {/* Interactive Editor's Desk Tools Decoration */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-4 md:gap-8 z-10 bg-background px-4 md:px-8">
                <ToolItem icon={PenTool} label="Stylus" delay={0.1} />
                <ToolItem icon={Ruler} label="Grid" delay={0.2} />
                <ToolItem icon={Scissors} label="Crop" delay={0.3} />
                <ToolItem icon={Coffee} label="Fuel" delay={0.4} />
              </div>

              <div className="flex flex-col gap-8 pt-8">
                  <h4 className="text-xl md:text-2xl font-black uppercase tracking-widest flex items-center gap-2 border-b-2 border-black/10 pb-4">
                    Archive Tags
                  </h4>
                  <div className="flex flex-wrap gap-3">
                      {['Python', 'SQL', 'C++', 'PySpark', 'AWS Glue', 'Athena', 'NLP', 'FastAPI', 'Docker', 'Power BI'].map((tool, idx) => (
                          <motion.span 
                            key={tool} 
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            whileHover={{ rotate: Math.random() * 8 - 4, scale: 1.15 }}
                            className="text-xs font-black border-2 border-black px-5 py-3 bg-black/5 uppercase tracking-widest hover:bg-black hover:text-white transition-all cursor-pointer shadow-[3px_3px_0px_#000]"
                          >
                              {tool}
                          </motion.span>
                      ))}
                  </div>
              </div>
              
              <div className="flex flex-col gap-8 pt-8">
                  <h4 className="text-xl md:text-2xl font-black uppercase tracking-widest flex items-center gap-2 border-b-2 border-black/10 pb-4">
                    Direct Dispatch
                  </h4>
                  <div className="space-y-8">
                       <motion.div whileHover={{ x: 10 }} className="flex flex-col group cursor-pointer border-b border-black/10 pb-3">
                          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground group-hover:text-red-900 transition-colors">Digital Correspondence</span>
                          <span className="text-2xl md:text-3xl font-black uppercase ink-bleed group-hover:text-red-900 transition-colors truncate">contact@aryanyadav.dev</span>
                       </motion.div>
                       <motion.div whileHover={{ x: 10 }} className="flex flex-col group cursor-pointer border-b border-black/10 pb-3">
                          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground group-hover:text-red-900 transition-colors">Base of Operations</span>
                          <span className="text-2xl md:text-3xl font-black uppercase ink-bleed group-hover:text-red-900 transition-colors">Hyderabad, India</span>
                       </motion.div>
                  </div>
              </div>
          </div>
        </div>
      </section>
    );
};
