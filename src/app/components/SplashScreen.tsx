import { motion } from "motion/react";

const ALBUM_COVER = "https://i.scdn.co/image/ab67616d0000b273fbb8593b09f728f33827ed47";
const ALBUM_COVER_FALLBACK = "https://skaiwater.com/cdn/shop/files/1_3de57f34-5843-48c4-a14e-904319480a9f.jpg?v=1771465916&width=2000";

interface SplashScreenProps {
  onEnter: () => void;
}

export function SplashScreen({ onEnter }: SplashScreenProps) {
  return (
    <div className="fixed inset-0 z-[200] bg-[#0a0a0a] flex items-center justify-center">
      {/* Background image — subtle */}
      <img
        src={ALBUM_COVER}
        alt=""
        onError={(e) => {
          (e.target as HTMLImageElement).src = ALBUM_COVER_FALLBACK;
        }}
        className="absolute inset-0 w-full h-full object-cover opacity-[0.08] blur-[20px]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-col items-center text-center px-6"
      >
        <h1 className="font-serif-italic text-5xl md:text-7xl tracking-tight mb-2">
          wonderful
        </h1>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/30 mb-12">
          skaiwater
        </p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          onClick={onEnter}
          className="font-mono text-sm uppercase tracking-[0.3em] text-[var(--red)] border border-[var(--red)]/40 px-10 py-4 hover:bg-[var(--red)] hover:text-black transition-colors cursor-pointer"
        >
          Enter
        </motion.button>

      </motion.div>
    </div>
  );
}
