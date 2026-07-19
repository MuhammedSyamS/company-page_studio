import React from 'react';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-neutral-100 bg-white/80 backdrop-blur-xl px-6 md:px-16 py-6 flex justify-between items-center">
      <div className="text-lg font-black tracking-tighter uppercase text-black">
        HIGHP <span className="text-[10px] font-mono border border-black px-1.5 py-0.5 tracking-normal font-normal">STUDIO</span>
      </div>
      <nav className="hidden md:flex space-x-12 text-[11px] font-bold tracking-widest uppercase text-neutral-400">
        <a href="#work" className="hover:text-black transition-colors duration-300">Work</a>
        <a href="#services" className="hover:text-black transition-colors duration-300">Expertise</a>
        <a href="#contact" className="hover:text-black transition-colors duration-300">Contact</a>
      </nav>
    </header>
  );
}