import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  const luxuryEase = [0.19, 1, 0.22, 1];

  return (
    <section className="relative pt-64 pb-32 px-4 md:px-12 lg:px-20 max-w-[1700px] mx-auto min-h-[90vh] flex flex-col justify-end">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-end w-full">
        
        {/* Massive Editorial Header Type */}
        <div className="lg:col-span-8 z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: luxuryEase }}
            className="text-[10px] font-mono tracking-[0.4em] text-neutral-400 uppercase mb-8 font-bold"
          >
            HIGHP STUDIO // ARCHIVE 26
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: luxuryEase, delay: 0.1 }}
            className="text-6xl sm:text-8xl xl:text-[9.5rem] font-black tracking-tight leading-[0.8] uppercase text-black"
          >
            RAW INTEL.<br />
            <span className="text-neutral-300">SYSTEMS.</span>
          </motion.h1>
        </div>

        {/* Minimalist Column Text (Massive dead space underneath) */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.4 }}
          className="lg:col-span-4 lg:pl-12 mt-16 lg:mt-0"
        >
          <p className="font-serif italic text-xl xl:text-2xl text-neutral-600 leading-relaxed max-w-sm">
            Architecting ultra-high-performance Next.js systems with zero layout compromises for corporate scales.
          </p>
        </motion.div>
        
      </div>

      {/* Full-width Stark Image Box with absolute zero padding */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6, ease: luxuryEase, delay: 0.2 }}
        className="w-full aspect-[21/9] mt-32 overflow-hidden bg-neutral-100"
      >
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=90" 
          alt="Luxury Architecture Line Structure" 
          className="w-full h-full object-cover grayscale contrast-[1.3] brightness-95"
        />
      </motion.div>
    </section>
  );
}