import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ShoppingBag } from "lucide-react";

export function MerchSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const merchItems = [
    {
      name: "MILES AWAY TEE",
      price: "£35",
      image: "https://images.unsplash.com/photo-1628302321078-b08b62f61c92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwY2xvdGhpbmclMjB1cmJhbnxlbnwxfHx8fDE3NzM1Mjg5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tag: "NEW"
    },
    {
      name: "LOGO HOODIE",
      price: "£65",
      image: "https://images.unsplash.com/photo-1628302321078-b08b62f61c92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwY2xvdGhpbmclMjB1cmJhbnxlbnwxfHx8fDE3NzM1Mjg5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tag: "BESTSELLER"
    },
    {
      name: "TOUR 2024 LS",
      price: "£45",
      image: "https://images.unsplash.com/photo-1628302321078-b08b62f61c92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwY2xvdGhpbmclMjB1cmJhbnxlbnwxfHx8fDE3NzM1Mjg5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tag: "LIMITED"
    },
  ];

  return (
    <section ref={ref} className="relative min-h-screen w-full bg-[#0a0a0a] py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="mb-20"
        >
          <div className="text-[#8B0000] uppercase tracking-[0.3em] text-xs font-bold mb-6"
               style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Official Merchandise
          </div>
          <h2
            className="text-8xl lg:text-[12rem] leading-none tracking-tighter font-black uppercase"
            style={{ 
              fontFamily: "'Playfair Display', serif",
              letterSpacing: '-0.05em'
            }}
          >
            MERCH
          </h2>
        </motion.div>

        {/* Merch Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl">
          {merchItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true, margin: "-100px" }}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-square mb-6 overflow-hidden bg-white/5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#8B0000]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex items-center gap-3 text-white">
                    <ShoppingBag className="w-6 h-6" />
                    <span className="uppercase tracking-wider text-sm font-bold"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      Add to Cart
                    </span>
                  </div>
                </div>

                {/* Tag */}
                {item.tag && (
                  <div className="absolute top-4 right-4 px-4 py-2 bg-[#8B0000] text-white text-xs font-bold uppercase tracking-widest"
                       style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {item.tag}
                  </div>
                )}

                {/* Border accent */}
                <div className="absolute -inset-2 border border-white/10 group-hover:border-[#8B0000] transition-colors pointer-events-none" />
              </div>

              {/* Info */}
              <div className="space-y-2">
                <h3 className="text-white text-xl font-bold uppercase tracking-wide group-hover:text-[#8B0000] transition-colors"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {item.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm font-mono">{item.price}</span>
                  <span className="text-white/40 text-xs uppercase tracking-wider"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    S / M / L / XL
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Shop All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <button className="px-12 py-5 bg-white text-[#0a0a0a] uppercase tracking-wider text-sm font-bold hover:bg-[#8B0000] hover:text-white transition-colors"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Shop All Merch
          </button>
        </motion.div>

        {/* Featured Quote */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-32 max-w-4xl mx-auto"
        >
          <div className="border-l-4 border-[#8B0000] pl-8 py-8">
            <blockquote className="text-4xl lg:text-5xl leading-tight font-bold text-white/90 italic mb-6"
                        style={{ fontFamily: "'Playfair Display', serif" }}>
              "Music is the weapon. Style is the statement."
            </blockquote>
            <div className="text-white/60 uppercase tracking-[0.3em] text-xs"
                 style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              — SKAIWATER
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
