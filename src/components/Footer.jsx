import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 py-16 px-6 md:px-16 z-10 relative bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-neutral-400 gap-6 uppercase tracking-widest font-bold">
        <div>© 2026 HIGHP STUDIO. INTEGRITY DRIVEN.</div>
        <div className="flex space-x-8">
          <span>ZERO CRASH PARAMETERS</span>
        </div>
      </div>
    </footer>
  );
}