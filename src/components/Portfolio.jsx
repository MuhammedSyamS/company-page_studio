import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Portfolio() {
  // Premium smooth easing profile for high-end digital studios
  const premiumEase = [0.16, 1, 0.3, 1];

  const slideUpReveal = {
    hidden: { opacity: 0, y: 140 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 1.6, ease: premiumEase } 
    }
  };

  return (
    <section id="work" className="relative z-10 py-64 px-4 md:px-16 lg:px-24 bg-white text-black max-w-[1800px] mx-auto">
      
      {/* 1. Header Grid Area with Deep Editorial Space */}
      <div className="grid grid-cols-1 lg:grid-cols-12 mb-48 lg:mb-72 items-end border-b border-black pb-12">
        <div className="lg:col-span-7">
          <span className="text-[10px] font-mono tracking-[0.3em] text-neutral-400 uppercase font-bold block mb-4">// EDITORIAL ARCHIVE</span>
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-[0.85]">
            THE VISUAL <br />COLLECTION.
          </h2>
        </div>
        <div className="lg:col-span-5 lg:pl-12 mt-8 lg:mt-0 font-serif italic text-xl md:text-2xl text-neutral-500 leading-relaxed max-w-md">
          A careful curation of high-conversion corporate frameworks designed to elevate interaction logic.
        </div>
      </div>

      {/* 2. Premium Overlapping Lookbook Layout Array */}
      <div className="space-y-72 lg:space-y-[32rem]">
        
        {/* CASE STUDY 01: Left Pushed - Overlapping Typography Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full relative items-start">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={slideUpReveal}
            className="group cursor-pointer lg:col-span-9 w-full relative"
          >
            {/* Main Picture Box */}
            <div className="w-full aspect-[16/10] bg-neutral-50 overflow-hidden relative border border-neutral-100">
              <motion.img 
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 1.6, ease: premiumEase }}
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80" 
                alt="Slook Web Platform Design Spec" 
                className="w-full h-full object-cover grayscale contrast-125 brightness-95 transition-all duration-700 mix-blend-multiply"
              />
              <div className="absolute top-8 left-8">
                <span className="font-mono text-[10px] tracking-widest bg-black text-white px-3 py-1.5 uppercase font-bold">ED. 01</span>
              </div>
            </div>

            {/* Overlapping Absolute Title Card Layer */}
            <div className="lg:absolute lg:-bottom-24 lg:-right-12 bg-white p-8 lg:p-12 border border-black max-w-xl z-20 mt-6 lg:mt-0 shadow-sm transition-transform duration-500 group-hover:translate-x-2">
              <div className="flex justify-between items-baseline mb-4">
                <span className="text-[10px] font-mono tracking-widest text-neutral-400 font-bold uppercase">NEXT.JS ARCHITECTURE</span>
                <ArrowUpRight size={18} className="text-black group-hover:rotate-45 transition-transform duration-300" />
              </div>
              <h3 className="text-3xl font-black uppercase tracking-tighter text-black mb-3">
                SLOOK PLATFORM SYSTEM
              </h3>
              <p className="text-xs text-neutral-500 font-serif italic leading-relaxed">
                Full-scale migration configured completely for maximum visibility performance index scores.
              </p>
            </div>
          </motion.div>
          {/* Right Dead Space Canvas Area */}
        </div>


        {/* CASE STUDY 02: Right Shifted - Tall Form Minimal Framework */}
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full items-start">
          <div className="hidden lg:block lg:col-span-3"></div> {/* Huge Left Dead Space Balance */}
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={slideUpReveal}
            className="group cursor-pointer lg:col-span-9 w-full relative"
          >
            {/* Main Picture Box */}
            <div className="w-full aspect-[16/9] bg-neutral-50 overflow-hidden relative border border-neutral-100">
              <motion.img 
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 1.6, ease: premiumEase }}
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80" 
                alt="Omnichannel Platform View" 
                className="w-full h-full object-cover grayscale contrast-125 transition-all duration-700"
              />
              <div className="absolute top-8 left-8">
                <span className="font-mono text-[10px] tracking-widest bg-black text-white px-3 py-1.5 uppercase font-bold">ED. 02</span>
              </div>
            </div>

            {/* Overlapping Absolute Title Card Layer */}
            <div className="lg:absolute lg:-bottom-24 lg:-left-12 bg-white p-8 lg:p-12 border border-black max-w-xl z-20 mt-6 lg:mt-0 shadow-sm transition-transform duration-500 group-hover:-translate-x-2">
              <div className="flex justify-between items-baseline mb-4">
                <span className="text-[10px] font-mono tracking-widest text-neutral-400 font-bold uppercase">SCALABILITY LAYER</span>
                <ArrowUpRight size={18} className="text-black group-hover:rotate-45 transition-transform duration-300" />
              </div>
              <h3 className="text-3xl font-black uppercase tracking-tighter text-black mb-3">
                OMNICHANNEL SCALER CORE
              </h3>
              <p className="text-xs text-neutral-500 font-serif italic leading-relaxed">
                High concurrency backend engine engineered with absolute zero infrastructure fault concessions.
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}