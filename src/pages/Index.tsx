import { useState, useEffect } from 'react';
import ImageCarousel from '@/components/ImageCarousel';
import TimeCounter from '@/components/TimeCounter';
import SpotifyEmbed from '@/components/SpotifyEmbed';
import PromiseModal from '@/components/PromiseModal';
import foto1 from '@/assets/foto1.jpeg';
import foto2 from '@/assets/foto2.jpeg';
import foto3 from '@/assets/foto3.jpeg';
import foto4 from '@/assets/foto4.jpeg';
import foto5 from '@/assets/foto5.jpeg';
import foto6 from '@/assets/foto6.jpeg';
import foto7 from '@/assets/foto7.jpeg';
import foto8 from '@/assets/foto8.jpeg';
import foto9 from '@/assets/foto9.jpeg';
import foto10 from '@/assets/foto10.jpeg';

// Componente de partículas sutis
const FloatingParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 15,
    duration: 20 + Math.random() * 10,
    size: 2 + Math.random() * 4,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-primary/20"
          style={{
            left: `${particle.left}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `floatHeart ${particle.duration}s linear infinite`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

const Index = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);
  
  // Data de início do namoro - 28 de Novembro de 2025
  const startDate = new Date('2025-11-28');
  
  const carouselImages = [foto1, foto2, foto3, foto4, foto5, foto6, foto7, foto8, foto9, foto10];

  useEffect(() => {
    setShowContent(true);
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden relative">
      {/* Subtle Floating Particles */}
      <FloatingParticles />
      
      {/* Gradient Overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none z-0" />

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative z-10">
        {/* Title */}
        <div className={`text-center transition-all duration-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-sm md:text-base text-foreground/70 tracking-[0.3em] uppercase mb-6 font-medium">
            Uma surpresa especial
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-semibold tracking-tight mb-4 text-primary italic">
            Para Yasmin
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 font-script tracking-wide mb-2">
            De Khaua, com amor
          </p>
          <div className="h-px w-24 mx-auto my-8 bg-secondary/50" />
          <p className="text-lg md:text-xl text-foreground/70 font-light tracking-wide max-w-md mx-auto leading-relaxed italic">
            É Cinderela, quem diria...<br />
            <span className="text-secondary font-display font-medium not-italic">Você foi a melhor coisa que me aconteceu.</span>
          </p>
        </div>

        {/* Carousel */}
        <div className={`w-full mt-20 transition-all duration-1000 delay-300 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <ImageCarousel images={carouselImages} />
          <p className="text-center text-lg text-foreground/60 mt-10 tracking-wide font-display italic">
            Nossas memórias
          </p>
        </div>
      </section>

      {/* Spotify Section */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-secondary font-medium mb-3">
              Nossa playlist
            </p>
            <p className="text-xl text-foreground font-display font-medium italic">
              A trilha sonora do nosso amor
            </p>
          </div>
          <div className="ios-card rounded-2xl p-5">
            <SpotifyEmbed />
          </div>
        </div>
      </section>

      {/* Counter Section */}
      <section className="py-24 px-6 relative z-10">
        <div className="text-center mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-primary font-medium mb-3">
            Nosso tempo
          </p>
          <p className="text-2xl text-foreground font-display font-medium italic">
            Juntos há
          </p>
        </div>
        <TimeCounter startDate={startDate} />
        <p className="text-center text-lg text-foreground/60 mt-10 font-script text-2xl">
          E quero passar todos os anos ao seu lado...
        </p>
      </section>

      {/* Impact Quote Section */}
      <section className="py-32 px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="h-px w-16 mx-auto mb-10 bg-primary/40" />
          <blockquote className="text-3xl md:text-4xl lg:text-5xl font-display font-medium leading-relaxed text-foreground italic">
            "Você é uma garota Zika!"
          </blockquote>
          <div className="h-px w-16 mx-auto mt-10 bg-secondary/40" />
          <p className="text-xl text-foreground/60 mt-8 font-script tracking-wide">
            Além de te amar, eu te admiro muito
          </p>
        </div>
      </section>

      {/* CTA Button Section */}
      <section className="py-20 px-6 flex justify-center relative z-10">
        <button
          onClick={() => setIsModalOpen(true)}
          className="group relative px-10 py-5 bg-primary hover:bg-primary/90 text-white font-display font-medium tracking-wide text-lg rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_hsl(350_80%_55%/0.4)] hover:scale-[1.02] active:scale-[0.98] italic"
        >
          <span className="relative z-10">
            Ler minha mensagem
          </span>
        </button>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 text-center border-t border-border/20 relative z-10">
        <p className="text-lg text-foreground/70 tracking-[0.15em] uppercase font-display font-medium">
          Namorando
        </p>
        <p className="text-xl text-foreground/50 mt-4 font-script">
          Te amo coisa linda
        </p>
        <div className="h-px w-12 mx-auto my-6 bg-secondary/40" />
        <p className="text-base text-foreground/40 font-display italic tracking-wide">
          De Khaua para Yasmin
        </p>
      </footer>

      {/* Promise Modal */}
      <PromiseModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Index;
