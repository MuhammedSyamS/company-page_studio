import React from 'react';
import { motion } from 'framer-motion';

export default function Services() {
  const revealUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.19, 1, 0.22, 1] } }
  };

  return (
    <section id="services" className="relative py-48 px-4 md:px-12 lg:px-20 max-w-[1700px] mx-auto border-t border-black">
      
      {/* Dynamic Header Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 mb-32">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={revealUp} className="lg:col-span-6">
          <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-[0.4em] font-bold block mb-2">// CAPABILITIES</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase text-black">CORE CORE PARAMETERS</h2>
        </motion.div>
      </div>

      {/* High Fashion Layout Grid: Separated only by raw thin lines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border-t border-b border-black">
        
        {/* Column 01 */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={revealUp}
          className="py-16 lg:pr-12 border-b lg:border-b-0 lg:border-r border-black flex flex-col justify-between min-h-[400px]"
        >
          <div>
            <span className="text-[10px] font-mono text-neutral-400 font-bold block mb-12">01 // VISUAL INTEGRITY</span>
            <h3 className="text-2xl font-black uppercase tracking-tighter text-black mb-6">Web Architecture</h3>
            <p className="text-sm text-neutral-500 font-serif italic leading-relaxed max-w-xs">Clean, ultra-minimal frontends engineered natively with no execution layouts faults.</p>
          </div>
          <span className="text-[10px] font-mono tracking-widest text-neutral-300 uppercase font-bold mt-12">[ FIXED CONFIG ]</span>
        </motion.div>

        {/* Column 02 */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={revealUp}
          className="py-16 lg:px-12 border-b lg:border-b-0 lg:border-r border-black flex flex-col justify-between min-h-[400px]"
        >
          <div>
            <span className="text-[10px] font-mono text-neutral-400 font-bold block mb-12">02 // PERFORMANCE</span>
            <h3 className="text-2xl font-black uppercase tracking-tighter text-black mb-6">Funnels</h3>
            <p className="text-sm text-neutral-500 font-serif italic leading-relaxed max-w-xs">High-conversion applications calibrated to optimize brand scale metrics seamlessly.</p>
          </div>
          <span className="text-[10px] font-mono tracking-widest text-neutral-300 uppercase font-bold mt-12">[ ZERO TOLERANCE ]</span>
        </motion.div>

        {/* Column 03 */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={revealUp}
          className="py-16 lg:pl-12 flex flex-col justify-between min-h-[400px]"
        >
          <div>
            <span className="text-[10px] font-mono text-neutral-400 font-bold block mb-12">03 // FLOW INFRASTRUCTURE</span>
            <h3 className="text-2xl font-black uppercase tracking-tighter text-black mb-6">Backend Integrity</h3>
            <p className="text-sm text-neutral-500 font-serif italic leading-relaxed max-w-xs">Highly scalable backends engineered directly for zero-crash parameters.</p>
          </div>
          <span className="text-[10px] font-mono tracking-widest text-neutral-300 uppercase font-bold mt-12">[ SCALABLE ASSET ]</span>
        </motion.div>

      </div>
    </section>
  );
}