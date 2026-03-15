import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Track {
  number: number;
  title: string;
  features?: string;
  spotifyId: string;
}

const DISC_1: Track[] = [
  { number: 1, title: "as above so below", features: "feat. Ti Steele", spotifyId: "49686zZMNnSmbxXeQNns99" },
  { number: 2, title: "star", spotifyId: "72Y2OP3xFzHgQhxmqcE5W4" },
  { number: 3, title: "iPhone 5", spotifyId: "0emzZo7oC5RvmTJTCgvLyS" },
  { number: 4, title: "one battle after another", spotifyId: "5aIG7IpiULQKUyU5Cw6r4N" },
  { number: 5, title: "nitty", spotifyId: "3hklMYs3sLjInLwdnpzepk" },
  { number: 6, title: "skins", spotifyId: "4GpN7cZc9ICo9lU1Be0eiB" },
  { number: 7, title: "zoot", features: "feat. diamond*", spotifyId: "51zOgSmoDX9us7SAIuzQFV" },
  { number: 8, title: "bodies bodies bodies", spotifyId: "7CPN62GpP56rML2fVjB0FZ" },
  { number: 9, title: "tool", spotifyId: "0DyG84ZEg24JkxA8L0Lleh" },
];

const DISC_2: Track[] = [
  { number: 10, title: "playa", spotifyId: "7bge8ju5LGStYIP6cxYOu7" },
  { number: 11, title: "let the house burn", spotifyId: "23jMINvgNO6jj9VqTziVkT" },
  { number: 12, title: "blink twice", spotifyId: "3rEZiPKoPetVTFNVz0CYYI" },
  { number: 13, title: "virgo", spotifyId: "6EWc7O05kY4atAUsPnvJ1S" },
  { number: 14, title: "dog", features: "feat. Tezzus", spotifyId: "1yhtdbnsHy0bB4XpXAI28X" },
  { number: 15, title: "a threesome", spotifyId: "3OJ9inE3SxtHvy4VocizHS" },
  { number: 16, title: "midsommar", features: "feat. Ti Steele", spotifyId: "0UBQxF8gbCiUUwJmUmjbYB" },
  { number: 17, title: "marilyn", spotifyId: "10A2e3O0Kpkdl6q44Xzfen" },
  { number: 18, title: "my zombie", spotifyId: "7bvu2VRxVLw5mfAeJLu7qC" },
];

function TrackRow({ track, index }: { track: Track; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.a
      ref={ref}
      href={`https://open.spotify.com/track/${track.spotifyId}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: -30 }}
      animate={visible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="track-row group block border-b border-white/[0.06] hover:bg-white/[0.03] transition-colors"
    >
      <div className="flex items-center gap-4 md:gap-6 py-3 md:py-4 px-2 md:px-4">
        {/* Track Number */}
        <span className="font-mono text-xs text-white/20 w-6 md:w-8 text-right tabular-nums">
          {String(track.number).padStart(2, "0")}
        </span>

        {/* Track Title */}
        <div className="flex-1 min-w-0">
          <span className="font-serif-italic text-lg md:text-xl text-[var(--foreground)] group-hover:text-[var(--red)] transition-colors">
            {track.title}
          </span>
          {track.features && (
            <span className="font-mono text-[10px] md:text-xs text-white/30 ml-2 md:ml-3">
              {track.features}
            </span>
          )}
        </div>

        {/* Hover arrow */}
        <span className="font-mono text-white/0 group-hover:text-[var(--red)] transition-colors text-sm">
          &rarr;
        </span>
      </div>
    </motion.a>
  );
}

export function TracklistSection() {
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
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="tracklist" className="relative w-full bg-[#0a0a0a] py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--purple)]">
            18 Tracks &middot; 42 Minutes
          </span>
          <h2
            className="font-display text-5xl md:text-7xl lg:text-8xl uppercase mt-2 tracking-wider glitch-hover"
            data-text="Tracklist"
          >
            Tracklist
          </h2>
        </motion.div>

        {/* Disc 1 */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">
              Disc 01
            </span>
            <div className="flex-1 h-[1px] bg-white/10" />
          </motion.div>

          {DISC_1.map((track, i) => (
            <TrackRow key={track.number} track={track} index={i} />
          ))}
        </div>

        {/* Disc 2 */}
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">
              Disc 02
            </span>
            <div className="flex-1 h-[1px] bg-white/10" />
          </motion.div>

          {DISC_2.map((track, i) => (
            <TrackRow key={track.number} track={track} index={i} />
          ))}
        </div>

        {/* Album info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 pt-8 border-t border-white/[0.06] flex flex-wrap gap-x-8 gap-y-2"
        >
          <span className="font-mono text-[10px] text-white/20 uppercase tracking-wider">
            Released Feb 20, 2026
          </span>
          <span className="font-mono text-[10px] text-white/20 uppercase tracking-wider">
            GoodTalk
          </span>
          <span className="font-mono text-[10px] text-white/20 uppercase tracking-wider">
            Self-directed &middot; Self-mixed
          </span>
        </motion.div>
      </div>
    </section>
  );
}
