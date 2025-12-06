import { useState } from "react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { Share2, Copy, Check, Sparkles } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import helenMain from "@/assets/helen-main.jpg";

const HeroSection = () => {
  const [isCopied, setIsCopied] = useState(false);
  const [isGlowing, setIsGlowing] = useState(false);

  const triggerConfetti = () => {
    setIsGlowing(true);
    
    // Multiple confetti bursts
    const duration = 3000;
    const end = Date.now() + duration;

    const colors = ["#D4AF37", "#FFD700", "#C8A2C8", "#FFFFFF"];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();

    // Center burst
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: colors,
    });

    setTimeout(() => setIsGlowing(false), 3000);
  };

  const handleShare = async () => {
    const shareData = {
      title: "Congratulations Dr. Helen Wacera!",
      text: "Celebrating Dr. Helen Wacera's graduation - now a professional Doctor!",
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      // Fallback - show share options
      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareData.text + " " + shareData.url)}`;
      window.open(whatsappUrl, "_blank");
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      toast({
        title: "Link Copied!",
        description: "Share the celebration with everyone!",
      });
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  return (
    <section className={`relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero transition-all duration-500 ${isGlowing ? "animate-pulse-glow" : ""}`}>
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gold rounded-full animate-sparkle opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy/20 to-navy/50" />

      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        {/* Profile Image */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-gold shadow-gold animate-float">
              <img
                src={helenMain}
                alt="Dr. Helen Wacera"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-gold rounded-full p-3 shadow-lg">
              <Sparkles className="w-6 h-6 text-navy" />
            </div>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold mb-6 animate-fade-in-up">
          <span className="text-background">Congratulations,</span>
          <br />
          <span className="text-gradient-gold">Dr. Helen Wacera!</span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-background/90 font-poppins font-light mb-12 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Celebrating your incredible journey to becoming a professional Doctor
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <Button
            variant="celebrate"
            size="xl"
            onClick={triggerConfetti}
            className="group"
          >
            <Sparkles className="w-5 h-5 group-hover:animate-spin" />
            Celebrate
          </Button>

          <Button
            variant="hero"
            size="lg"
            onClick={handleShare}
          >
            <Share2 className="w-5 h-5" />
            Share With Friends
          </Button>

          <Button
            variant="hero"
            size="lg"
            onClick={handleCopyLink}
          >
            {isCopied ? (
              <Check className="w-5 h-5" />
            ) : (
              <Copy className="w-5 h-5" />
            )}
            {isCopied ? "Copied!" : "Copy Link"}
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-background/50 flex justify-center pt-2">
          <div className="w-1 h-3 bg-gold rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
