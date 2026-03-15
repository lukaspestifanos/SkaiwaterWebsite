import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const ALBUM_COVER = "https://i.scdn.co/image/ab67616d0000b273fbb8593b09f728f33827ed47";
const ALBUM_COVER_FALLBACK = "https://skaiwater.com/cdn/shop/files/1_3de57f34-5843-48c4-a14e-904319480a9f.jpg?v=1771465916&width=2000";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative w-full overflow-hidden bg-[#0a0a0a]"
    >
      {/* Album cover — full width, natural aspect ratio, end to end */}
      <motion.div style={{ y: bgY }} className="relative w-full">
        <img
          src={ALBUM_COVER}
          alt="wonderful album cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = ALBUM_COVER_FALLBACK;
          }}
          className="w-full h-auto block"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-[3] bg-gradient-to-t from-[#0a0a0a] to-transparent" />

      {/* Content overlaid on the cover */}
      <motion.div
        style={{ opacity, y: titleY }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6"
      >
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="glitch-text font-serif-italic text-7xl md:text-9xl lg:text-[10rem] tracking-tight leading-[0.9]"
            data-text="wonderful"
          >
            wonderful
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.3em" }}
            transition={{ duration: 1, delay: 1 }}
            className="font-mono text-xs md:text-sm uppercase text-white/50"
          >
            skaiwater
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="font-mono text-[10px] uppercase text-white/30 tracking-[0.2em]"
          >
            18 tracks &middot; out now
          </motion.p>

          {/* Stream CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.8 }}
            className="flex items-center justify-center gap-4 pt-6"
          >
            <a
              href="https://open.spotify.com/album/7yhdlOFnwXi1RxKAZOeL8q"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-wider px-6 py-3 bg-[var(--red)] text-black hover:bg-[var(--red-dark)] transition-colors"
            >
              Stream Now
            </a>
            <a
              href="https://skaiwater.ffm.to/wonderful"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-wider px-6 py-3 border border-white/30 text-white/70 hover:border-white/60 hover:text-white transition-colors"
            >
              All Platforms
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/25">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-gradient-to-b from-white/30 to-transparent"
        />
      </motion.div>
    </section>
  );
}
