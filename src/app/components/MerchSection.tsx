import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface MerchItem {
  name: string;
  price: string;
  url: string;
  image: string;
}

const MERCH_ITEMS: MerchItem[] = [
  {
    name: "wonderful bundle",
    price: "$111.00",
    url: "https://skaiwater.com/products/wonderful-bundle",
    image: "https://skaiwater.com/cdn/shop/files/bundle.jpg?v=1771543997&width=600",
  },
  {
    name: "wonderful vinyl",
    price: "$55.00",
    url: "https://skaiwater.com/products/wonderful-vinyl",
    image: "https://skaiwater.com/cdn/shop/files/1_3de57f34-5843-48c4-a14e-904319480a9f.jpg?v=1771465916&width=600",
  },
  {
    name: "signed wonderful poster",
    price: "$33.00",
    url: "https://skaiwater.com/products/signed-poster",
    image: "https://skaiwater.com/cdn/shop/files/1_9d9487a1-a093-447c-8e75-8696fe21ba0d.jpg?v=1771349774&width=600",
  },
  {
    name: "prayer t shirt",
    price: "$44.00",
    url: "https://skaiwater.com/products/prayer-t-shirt",
    image: "https://skaiwater.com/cdn/shop/files/black-tee-front.jpg?v=1771354655&width=600",
  },
];

export function MerchSection() {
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
    <section ref={ref} id="merch" className="relative w-full bg-[#0a0a0a] py-24 md:py-32">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--purple)]/20 to-transparent" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--purple)]">
            Official Store
          </span>
          <h2
            className="font-display text-5xl md:text-7xl lg:text-8xl uppercase mt-2 tracking-wider glitch-hover"
            data-text="Merch"
          >
            Merch
          </h2>
        </motion.div>

        {/* Merch Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {MERCH_ITEMS.map((item, i) => (
            <motion.a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="group block"
            >
              {/* Product Image */}
              <div className="aspect-square bg-white/[0.04] border border-white/[0.06] group-hover:border-[var(--red)]/40 transition-all duration-500 relative overflow-hidden mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[var(--red)]/0 group-hover:bg-[var(--red)]/10 transition-all duration-500 flex items-center justify-center">
                  <span className="font-mono text-xs uppercase tracking-wider text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    View Item &rarr;
                  </span>
                </div>
              </div>

              {/* Info */}
              <h3 className="font-mono text-xs uppercase tracking-wider text-white/60 group-hover:text-[var(--foreground)] transition-colors">
                {item.name}
              </h3>
              <span className="font-mono text-xs text-white/30 mt-1 block">
                {item.price}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Shop All */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 md:mt-16 text-center"
        >
          <a
            href="https://skaiwater.com/collections/shop"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-mono text-xs uppercase tracking-wider px-8 py-3 border border-white/20 text-white/60 hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
          >
            Shop All &rarr;
          </a>
        </motion.div>
      </div>
    </section>
  );
}
