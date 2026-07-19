import { motion } from 'framer-motion';

export default function EditorialGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 w-full border-b border-black">
      
      {/* Text Block */}
      <motion.div 
        whileHover={{ backgroundColor: "#000" }}
        className="bg-[#1a1a1a] p-16 md:p-24 flex flex-col justify-center border-r border-black"
      >
        <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-[0.2em] mb-8 font-bold">
          // BRAND PHILOSOPHY
        </span>
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6">Vision.</h2>
        <p className="text-lg opacity-60 font-serif italic max-w-sm">
          Minimalist e-commerce architecture engineered for high-growth digital brands.
        </p>
      </motion.div>

      {/* Image Block */}
      <div className="h-[400px] md:h-auto bg-neutral-100 overflow-hidden">
        {/* Replace with your image */}
        <motion.img 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8 }}
          src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97" 
          alt="Vision" 
          className="w-full h-full object-cover"
        />
      </div>
      
    </div>
  );
}