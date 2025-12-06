import HeroSection from "@/components/HeroSection";
import PhotoGallery from "@/components/PhotoGallery";
import MessageSection from "@/components/MessageSection";
import AchievementsSection from "@/components/AchievementsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <PhotoGallery />
      <MessageSection />
      <AchievementsSection />
      <Footer />
    </main>
  );
};

export default Index;
