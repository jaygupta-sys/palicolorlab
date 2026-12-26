import { HeroSection } from "@/components/HeroSection";
import { ClientsSection } from "@/components/ClientsSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { StudioSection } from "@/components/StudioSection";
import { NumbersSection } from "@/components/NumbersSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { RealVsAiSection } from "@/components/RealVsAiSection";
import { FounderSection } from "@/components/FounderSection";
import { FooterSection } from "@/components/FooterSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ClientsSection />
      <ReviewsSection />
      <StudioSection />
      <NumbersSection />
      <PortfolioSection />
      <RealVsAiSection />
      <FounderSection />
      <FooterSection />
    </main>
  );
}
