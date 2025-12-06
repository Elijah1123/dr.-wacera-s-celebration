import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 bg-navy text-background/80">
      <div className="container mx-auto px-4 text-center">
        <p className="flex items-center justify-center gap-2 font-poppins">
          Made with <Heart className="w-4 h-4 text-gold fill-gold" /> for Dr. Helen Wacera
        </p>
        <p className="mt-2 text-sm text-background/60">
          © 2025 Celebration Page
        </p>
      </div>
    </footer>
  );
};

export default Footer;
