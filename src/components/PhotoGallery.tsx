import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import helenMain from "@/assets/helen-main.jpg";
import helenFamily from "@/assets/helen-family.jpg";
import helenProfessional from "@/assets/helen-professional.jpg";
import helenCake from "@/assets/helen-cake.jpg";

const photos = [
  { src: helenMain, alt: "Dr. Helen Wacera in graduation attire" },
  { src: helenFamily, alt: "Dr. Helen with family" },
  { src: helenProfessional, alt: "Dr. Helen in professional attire" },
  { src: helenCake, alt: "Celebration cake" },
];

const PhotoGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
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
    <section ref={sectionRef} className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-playfair font-bold text-center mb-4 text-foreground">
          Memories of Her <span className="text-gradient-gold">Journey</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 font-poppins">
          Capturing precious moments along the way
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="scroll-fade-in group relative aspect-[3/4] overflow-hidden rounded-xl cursor-pointer shadow-elegant"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedPhoto(photo.src)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold rounded-xl transition-all duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-background opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-sm font-poppins">{photo.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-navy/95 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="absolute top-4 right-4 text-background hover:text-gold transition-colors"
            onClick={() => setSelectedPhoto(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedPhoto}
            alt="Full size view"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default PhotoGallery;
