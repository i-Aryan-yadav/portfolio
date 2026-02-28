"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const NewspaperHeader = () => {
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }));
  }, []);

  return (
    <header className="w-full max-w-7xl mx-auto px-4 py-8 md:py-12 lg:py-16 flex flex-col items-center">
      <div className="w-full flex justify-between items-center border-b-2 border-black pb-2 text-[10px] md:text-sm lg:text-base font-bold tracking-tight uppercase">
        <span className="flex-1 text-left hidden md:block">Price: Two Cents</span>
          <span className="flex-1 text-center font-black tracking-[0.1em] md:tracking-[0.5em] text-lg md:text-xl lg:text-2xl ink-bleed">The Aryan Gazette</span>
        <span className="flex-1 text-right hidden md:block">Vol. LXX — No. 34</span>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="py-12 md:py-16 lg:py-24 text-center border-b-4 border-double border-black w-full"
      >
        <h1 className="text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter ink-bleed leading-[0.85]">
          Portfolio <span className="italic font-serif normal-case block md:inline-block">extra</span>
        </h1>
        <p className="mt-6 md:mt-8 text-sm md:text-xl lg:text-2xl font-serif italic text-muted-foreground uppercase tracking-[0.2em] md:tracking-[0.4em] max-w-3xl mx-auto">
          The Definitive Chronicle of Engineering Intelligence
        </p>
      </motion.div>

      <div className="w-full flex justify-between items-center border-t-2 border-black mt-2 py-3 text-[8px] md:text-xs lg:text-sm font-bold uppercase tracking-[0.2em] md:tracking-[0.4em]">
        <span>{today || "Monday, January 01, 1920"}</span>
        <span className="hidden sm:block">Special Tech Edition</span>
        <span>Late City Edition</span>
      </div>
    </header>
  );
};
