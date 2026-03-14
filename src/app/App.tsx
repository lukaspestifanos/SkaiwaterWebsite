import { HeroSection } from "./components/HeroSection";
import { MusicSection } from "./components/MusicSection";
import { TourSection } from "./components/TourSection";
import { MerchSection } from "./components/MerchSection";
import { FooterSection } from "./components/FooterSection";

export default function App() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Smooth scroll container */}
      <div className="overflow-x-hidden">
        <HeroSection />
        <MusicSection />
        <TourSection />
        <MerchSection />
        <FooterSection />
      </div>
    </div>
  );
}
