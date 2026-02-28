import { NewspaperHeader, Headline, Article, SidebarItem } from "@/components/Newspaper";

export default function Home() {
  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto newspaper-border p-4 md:p-8 bg-[#f4f1ea] shadow-2xl relative">
        {/* Subtle noise/texture overlay could be added here */}
        
        <NewspaperHeader />
        
        <main>
          <Headline 
            title="Local Developer Breaks Silence on Revolutionary New Portfolio"
            subtitle="Vintage Design Meets Modern Engineering in a Stunning Display of Creativity"
            author="John Doe"
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Main Content Area */}
            <div className="lg:col-span-3">
              <div className="newspaper-column">
                <Article 
                  title="The Great Refactoring of '25"
                  image="/api/placeholder/800/450"
                  imageCaption="Fig 1. A developer contemplating their life choices after seeing a 500-line function."
                  content={
                    <>
                      <p className="mb-4">
                        In an era where digital landscapes shift as quickly as the morning tides, one developer has dared to look back to move forward. The Portfolio Gazette is not merely a website; it is a statement. In a world of glass and steel (or rather, rounded corners and gradients), the tactile elegance of the printed word stands tall.
                      </p>
                      <p className="mb-4">
                        "I wanted something that felt permanent," the developer was quoted as saying during the late-night deployment. "Most portfolios look like they were designed by the same committee. I wanted something that felt like it had history, even if it was written in TypeScript."
                      </p>
                      <p className="mb-4">
                        The technical stack behind this vintage exterior is anything but old. Built with Next.js 15, Tailwind CSS, and a heavy dose of irony, the site boasts sub-second load times while maintaining the aesthetic of a slow-drying ink press.
                      </p>
                      <p>
                        Critics are calling it 'bold,' 'unnecessarily complicated for a personal site,' and 'actually quite readable.' As the digital age continues to accelerate, perhaps the best way to stand out is to slow down and appreciate the classic layout of a morning broadsheet.
                      </p>
                    </>
                  }
                />
                
                <Article 
                  title="Notable Works & Curiosities"
                  content={
                    <>
                      <p className="mb-4">
                        Our investigation has uncovered a series of high-impact projects hidden within the developer's archives. From full-scale SaaS platforms to obscure CSS experiments, the portfolio showcases a breadth of skill that is rare in today's specialized market.
                      </p>
                      <ul className="list-disc pl-5 mb-4 space-y-2 font-sans text-sm">
                        <li><strong>Project Aether:</strong> A distributed systems experiment that achieved 99.9% uptime despite the developer's cat walking across the keyboard.</li>
                        <li><strong>The Chronos Engine:</strong> A time-tracking utility that actually makes people want to track their time (patent pending).</li>
                        <li><strong>Lumina UI:</strong> A design system so clean it practically polishes itself.</li>
                      </ul>
                      <p>
                        These projects, much like the Gazette itself, represent a commitment to quality and a refusal to settle for the mundane.
                      </p>
                    </>
                  }
                />
              </div>
            </div>
            
            {/* Sidebar Area */}
            <div className="lg:col-span-1 border-t-2 lg:border-t-0 lg:border-l-2 border-black pt-8 lg:pt-0 lg:pl-8">
              <SidebarItem 
                title="Classifieds"
                content={
                  <div className="space-y-4">
                    <div className="border-b border-black pb-2 italic">
                      <strong>WANTED:</strong> Challenging problems and visionary teams. Must appreciate clean code and strong coffee.
                    </div>
                    <div className="border-b border-black pb-2">
                      <strong>FOR HIRE:</strong> Senior Full-Stack Engineer with a penchant for elegant solutions. Inquire within.
                    </div>
                    <div>
                      <strong>LOST:</strong> One semi-colon. If found, please return to the nearest compiler.
                    </div>
                  </div>
                }
              />
              
              <SidebarItem 
                title="Expertise"
                content={
                  <div className="flex flex-wrap gap-2 uppercase tracking-tighter font-bold">
                    <span>React</span>
                    <span className="text-gray-400">/</span>
                    <span>Node.js</span>
                    <span className="text-gray-400">/</span>
                    <span>TypeScript</span>
                    <span className="text-gray-400">/</span>
                    <span>PostgreSQL</span>
                    <span className="text-gray-400">/</span>
                    <span>Next.js</span>
                    <span className="text-gray-400">/</span>
                    <span>GraphQL</span>
                  </div>
                }
              />
              
              <SidebarItem 
                title="Editorial"
                content={
                  <p className="italic">
                    "The best code is not the code that is written, but the code that is understood. Simplicity is the ultimate sophistication, even when wrapped in a newspaper."
                  </p>
                }
              />

              <div className="bg-black text-[#f4f1ea] p-4 text-center">
                <h6 className="font-black uppercase text-xs mb-2 tracking-widest">Subscribe Today</h6>
                <p className="text-[10px] leading-tight font-sans">Get the latest updates delivered directly to your inbox via the digital post.</p>
                <div className="mt-4 border border-[#f4f1ea] p-2 text-xs uppercase font-bold hover:bg-[#f4f1ea] hover:text-black transition-colors cursor-pointer">
                  Contact Now
                </div>
              </div>
            </div>
          </div>
        </main>
        
        <footer className="mt-16 pt-8 border-t-4 border-black text-center uppercase text-xs font-sans tracking-[0.2em]">
          <p>© 2026 The Portfolio Gazette - All Rights Reserved - Published in the Cloud</p>
        </footer>
      </div>
    </div>
  );
}
