import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="relative py-64 px-4 md:px-12 lg:px-20 max-w-[1700px] mx-auto border-t border-black">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Editorial Text Action Call */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
          className="lg:col-span-7 space-y-12"
        >
          <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-[0.4em] font-bold block">// CONTACT INTAKE</span>
          <h2 className="text-5xl sm:text-7xl xl:text-8xl font-black tracking-tighter uppercase leading-[0.85] text-black">
            LET'S SHAPE <br />THE STRUCTURE.
          </h2>
          <p className="text-lg text-neutral-600 font-serif italic max-w-md leading-relaxed">
            Ready to transition your interface metrics to premium parameters? Let's connect.
          </p>
          <div>
            <button className="border-b-2 border-black text-black pb-3 text-sm font-mono tracking-widest uppercase hover:text-neutral-400 hover:border-neutral-400 transition-all duration-300 font-bold rounded-none cursor-pointer">
              ESTABLISH CONNECTION INTAKE →
            </button>
          </div>
        </motion.div>

        {/* Abstract Architectural Balance Frame (Absolute Right) */}
        <div className="lg:col-span-5 w-full aspect-[4/3] overflow-hidden bg-neutral-100">
          <img 
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80" 
            alt="Brutalist Architecture Shape Line" 
            className="w-full h-full object-cover grayscale contrast-125 brightness-90"
          />
        </div>

      </div>
    </section>
  );
}