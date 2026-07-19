export default function Hero() {
  return (
    <section className="h-screen w-full flex flex-col justify-end px-6 md:px-24 pb-24">
      <h1 className="text-[15vw] leading-[0.8] font-black uppercase tracking-tighter text-black">
        Slook<br />Studio
      </h1>
      
      {/* Subtle indicator for the editorial content below */}
      <div className="mt-12 flex items-center gap-4">
        <div className="h-[1px] w-12 bg-black"></div>
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400">
          Scroll for archive
        </span>
      </div>
    </section>
  );
}