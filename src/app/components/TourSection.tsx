import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

export function TourSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100]);

  const tourDates = [
    { date: "MAR 15", venue: "FABRIC", city: "LONDON", status: "SOLD OUT" },
    { date: "MAR 18", venue: "WAREHOUSE PROJECT", city: "MANCHESTER", status: "ON SALE" },
    { date: "MAR 22", venue: "SWG3", city: "GLASGOW", status: "ON SALE" },
    { date: "MAR 25", venue: "MOTION", city: "BRISTOL", status: "FEW LEFT" },
    { date: "MAR 29", venue: "PRINTWORKS", city: "LONDON", status: "ON SALE" },
    { date: "APR 02", venue: "TERMINAL V", city: "EDINBURGH", status: "ON SALE" },
  ];

  return (
    <section ref={ref} className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1766650577075-043920e4d990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjB1bmRlcmdyb3VuZCUyMG11c2ljfGVufDF8fHx8MTc3MzUyODk0NHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Tour"
          className="h-[120%] w-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-[#0a0a0a]/90" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 min-h-screen py-32"
      >
        <div className="container mx-auto px-6">
          {/* Section Header */}
          <div className="mb-20">
            <div className="text-[#8B0000] uppercase tracking-[0.3em] text-xs font-bold mb-6"
                 style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              2024 Tour
            </div>
            <h2
              className="text-8xl lg:text-[12rem] leading-none tracking-tighter font-black uppercase"
              style={{ 
                fontFamily: "'Playfair Display', serif",
                letterSpacing: '-0.05em'
              }}
            >
              LIVE
            </h2>
          </div>

          {/* Tour Dates */}
          <div className="max-w-6xl">
            {tourDates.map((show, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="group border-t border-white/10 hover:bg-white/5 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-8 py-8 px-6">
                  {/* Date */}
                  <div className="w-24 text-white font-mono text-lg">
                    {show.date}
                  </div>

                  {/* Venue & City */}
                  <div className="flex-1 space-y-1">
                    <div className="text-white text-2xl font-bold uppercase tracking-wide group-hover:text-[#8B0000] transition-colors"
                         style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {show.venue}
                    </div>
                    <div className="text-white/60 text-sm uppercase tracking-widest"
                         style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {show.city}
                    </div>
                  </div>

                  {/* Status */}
                  <div className={`px-6 py-2 text-xs font-bold uppercase tracking-widest ${
                    show.status === 'SOLD OUT' 
                      ? 'bg-[#8B0000] text-white' 
                      : show.status === 'FEW LEFT'
                      ? 'bg-white/10 text-[#8B0000] border border-[#8B0000]'
                      : 'bg-white/10 text-white'
                  }`}
                       style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {show.status}
                  </div>

                  {/* Arrow */}
                  <ArrowRight className="w-6 h-6 text-white/40 group-hover:text-[#8B0000] group-hover:translate-x-2 transition-all" />
                </div>
              </motion.div>
            ))}

            {/* Bottom border */}
            <div className="border-t border-white/10" />
          </div>

          {/* Newsletter CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-20 max-w-2xl"
          >
            <div className="text-white/80 uppercase tracking-wider text-sm mb-4"
                 style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Get notified of new dates
            </div>
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="YOUR EMAIL"
                className="flex-1 bg-transparent border border-white/20 px-6 py-4 text-white placeholder:text-white/30 uppercase tracking-wider text-sm focus:outline-none focus:border-[#8B0000] transition-colors"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              />
              <button className="px-8 py-4 bg-[#8B0000] text-white uppercase tracking-wider text-sm font-bold hover:bg-[#6B0000] transition-colors"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
