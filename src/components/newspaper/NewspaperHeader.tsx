"use client";

import { motion } from "framer-motion";

export const NewspaperHeader = () => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="w-full max-w-7xl mx-auto px-4 py-8 md:py-12 flex flex-col items-center">
      <div className="w-full flex justify-between items-end border-b-2 border-black pb-2 text-sm md:text-base font-medium tracking-tight uppercase">
        <span className="flex-1 text-left hidden md:block">Price: Two Cents</span>
        <span className="flex-1 text-center font-bold tracking-[0.2em] md:tracking-[0.5em]">The Portfolio Gazette</span>
        <span className="flex-1 text-right hidden md:block">Vol. LXX — No. 34</span>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="py-10 md:py-16 text-center border-b-4 border-double border-black w-full"
      >
        <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter ink-bleed leading-tight">
          Portfolio <span className="italic font-serif normal-case">extra</span>
        </h1>
        <p className="mt-4 text-lg md:text-2xl font-serif italic text-muted-foreground uppercase tracking-widest">
          The Definitive Chronicle of Tech and Design
        </p>
      </motion.div>

      <div className="w-full flex justify-between items-center border-t-2 border-black mt-2 py-2 text-xs md:text-sm font-bold uppercase tracking-widest">
        <span>{today}</span>
        <span className="hidden md:block">Special Tech Edition</span>
        <span>Late City Edition</span>
      </div>
    </header>
  );
};
