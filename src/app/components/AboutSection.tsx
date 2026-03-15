import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export function AboutSection() {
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
    <section ref={ref} id="about" className="relative w-full bg-[#060606] py-24 md:py-32">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">
            About
          </span>
          <h2 className="font-display text-4xl md:text-6xl uppercase mt-2 tracking-wider">
            skaiwater
          </h2>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <p className="font-serif-italic text-xl md:text-2xl lg:text-3xl leading-relaxed text-white/70">
            Nottingham-born, Los Angeles-based artist pushing the boundaries of
            rage, hypertrap, punk, and electronic music into something entirely
            new.
          </p>

          <div className="space-y-4 pt-4">
            <p className="font-mono text-sm text-white/40 leading-relaxed">
              Independent on GoodTalk after breaking from Capitol Records,
              skaiwater self-directs and self-mixes everything.{" "}
              <span className="font-serif-italic text-white/50">wonderful</span>{" "}
              is the defining statement — a double-disc wall of sound that
              bulldozes through electronic music, rap, punk, screamo, and R&B
              with cinematic fury.
            </p>
            <p className="font-mono text-sm text-white/40 leading-relaxed">
              The production is chaotic, futuristic, and abrasive. Features
              include Ti Steele, diamond*, Tezzus, and a production credit from
              North West on "blink twice" which samples Hatsune Miku.
            </p>
          </div>
        </motion.div>

        {/* Details grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-8 border-t border-white/[0.06]"
        >
          {[
            { label: "From", value: "Nottingham, UK" },
            { label: "Based", value: "Los Angeles, CA" },
            { label: "Label", value: "GoodTalk" },
            { label: "Dog", value: "Biggie" },
          ].map((item) => (
            <div key={item.label}>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/20 block mb-1">
                {item.label}
              </span>
              <span className="font-serif-italic text-base text-white/60">
                {item.value}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
