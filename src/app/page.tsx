"use client";

import { motion } from "framer-motion";
import { NewspaperHeader } from "@/components/newspaper/NewspaperHeader";
import { HeroSection } from "@/components/newspaper/HeroSection";
import { ProjectCard } from "@/components/newspaper/ProjectCard";
import { EditorialSection } from "@/components/newspaper/EditorialSection";
import { SubscriptionSection } from "@/components/newspaper/SubscriptionSection";
import { Clock, History, LayoutGrid, FileText } from "lucide-react";

export default function Home() {
  const projects = [
    {
      title: "The Aether Project",
      category: "Full-Stack Development",
      description: "A revolutionary distributed systems experiment that redefined how we think about cloud infrastructure. Featuring low-latency communication and high-availability nodes, this project set a new benchmark for performance in the modern era.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
      tags: ["React", "Node.js", "Redis", "Docker"]
    },
    {
      title: "Chronos Engine",
      category: "Software Engineering",
      description: "A time-tracking utility built with precision and efficiency in mind. The Chronos Engine allows for granular monitoring of tasks while providing beautiful, historical reports that help teams optimize their workflows.",
      image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&q=80&w=800",
      tags: ["TypeScript", "Next.js", "PostgreSQL", "D3.js"]
    },
    {
      title: "Lumina UI System",
      category: "Design Systems",
      description: "A comprehensive design system focused on clarity and accessibility. Lumina provides a library of modular components that allow developers to build consistent, high-quality user interfaces with unprecedented speed.",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800",
      tags: ["Tailwind", "Storybook", "Figma", "Accessibility"]
    }
  ];

  return (
    <div className="min-h-screen selection:bg-black selection:text-[#f4f1ea]">
      <div className="max-w-7xl mx-auto md:p-4 lg:p-8">
        <div className="newspaper-border bg-background p-4 md:p-8 relative overflow-hidden">
          <NewspaperHeader />
          
          <main>
            <HeroSection />

            {/* Category Navigation */}
            <nav className="max-w-7xl mx-auto px-4 py-8 border-b-2 border-black flex flex-wrap justify-between items-center gap-8">
               <div className="flex gap-12 overflow-x-auto no-scrollbar pb-2 md:pb-0">
                  {['Technology', 'Projects', 'Research', 'Archives', 'Editorial'].map((item, idx) => (
                    <button key={item} className="text-xl font-black uppercase tracking-widest hover:italic transition-all flex items-center gap-2 group whitespace-nowrap">
                       <span className="text-xs opacity-30">{idx + 1}.</span> {item}
                    </button>
                  ))}
               </div>
               <div className="hidden lg:flex items-center gap-4 text-sm font-bold uppercase tracking-widest border-l-2 border-black pl-8">
                  <Clock size={16} /> Latest Edition: 14:32 EST
               </div>
            </nav>

            {/* Featured Projects Grid */}
            <section className="max-w-7xl mx-auto border-b-2 border-black">
               <div className="grid grid-cols-1 md:grid-cols-3">
                  {projects.map((project, idx) => (
                    <ProjectCard key={idx} {...project} />
                  ))}
               </div>
            </section>

            {/* Archive / Timeline Section */}
            <section className="max-w-7xl mx-auto px-4 py-24 border-b-2 border-black">
               <div className="flex justify-between items-end border-b-2 border-black pb-4 mb-16">
                  <h2 className="text-5xl md:text-8xl font-black uppercase ink-bleed leading-[0.8]">
                    Historical <br /> <span className="italic font-serif normal-case">Archives</span>
                  </h2>
                  <History className="w-16 h-16 opacity-20" />
               </div>

               <div className="space-y-16">
                  {[
                    { year: "1926", event: "The Great Refactoring", detail: "A monumental shift in code organization that paved the way for modern microservices." },
                    { year: "1924", event: "Establishment of the Gazette", detail: "First publication of technical documentation that would become the industry standard." },
                    { year: "1922", event: "The Digital Renaissance", detail: "A period of intense creativity and the birth of the first truly responsive layouts." }
                  ].map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.2 }}
                      className="flex flex-col md:flex-row gap-8 items-start group cursor-default"
                    >
                      <div className="text-6xl md:text-8xl font-black opacity-20 group-hover:opacity-100 transition-opacity duration-500 ink-bleed min-w-[200px]">
                        {item.year}
                      </div>
                      <div className="flex flex-col pt-4 md:pt-8 border-t border-black/20 w-full group-hover:border-black transition-colors duration-500">
                        <h4 className="text-2xl font-black uppercase tracking-tight mb-2">{item.event}</h4>
                        <p className="text-lg font-serif italic text-muted-foreground">{item.detail}</p>
                      </div>
                    </motion.div>
                  ))}
               </div>
            </section>

            <EditorialSection />
            
            <SubscriptionSection />
          </main>

          <footer className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-black uppercase tracking-[0.3em]">
             <div className="flex items-center gap-4">
                <LayoutGrid size={16} /> Navigation
                <FileText size={16} /> Sitemap
             </div>
             <div>
                Printed in the Cloud — 2026 Edition
             </div>
             <div className="flex gap-8">
                <span>Facebook</span>
                <span>Twitter</span>
                <span>Instagram</span>
             </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
