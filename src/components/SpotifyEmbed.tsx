import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SpotifyEmbed = () => {
  const tracks = [
    '2NnSYdNhqye00il4nRB4tj', // Nocaute - Jorge & Mateus
    '44pllb9f5QwcrD2kKc0gS0', // Que Sorte A Nossa - Matheus & Kauan
    '1de5qtvROLxLtMAQrmZjev', // De Janeiro a Janeiro - Roberta Campos, Nando Reis
    '5w50Ywn17sXpDFDhe0Sxtw', // A Cera - O Surto
    '3nI0piSOxAik2RCpHGloB7', // Só Os Loucos Sabem - Charlie Brown Jr.
    '3KK3nLgrRdycpnYxPDVfMV', // Fica - ANAVITÓRIA, Matheus & Kauan
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToNext = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % tracks.length);
    setTimeout(() => setIsTransitioning(false), 400);
  }, [tracks.length, isTransitioning]);

  const goToPrev = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setTimeout(() => setIsTransitioning(false), 400);
  }, [tracks.length, isTransitioning]);

  // Auto-advance every 30 seconds
  useEffect(() => {
    const interval = setInterval(goToNext, 30000);
    return () => clearInterval(interval);
  }, [goToNext]);

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Track Counter */}
      <p className="text-center text-xs text-muted-foreground mb-3">
        {currentIndex + 1} / {tracks.length}
      </p>

      {/* Carousel Container */}
      <div className="relative">
        {/* Navigation Arrows */}
        <button
          onClick={goToPrev}
          className="absolute -left-10 md:-left-12 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/50 backdrop-blur-sm border border-border/30 text-foreground/80 hover:text-foreground hover:bg-background/70 transition-all duration-300 z-10"
          aria-label="Música anterior"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={goToNext}
          className="absolute -right-10 md:-right-12 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/50 backdrop-blur-sm border border-border/30 text-foreground/80 hover:text-foreground hover:bg-background/70 transition-all duration-300 z-10"
          aria-label="Próxima música"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Spotify Embed */}
        <div className="overflow-hidden rounded-xl">
          {tracks.map((trackId, index) => (
            <div
              key={trackId}
              className={`transition-all duration-500 ${
                index === currentIndex
                  ? 'opacity-100 h-auto'
                  : 'opacity-0 h-0 overflow-hidden'
              }`}
            >
              <iframe
                style={{ borderRadius: '12px' }}
                src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`}
                width="100%"
                height="152"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title={`Spotify Track ${trackId}`}
                className="opacity-90 hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-4">
        {tracks.map((trackId, index) => (
          <button
            key={trackId}
            onClick={() => {
              if (!isTransitioning) {
                setIsTransitioning(true);
                setCurrentIndex(index);
                setTimeout(() => setIsTransitioning(false), 400);
              }
            }}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              index === currentIndex
                ? 'w-6 bg-primary'
                : 'w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50'
            }`}
            aria-label={`Ir para música ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default SpotifyEmbed;
