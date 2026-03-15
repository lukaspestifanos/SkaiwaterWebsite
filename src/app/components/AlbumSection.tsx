import { motion } from "motion/react";
import { useRef, useState, useEffect } from "react";

export function AlbumSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="album"
      className="relative w-full bg-[#0a0a0a] py-24 md:py-32"
    >
      {/* Accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--red)]/30 to-transparent" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--red)]">
            New Album
          </span>
          <h2 className="font-display text-4xl md:text-6xl uppercase mt-2 tracking-wider">
            Listen Now
          </h2>
        </motion.div>

        {/* Streaming Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          {[
            { name: "Spotify", url: "https://open.spotify.com/album/7yhdlOFnwXi1RxKAZOeL8q" },
            { name: "Apple Music", url: "https://music.apple.com/us/album/wonderful/1876006672" },
            { name: "All Platforms", url: "https://skaiwater.ffm.to/wonderful" },
          ].map((platform) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-[0.15em] text-white/40 hover:text-[var(--foreground)] transition-colors red-line pb-1"
            >
              {platform.name}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
