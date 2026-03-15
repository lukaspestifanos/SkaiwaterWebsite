import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { CustomCursor } from "./components/CustomCursor";
import { SplashScreen } from "./components/SplashScreen";
import { BackgroundAudio } from "./components/BackgroundAudio";
import { HeroSection } from "./components/HeroSection";
import { AlbumSection } from "./components/AlbumSection";
import { TracklistSection } from "./components/TracklistSection";
import { TourSection } from "./components/TourSection";
import { MerchSection } from "./components/MerchSection";
import { FooterSection } from "./components/FooterSection";

export default function App() {
  const [entered, setEntered] = useState(false);

  const handleEnter = () => {
    setEntered(true);
  };

  if (!entered) {
    return (
      <>
        <CustomCursor />
        <SplashScreen onEnter={handleEnter} />
      </>
    );
  }

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-[var(--foreground)]">
      {/* Custom cursor */}
      <CustomCursor />

      {/* Background album audio */}
      <BackgroundAudio playing={entered} />

      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navigation />

      {/* Sections */}
      <main className="scanlines">
        <HeroSection />
        <TourSection />
        <TracklistSection />
        <AlbumSection />
        <MerchSection />
        <FooterSection />
      </main>
    </div>
  );
}
