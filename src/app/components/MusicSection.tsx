import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Play } from "lucide-react";

export function MusicSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.1]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.3]);

  return (
    <section ref={ref} className="relative min-h-screen w-full bg-[#0a0a0a] py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Album Art */}
          <motion.div
            style={{ scale: imageScale, opacity: imageOpacity }}
            className="relative aspect-square"
          >
            <img
              src="https://images.unsplash.com/photo-1659117675918-69ec794c64f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZCUyMHBsYXllciUyMGRhcmt8ZW58MXx8fHwxNzczNDUzNzc5fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Latest Release"
              className="w-full h-full object-cover grayscale"
            />
            
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity cursor-pointer group">
              <div className="w-20 h-20 rounded-full bg-[#8B0000] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </div>
            </div>

            {/* Border accent */}
            <div className="absolute -inset-4 border border-[#8B0000]/20 pointer-events-none" />
          </motion.div>

          {/* Right: Info */}
          <motion.div
            style={{ y: titleY, opacity: titleOpacity }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <div className="text-[#8B0000] uppercase tracking-[0.3em] text-xs font-bold"
                   style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Latest Release
              </div>
              
              <h2
                className="text-8xl lg:text-9xl leading-none tracking-tighter font-black uppercase"
                style={{ 
                  fontFamily: "'Playfair Display', serif",
                  letterSpacing: '-0.05em'
                }}
              >
                MILES
                <span className="block text-[#8B0000]">AWAY</span>
              </h2>

              <div className="text-white/60 text-lg tracking-wide space-y-2"
                   style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <p>OUT NOW</p>
                <p className="text-sm">12 TRACKS / 2024</p>
              </div>
            </div>

            {/* Track List */}
            <div className="space-y-1 pt-8 border-t border-white/10">
              {[
                { num: '01', title: 'INTRO', duration: '1:23' },
                { num: '02', title: 'MILES AWAY', duration: '3:45' },
                { num: '03', title: 'NO SLEEP', duration: '2:58' },
                { num: '04', title: 'UNDERGROUND', duration: '3:12' },
                { num: '05', title: 'RUNAWAY', duration: '4:01' },
              ].map((track, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-6 py-3 px-4 hover:bg-white/5 transition-colors cursor-pointer group"
                >
                  <span className="text-white/40 text-xs font-mono w-8">{track.num}</span>
                  <span className="flex-1 text-white uppercase tracking-wider text-sm group-hover:text-[#8B0000] transition-colors"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {track.title}
                  </span>
                  <span className="text-white/40 text-xs font-mono">{track.duration}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex gap-4 pt-4">
              <button className="px-8 py-4 bg-[#8B0000] text-white uppercase tracking-wider text-sm font-bold hover:bg-[#6B0000] transition-colors"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Stream Now
              </button>
              <button className="px-8 py-4 border border-white/20 text-white uppercase tracking-wider text-sm font-bold hover:bg-white/5 transition-colors"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Buy Vinyl
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
