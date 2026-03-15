import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";

const NAV_LINKS = [
  { label: "Tour", href: "#tour" },
  { label: "Tracklist", href: "#tracklist" },
  { label: "Album", href: "#album" },
  { label: "Merch", href: "#merch" },
];

export function Navigation() {
  const [hidden, setHidden] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const direction = y > lastY.current ? "down" : "up";
    if (direction === "down" && y > 100) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setPastHero(y > window.innerHeight * 0.5);
    lastY.current = y;
  });

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: 0 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-300 ${
          pastHero ? "bg-[#0a0a0a]/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-12 py-4">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-serif-italic text-xl md:text-2xl text-[var(--foreground)] hover:text-[var(--red)] transition-colors leading-none"
          >
            skaiwater
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="font-mono text-xs uppercase tracking-[0.2em] text-white/50 hover:text-[var(--foreground)] transition-colors red-line"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://skaiwater.com/collections/shop"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-[0.2em] px-4 py-2 border border-[var(--red)] text-[var(--red)] hover:bg-[var(--red)] hover:text-white transition-colors"
            >
              Store
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 w-7 relative z-[110]"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-[2px] bg-[var(--foreground)] transition-all duration-300 ${
                mobileOpen ? "rotate-45 translate-y-[5px]" : ""
              }`}
            />
            <span
              className={`block h-[2px] bg-[var(--foreground)] transition-all duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[2px] bg-[var(--foreground)] transition-all duration-300 ${
                mobileOpen ? "-rotate-45 -translate-y-[5px]" : ""
              }`}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={false}
        animate={mobileOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: "100%" }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed inset-0 z-[105] bg-[#0a0a0a] flex flex-col items-center justify-center gap-8 md:hidden"
        style={{ pointerEvents: mobileOpen ? "auto" : "none" }}
      >
        {NAV_LINKS.map((link, i) => (
          <motion.a
            key={link.href}
            href={link.href}
            onClick={(e) => handleClick(e, link.href)}
            initial={{ opacity: 0, y: 20 }}
            animate={mobileOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: mobileOpen ? i * 0.08 : 0, duration: 0.3 }}
            className="font-display text-4xl uppercase tracking-wider text-[var(--foreground)] hover:text-[var(--red)] transition-colors"
          >
            {link.label}
          </motion.a>
        ))}
        <motion.a
          href="https://skaiwater.com/collections/shop"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={mobileOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: mobileOpen ? NAV_LINKS.length * 0.08 : 0, duration: 0.3 }}
          className="font-mono text-sm uppercase tracking-[0.2em] px-8 py-3 border border-[var(--red)] text-[var(--red)] hover:bg-[var(--red)] hover:text-white transition-colors mt-4"
        >
          Store
        </motion.a>
      </motion.div>
    </>
  );
}
