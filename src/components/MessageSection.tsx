import { useEffect, useRef } from "react";
import { Heart } from "lucide-react";

const MessageSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = sectionRef.current?.querySelectorAll(".scroll-fade-in");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-lavender/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="scroll-fade-in">
            <Heart className="w-12 h-12 text-gold mx-auto mb-6" />
          </div>

          <h2 className="scroll-fade-in text-3xl md:text-4xl font-playfair font-bold mb-8 text-foreground">
            A Message of <span className="text-gradient-gold">Celebration</span>
          </h2>

          <div className="scroll-fade-in space-y-6 text-lg md:text-xl text-muted-foreground font-poppins leading-relaxed">
            <p>
              The world welcomes <span className="text-gold font-semibold">Dr. Helen Wacera</span> — a symbol of dedication, resilience, and excellence.
            </p>
            <p>
              Your journey has inspired many, and your future as a healer will inspire even more.
            </p>
            <p className="text-foreground font-medium">
              Congratulations on becoming a professional Doctor.
            </p>
          </div>

          {/* Heartbeat line */}
          <div className="scroll-fade-in mt-12 flex justify-center items-center gap-2">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
            <svg
              viewBox="0 0 100 30"
              className="w-32 h-8 animate-heartbeat"
              fill="none"
              stroke="hsl(43 74% 49%)"
              strokeWidth="2"
            >
              <path d="M0,15 L20,15 L25,5 L30,25 L35,10 L40,20 L45,15 L100,15" />
            </svg>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessageSection;
