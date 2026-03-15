import { motion } from "motion/react";

const SOCIALS = [
  { name: "Twitter", url: "https://x.com/skaiwater" },
  { name: "Instagram", url: "https://www.instagram.com/skaiwater/" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UCZxgPjumh54720DVBt06IWQ" },
  { name: "Spotify", url: "https://open.spotify.com/artist/4wDaLhTMxmRDOp9W3rMzz5" },
  { name: "Apple Music", url: "https://music.apple.com/us/artist/skaiwater/1434993301" },
  { name: "Store", url: "https://skaiwater.com" },
];

export function FooterSection() {
  return (
    <footer className="relative w-full bg-[#0a0a0a] border-t border-white/[0.06] py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        {/* Big text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-16"
        >
          <h2
            className="font-serif-italic text-5xl md:text-7xl lg:text-8xl text-white/[0.06] leading-none select-none"
          >
            wonderful
          </h2>
        </motion.div>

        {/* Social Links */}
        <div className="flex flex-wrap gap-x-6 gap-y-3 mb-12">
          {SOCIALS.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-[0.15em] text-white/30 hover:text-[var(--foreground)] transition-colors red-line pb-1"
            >
              {social.name}
            </a>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <span className="font-mono text-[10px] text-white/15 uppercase tracking-wider">
            &copy; 2026 GoodTalk
          </span>
          <span className="font-mono text-[10px] text-white/15 uppercase tracking-wider">
            skaiwater.com
          </span>
        </div>
      </div>
    </footer>
  );
}
