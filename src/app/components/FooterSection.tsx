import { motion } from "motion/react";
import { Instagram, Twitter, Youtube } from "lucide-react";

export function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-[#0a0a0a] border-t border-white/10 py-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Logo */}
          <div>
            <h3
              className="text-6xl leading-none tracking-tighter font-black uppercase mb-6"
              style={{ 
                fontFamily: "'Playfair Display', serif",
                letterSpacing: '-0.05em'
              }}
            >
              SKAI
              <span className="block">WATER</span>
            </h3>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="text-white/40 uppercase tracking-[0.3em] text-xs font-bold mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Navigate
            </h4>
            <nav className="flex flex-col gap-3">
              {['Music', 'Tour', 'Merch', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-white text-lg uppercase tracking-wide hover:text-[#8B0000] transition-colors w-fit"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="text-white/40 uppercase tracking-[0.3em] text-xs font-bold mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Connect
            </h4>
            <div className="flex gap-4">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 border border-white/20 flex items-center justify-center hover:border-[#8B0000] hover:bg-[#8B0000] transition-colors group"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5 text-white" />
                </motion.a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="pt-8">
              <p className="text-white/60 text-sm mb-4"
                 style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                STAY UPDATED
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="EMAIL"
                  className="flex-1 bg-transparent border border-white/20 px-4 py-3 text-white placeholder:text-white/30 text-xs uppercase tracking-wider focus:outline-none focus:border-[#8B0000] transition-colors"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                />
                <button className="px-6 py-3 bg-[#8B0000] text-white uppercase tracking-wider text-xs font-bold hover:bg-[#6B0000] transition-colors"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-white/40 text-xs uppercase tracking-widest"
               style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            © {currentYear} SKAIWATER. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Contact'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/40 text-xs uppercase tracking-widest hover:text-white transition-colors"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
