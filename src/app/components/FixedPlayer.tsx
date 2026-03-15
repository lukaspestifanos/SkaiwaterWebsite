import { motion } from "motion/react";
import { useState } from "react";

export function FixedPlayer() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.6 }}
      className="fixed bottom-4 left-4 z-50 w-[300px] max-w-[calc(100vw-2rem)]"
    >
      <button
        onClick={() => setDismissed(true)}
        className="absolute -top-2 -right-2 w-5 h-5 bg-[#0a0a0a] border border-white/10 text-white/40 hover:text-white/80 text-xs flex items-center justify-center z-10 cursor-pointer"
        aria-label="Close player"
      >
        &times;
      </button>
      <iframe
        src="https://open.spotify.com/embed/album/7yhdlOFnwXi1RxKAZOeL8q?utm_source=generator&theme=0"
        width="100%"
        height="80"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        title="wonderful by skaiwater on Spotify"
        style={{ borderRadius: 0 }}
      />
    </motion.div>
  );
}
