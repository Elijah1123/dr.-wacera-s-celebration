import { useEffect, useRef } from "react";
import { GraduationCap, Stethoscope, BookOpen, Heart, Star } from "lucide-react";

const achievements = [
  {
    icon: GraduationCap,
    title: "Completed Medical Degree",
    description: "Years of dedication and hard work",
  },
  {
    icon: Stethoscope,
    title: "Registered Medical Practitioner",
    description: "Licensed to practice medicine",
  },
  {
    icon: BookOpen,
    title: "Completed Clinical Internship",
    description: "Hands-on experience in healthcare",
  },
  {
    icon: Heart,
    title: "Committed to Saving Lives",
    description: "A calling to serve humanity",
  },
  {
    icon: Star,
    title: "A Role Model to Many",
    description: "Inspiring the next generation",
  },
];

const AchievementsSection = () => {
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
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll(".scroll-fade-in");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-hero relative overflow-hidden">
      {/* Background sparkles */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gold rounded-full animate-sparkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl md:text-5xl font-playfair font-bold text-center mb-4 text-background">
          Achievements & <span className="text-gradient-gold">Milestones</span>
        </h2>
        <p className="text-background/80 text-center mb-12 font-poppins">
          Celebrating excellence every step of the way
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="scroll-fade-in group"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="bg-background/10 backdrop-blur-sm border border-gold/30 rounded-xl p-6 h-full transition-all duration-300 hover:bg-background/20 hover:border-gold hover:shadow-gold hover:-translate-y-2">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gold/20 rounded-full flex items-center justify-center group-hover:bg-gold/30 transition-colors">
                    <achievement.icon className="w-7 h-7 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-playfair font-semibold text-background mb-1">
                      {achievement.title}
                    </h3>
                    <p className="text-background/70 text-sm font-poppins">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
