import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  return (
    <motion.section
      ref={ref}
      style={{ opacity }}
      className="relative h-screen w-full overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background Image */}
      <motion.div
        style={{ scale }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1633892510872-cc887db2b63d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYXBwZXIlMjBwb3J0cmFpdCUyMGJsYWNrJTIwd2hpdGUlMjBkcmFtYXRpY3xlbnwxfHx8fDE3NzM1Mjg5NDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="skaiwater"
          className="h-full w-full object-cover grayscale contrast-125 brightness-75"
        />
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/40 to-[#0a0a0a]" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-[20vw] leading-[0.85] tracking-tighter font-black uppercase"
            style={{ 
              fontFamily: "'Playfair Display', serif",
              textShadow: '4px 4px 0px rgba(0,0,0,0.5)',
              letterSpacing: '-0.05em'
            }}
          >
            SKAI
            <span className="block">WATER</span>
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-8 text-white/60 uppercase tracking-[0.3em] text-sm"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            UK Rapper
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2 text-white/40 uppercase text-xs tracking-widest">
          <span>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-white/40"
          />
        </div>
      </motion.div>
    </motion.section>
  );
}
