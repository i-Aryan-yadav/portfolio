"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { NewspaperHeader } from "@/components/newspaper/NewspaperHeader";
import { HeroSection } from "@/components/newspaper/HeroSection";
import { ProjectCard } from "@/components/newspaper/ProjectCard";
import { EditorialSection } from "@/components/newspaper/EditorialSection";
import { SubscriptionSection } from "@/components/newspaper/SubscriptionSection";
import { Clock, History, LayoutGrid, FileText } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

    const [currentTime, setCurrentTime] = useState("12:00 EST");
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    
    useEffect(() => {
      const handleMouseMove = (e: MouseEvent) => {
        setMousePos({ x: e.clientX, y: e.clientY });
      };
      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }) + " EST");
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

    const projects = [
      {
        id: "ai-contract",
        title: "AI Contract Risk Analyzer",
        category: "Natural Language Processing",
        description: "An NLP-powered system that automates legal contract review by identifying high-risk clauses and compliance gaps. Processes uploaded contracts, extracts clauses, and generates structured risk reports.",
        image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800",
        tags: ["Python", "FastAPI", "NLP", "Streamlit"]
      },
      {
        id: "hr-attrition",
        title: "HR Attrition Predictor",
        category: "Machine Learning",
        description: "A supervised ML pipeline designed to identify patterns in employee behavior and forecast attrition risk for proactive HR decisions, using historical workforce data and predictive modeling.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
        tags: ["Scikit-learn", "Pandas", "SQL", "Python"]
      },
      {
        id: "aws-pipeline",
        title: "AWS Data Pipeline",
        category: "Data Engineering",
        description: "A scalable cloud data architecture that extracts, transforms, and loads data using AWS Glue and S3, enabling analytics through Athena-based querying and partitioning.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
        tags: ["AWS Glue", "S3", "Athena", "Lambda"]
      },
      {
        id: "aiot-security",
        title: "Smart AIoT Security",
        category: "IoT Systems",
        description: "A proximity-based security solution using sensors and cloud integration to trigger alerts through a mobile interface. Winner of the Hardware Hackathon.",
        image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=800",
        tags: ["IoT", "Blynk", "C++", "Sensors"]
      }
    ];

    const scrollToSection = (id: string) => {
      const element = document.getElementById(id.toLowerCase());
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    };

      return (
        <div className="min-h-screen selection:bg-black selection:text-[#f4f1ea] scroll-smooth overflow-x-hidden md:cursor-none">
          {/* Custom Ink Cursor */}
          <motion.div 
            className="fixed w-4 h-4 bg-black rounded-full pointer-events-none z-[999] mix-blend-difference hidden md:block"
            animate={{ 
              x: mousePos.x - 8, 
              y: mousePos.y - 8,
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0]
            }}
            transition={{ 
              x: { type: "spring", stiffness: 250, damping: 20, mass: 0.5 },
              y: { type: "spring", stiffness: 250, damping: 20, mass: 0.5 },
              scale: { duration: 1, repeat: Infinity },
              rotate: { duration: 2, repeat: Infinity }
            }}
          />
          <motion.div 
            className="fixed w-8 h-8 border border-black/20 rounded-full pointer-events-none z-[998] hidden md:block"
            animate={{ x: mousePos.x - 16, y: mousePos.y - 16 }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
          />

          {/* Scroll Progress Bar */}
          <motion.div 
            className="fixed top-0 left-0 right-0 h-1 bg-black z-50 origin-left" 
            style={{ scaleX }} 
          />

          <div className="max-w-7xl mx-auto p-4 md:p-8 lg:p-12 perspective-1000">
            <motion.div 
              initial={{ 
                opacity: 0, 
                rotateY: -30, 
                originX: 0,
                scale: 0.9,
                z: -500
              }}
              animate={{ 
                opacity: 1, 
                rotateY: 0,
                scale: 1,
                z: 0
              }}
              transition={{ 
                duration: 1.5, 
                ease: [0.16, 1, 0.3, 1],
                delay: 0.2
              }}
              className="newspaper-border bg-background p-4 md:p-8 lg:p-16 relative overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.15)] origin-left"
            >
            <NewspaperHeader />
            
            <main>
              <div id="home">
                <HeroSection 
                  onReadMore={() => scrollToSection('Technology')}
                  onArchive={() => scrollToSection('Archives')}
                />
              </div>

              {/* Category Navigation */}
              <nav className="max-w-7xl mx-auto px-4 py-8 border-b-2 border-black flex flex-wrap justify-center md:justify-between items-center gap-8 bg-background sticky top-0 z-30 shadow-sm md:shadow-none">
                 <div className="flex gap-8 md:gap-12 overflow-x-auto no-scrollbar pb-2 md:pb-0 w-full justify-start md:justify-center lg:justify-start lg:w-auto">
                    {['Technology', 'Projects', 'Research', 'Archives', 'Editorial'].map((item, idx) => (
                      <motion.button 
                        key={item} 
                        onClick={() => scrollToSection(item)}
                        whileHover={{ scale: 1.1, x: 5 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-lg md:text-xl font-black uppercase tracking-widest hover:italic transition-all flex items-center gap-2 group whitespace-nowrap ink-bleed"
                      >
                         <span className="text-[10px] opacity-30 group-hover:opacity-100 group-hover:text-red-900">{idx + 1}.</span> {item}
                      </motion.button>
                    ))}
                 </div>
                 <div className="hidden lg:flex items-center gap-4 text-xs font-black uppercase tracking-[0.2em] border-l-2 border-black pl-8 italic">
                    <Clock size={16} className="text-red-900" /> Latest Edition: {currentTime}
                 </div>
              </nav>

              {/* Featured Projects Grid */}
              <section id="technology" className="max-w-7xl mx-auto border-b-2 border-black scroll-mt-24">
                 <div id="projects" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 scroll-mt-24">
                    {projects.map((project, idx) => (
                      <ProjectCard key={idx} {...project} />
                    ))}
                 </div>
              </section>

              {/* Archive / Timeline Section */}
              <section id="archives" className="max-w-7xl mx-auto px-4 py-24 md:py-32 border-b-2 border-black relative overflow-hidden scroll-mt-10">
                 <div id="research" className="scroll-mt-10"></div>
                 {/* Decorative background number */}
                 <div className="absolute top-10 right-10 text-[20vw] font-black opacity-[0.03] select-none pointer-events-none">
                   2026
                 </div>

               <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b-2 border-black pb-6 mb-16 gap-6">
                  <h2 className="text-5xl md:text-8xl lg:text-9xl font-black uppercase ink-bleed leading-[0.8] tracking-tighter">
                    Historical <br /> <span className="italic font-serif normal-case lowercase first-letter:uppercase">archives</span>
                  </h2>
                  <History className="w-12 h-12 md:w-16 md:h-16 opacity-10 animate-spin-slow" />
               </div>

                 <div className="space-y-12">
                    {[
                      { year: "2024", event: "AI/ML Solutions Developer", detail: "Developed proof-of-concept ML systems focusing on practical deployment, business validation, and optimized data preprocessing pipelines." },
                      { year: "2023", event: "Hardware Hackathon Winner", detail: "Designed a proximity-based security solution using sensors and cloud integration, securing the top spot in the competition." },
                      { year: "2022", event: "Team Leadership", detail: "Served as Team President, leading technical initiatives, mentoring members, and organizing large-scale engineering events." }
                    ].map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8, delay: idx * 0.2 }}
                      className="flex flex-col md:flex-row gap-8 items-start group cursor-default border-b border-black/10 pb-12 last:border-0"
                    >
                      <div className="text-7xl md:text-9xl font-black opacity-10 group-hover:opacity-100 group-hover:text-red-900/20 transition-all duration-700 ink-bleed min-w-[200px] leading-none">
                        {item.year}
                      </div>
                      <div className="flex flex-col pt-4 md:pt-6 w-full">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="h-px flex-grow bg-black/10 group-hover:bg-black transition-colors"></div>
                          <h4 className="text-2xl font-black uppercase tracking-widest">{item.event}</h4>
                        </div>
                        <p className="text-xl font-serif italic text-muted-foreground group-hover:text-black transition-colors leading-relaxed text-justify md:max-w-2xl">
                          "{item.detail}"
                        </p>
                      </div>
                    </motion.div>
                  ))}
               </div>
            </section>

            <EditorialSection />
            
            <SubscriptionSection />
          </main>

          <footer className="max-w-7xl mx-auto px-4 py-20 flex flex-col md:flex-row justify-between items-center gap-12 text-[10px] font-black uppercase tracking-[0.4em]">
             <div className="flex items-center gap-8">
                <motion.span whileHover={{ scale: 1.1, color: "#991b1b" }} className="cursor-pointer flex items-center gap-2"><LayoutGrid size={14} /> Navigation</motion.span>
                <motion.span whileHover={{ scale: 1.1, color: "#991b1b" }} className="cursor-pointer flex items-center gap-2"><FileText size={14} /> Sitemap</motion.span>
             </div>
             
             <div className="flex flex-col items-center gap-2">
                <div className="h-px w-32 bg-black/20"></div>
                <span>Printed in the Cloud — 2026 Edition</span>
                <div className="h-px w-32 bg-black/20"></div>
             </div>

             <div className="flex gap-10">
                {['Facebook', 'Twitter', 'Instagram'].map(social => (
                  <motion.span 
                    key={social} 
                    whileHover={{ y: -5, color: "#991b1b" }} 
                    className="cursor-pointer hover:underline decoration-2 underline-offset-8"
                  >
                    {social}
                  </motion.span>
                ))}
             </div>
          </footer>
        </motion.div>
      </div>
      
      {/* Global Grain Overlay Enhancement */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] contrast-150 brightness-110 grain-film"></div>
    </div>
  );
}
