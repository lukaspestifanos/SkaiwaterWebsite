import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface TourDate {
  date: string;
  city: string;
  venue: string;
  ticketUrl: string;
  cancelled?: boolean;
  festival?: boolean;
}

const TOUR_DATES: TourDate[] = [
  {
    date: "Mar 16",
    city: "Atlanta, GA",
    venue: "Center Stage (The Loft)",
    ticketUrl: "https://www.ticketmaster.com/event/0E00642EC1F48B1A",
  },
  {
    date: "Mar 17",
    city: "Orlando, FL",
    venue: "The Social",
    ticketUrl: "https://www.tkx.events/events/skaiwater--2026-03-17",
  },
  {
    date: "Mar 18",
    city: "Miami, FL",
    venue: "—",
    ticketUrl: "",
    cancelled: true,
  },
  {
    date: "Mar 19",
    city: "Charlotte, NC",
    venue: "The Bridge / Chasse Dance Studio",
    ticketUrl: "https://www.flite.city/e/skaiwater-live-in-charlotte-nc?t=you",
  },
  {
    date: "Mar 20",
    city: "Washington, D.C.",
    venue: "Union Stage",
    ticketUrl: "https://www.unionstagepresents.com/shows/skaiwater-20-mar",
  },
  {
    date: "Mar 21",
    city: "Philadelphia, PA",
    venue: "The Foundry",
    ticketUrl: "https://www.ticketmaster.com/event/0200642EAF10A846",
  },
  {
    date: "Mar 23",
    city: "New York, NY",
    venue: "Music Hall of Williamsburg",
    ticketUrl: "https://www.axs.com/events/1299570/skaiwater-tickets?skin=mhow",
  },
  {
    date: "Mar 24",
    city: "Boston, MA",
    venue: "Brighton Music Hall",
    ticketUrl: "https://www.ticketmaster.com/event/0100642EC04A4D26",
  },
  {
    date: "Mar 27",
    city: "Chicago, IL",
    venue: "Avondale Music Hall",
    ticketUrl: "https://wl.eventim.us/event/skaiwater/677732?afflky=AvondaleMusicHall",
  },
  {
    date: "Mar 28",
    city: "Chicago, IL",
    venue: "Avondale Music Hall (Night 2)",
    ticketUrl: "https://wl.eventim.us/event/skaiwater/679720?afflky=AvondaleMusicHall",
  },
  {
    date: "Mar 31",
    city: "San Francisco, CA",
    venue: "Brick and Mortar Music Hall",
    ticketUrl: "https://www.ticketweb.com/event/skaiwater-brick-and-mortar-music-hall-tickets/14086114",
  },
  {
    date: "Apr 2",
    city: "Los Angeles, CA",
    venue: "Roxy Theatre",
    ticketUrl: "https://www.axs.com/events/1295974/skaiwater-tickets",
  },
  {
    date: "May 10",
    city: "Orlando, FL",
    venue: "Rolling Loud (Camping World Stadium)",
    ticketUrl: "https://2026.rollingloud.com/tickets/",
    festival: true,
  },
  {
    date: "May 21",
    city: "London, UK",
    venue: "Live Nation venue",
    ticketUrl: "https://www.livenation.co.uk/skaiwater-tickets-adp1303206",
  },
  {
    date: "May 22",
    city: "Gdańsk, Poland",
    venue: "Road to Clout",
    ticketUrl: "https://goingapp.pl/wydarzenie/road-to-clout-skaiwater-atgdansk/gdansk-maj-2026",
  },
  {
    date: "Aug 29",
    city: "Toronto, ON",
    venue: "First Class Fest",
    ticketUrl: "https://www.ticketmaster.ca/first-class-fest-day-2-toronto-ontario-08-29-2026/event/1000637B85A73788",
    festival: true,
  },
];

function TourDateRow({ show, index }: { show: TourDate; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  if (show.cancelled) {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: -20 }}
        animate={visible ? { opacity: 0.35, x: 0 } : {}}
        transition={{ duration: 0.4, delay: index * 0.04 }}
        className="cancelled border-b border-white/[0.06] py-4 md:py-5 px-2 md:px-4"
      >
        <div className="flex items-center gap-4 md:gap-8">
          <span className="font-mono text-xs md:text-sm text-white/40 w-16 md:w-20 uppercase">
            {show.date}
          </span>
          <div className="flex-1 min-w-0">
            <span className="font-display text-sm md:text-base uppercase tracking-wide text-white/40">
              {show.city}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--red)]/60 border border-[var(--red)]/30 px-3 py-1">
            Cancelled
          </span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.a
      ref={ref}
      href={show.ticketUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: -20 }}
      animate={visible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="group block border-b border-white/[0.06] hover:bg-white/[0.03] transition-all cursor-pointer"
    >
      <div className="flex items-center gap-4 md:gap-8 py-4 md:py-5 px-2 md:px-4">
        {/* Date */}
        <span className="font-mono text-xs md:text-sm text-white/40 w-16 md:w-20 uppercase group-hover:text-white/60 transition-colors">
          {show.date}
        </span>

        {/* City & Venue */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col md:flex-row md:items-center md:gap-4">
            <span className="font-display text-sm md:text-base uppercase tracking-wide text-[var(--foreground)] group-hover:text-[var(--neon)] transition-colors">
              {show.city}
            </span>
            <span className="font-mono text-[10px] md:text-xs text-white/25 group-hover:text-white/40 transition-colors truncate">
              {show.venue}
            </span>
          </div>
        </div>

        {/* Festival badge */}
        {show.festival && (
          <span className="hidden md:inline font-mono text-[9px] uppercase tracking-wider text-[var(--purple)] border border-[var(--purple)]/30 px-2 py-0.5">
            Festival
          </span>
        )}

        {/* Ticket CTA */}
        <span className="font-mono text-[10px] md:text-xs uppercase tracking-wider text-[var(--neon)] border border-[var(--neon)]/40 px-3 md:px-4 py-1.5 md:py-2 group-hover:bg-[var(--neon)] group-hover:text-black transition-all cta-glow whitespace-nowrap">
          Tickets
        </span>
      </div>
    </motion.a>
  );
}

export function TourSection() {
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
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="tour" className="relative w-full bg-[#060606] py-24 md:py-32">
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--neon)]/20 to-transparent" />

      {/* Marquee banner */}
      <div className="overflow-hidden border-b border-white/[0.04] py-3 mb-16 md:mb-20">
        <div className="marquee-scroll flex whitespace-nowrap">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="font-display text-[10px] uppercase tracking-[0.4em] text-white/[0.06] mx-8">
              Wonderful Tour 2026 &mdash; Baby Osamaa &amp; Vialice &mdash;
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--neon)]/60">
            Wonderful Tour 2026
          </span>
          <h2
            className="font-display text-5xl md:text-7xl lg:text-8xl uppercase mt-2 tracking-wider glitch-hover"
            data-text="Tour"
          >
            Tour
          </h2>
          <p className="font-mono text-xs text-white/25 mt-3 uppercase tracking-wider">
            w/ Baby Osamaa &amp; Vialice
          </p>
        </motion.div>

        {/* Tour Dates List */}
        <div className="border-t border-white/[0.06]">
          {TOUR_DATES.map((show, i) => (
            <TourDateRow key={`${show.date}-${show.city}`} show={show} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
