import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageCarouselProps {
  images: string[];
}

const ImageCarousel = ({ images }: ImageCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToNext = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [images.length, isTransitioning]);

  const goToPrev = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [images.length, isTransitioning]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(goToNext, 4000);
    return () => clearInterval(interval);
  }, [isPaused, goToNext]);

  return (
    <div 
      className="relative w-full max-w-2xl mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Main Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-3xl ios-card p-1">
        <div className="relative w-full h-full rounded-[22px] overflow-hidden">
          {images.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                index === currentIndex 
                  ? 'opacity-100 scale-100' 
                  : 'opacity-0 scale-105'
              }`}
            >
              <img
                src={image}
                alt={`Momento ${index + 1}`}
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
          ))}
          
          {/* Photo counter badge - iOS style */}
          <div className="absolute top-4 right-4 ios-blur px-4 py-1.5 rounded-full text-xs font-medium text-foreground/90">
            {currentIndex + 1} / {images.length}
          </div>
        </div>
      </div>

      {/* Navigation Arrows - iOS style */}
      <button
        onClick={goToPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full ios-blur text-foreground/80 hover:text-foreground hover:scale-110 active:scale-95 transition-all duration-200"
        aria-label="Imagem anterior"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full ios-blur text-foreground/80 hover:text-foreground hover:scale-110 active:scale-95 transition-all duration-200"
        aria-label="Próxima imagem"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots Indicator - iOS style */}
      <div className="flex justify-center gap-2 mt-6">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isTransitioning) {
                setIsTransitioning(true);
                setCurrentIndex(index);
                setTimeout(() => setIsTransitioning(false), 600);
              }
            }}
            className={`rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'w-7 h-2 bg-gradient-to-r from-primary to-secondary' 
                : 'w-2 h-2 bg-foreground/20 hover:bg-foreground/40'
            }`}
            aria-label={`Ir para imagem ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
