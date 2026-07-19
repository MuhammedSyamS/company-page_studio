export default function Footer() {
  return (
    <footer className="border-t border-black py-16 px-6 md:px-24 z-10 relative bg-white">
      <div className="flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-black gap-6 uppercase tracking-widest font-bold">
        {/* Brand Match */}
        <div className="opacity-60">© 2026 SLOOK STUDIO.</div>
        
        {/* The "Zero-Gap" ethos */}
        <div className="flex items-center gap-12">
          <span className="opacity-40 hover:opacity-100 transition-opacity cursor-pointer">Twitter/X</span>
          <span className="opacity-40 hover:opacity-100 transition-opacity cursor-pointer">Instagram</span>
          <span className="opacity-60">[ ZERO CRASH PARAMETERS ]</span>
        </div>
      </div>
    </footer>
  );
}