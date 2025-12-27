import { useState, useEffect } from 'react';
import SpotifyEmbed from '@/components/SpotifyEmbed';
import PromiseModal from '@/components/PromiseModal';
import fotoNos from '@/assets/family.jpeg';

// Componente de partículas sutis
const FloatingParticles = () => {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 20,
    duration: 25 + Math.random() * 15,
    size: 2 + Math.random() * 3,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-primary/10"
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
          <p className="text-base md:text-lg text-foreground/70 tracking-[0.3em] uppercase mb-6 font-medium">
            Uma surpresa especial
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-semibold tracking-tight mb-4 text-white italic">
            Para Fernanda e Ronaldo
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 font-script tracking-wide mb-2">
            De Nathan, com gratidão
          </p>
          <div className="h-px w-24 mx-auto my-8 bg-secondary/50" />
          <p className="text-xl md:text-2xl text-foreground/70 font-light tracking-wide max-w-md mx-auto leading-relaxed italic">
            Meus queridos sogros...<br />
            <span className="text-secondary font-display font-medium not-italic">Vocês são muito especiais para mim.</span>
          </p>
        </div>

        {/* Nossa Foto */}
        <div className={`w-full mt-20 transition-all duration-1000 delay-300 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-md mx-auto">
            <div className="ios-card rounded-3xl p-2 overflow-hidden">
              <img 
                src={fotoNos} 
                alt="Família" 
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </div>
          <p className="text-center text-xl text-foreground/60 mt-10 tracking-wide font-display italic">
            Nossa família
          </p>
        </div>
      </section>

      {/* Spotify Section */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-base uppercase tracking-[0.3em] text-secondary font-medium mb-3">
              Nossa música
            </p>
            <p className="text-2xl text-foreground font-display font-medium italic">
              Para vocês curtirem
            </p>
          </div>
          <div className="ios-card rounded-2xl p-5">
            <SpotifyEmbed />
          </div>
        </div>
      </section>

      {/* Impact Quote Section */}
      <section className="py-32 px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="h-px w-16 mx-auto mb-10 bg-primary/40" />
          <blockquote className="text-4xl md:text-5xl lg:text-6xl font-display font-medium leading-relaxed text-foreground italic">
            "Vocês são os melhores sogros que eu poderia ter!"
          </blockquote>
          <div className="h-px w-16 mx-auto mt-10 bg-secondary/40" />
          <p className="text-2xl text-foreground/60 mt-8 font-script tracking-wide">
            Sou muito grato por tudo
          </p>
        </div>
      </section>

      {/* CTA Button Section */}
      <section className="py-20 px-6 flex justify-center relative z-10">
        <button
          onClick={() => setIsModalOpen(true)}
          className="group relative px-12 py-6 bg-primary hover:bg-primary/90 text-white font-display font-medium tracking-wide text-xl rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_hsl(350_80%_55%/0.4)] hover:scale-[1.02] active:scale-[0.98] italic"
        >
          <span className="relative z-10">
            Ler minha mensagem
          </span>
        </button>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 text-center border-t border-border/20 relative z-10">
        <p className="text-xl text-foreground/70 tracking-[0.15em] uppercase font-display font-medium">
          Com carinho
        </p>
        <p className="text-2xl text-foreground/50 mt-4 font-script">
          Feliz Natal e Ano Novo!
        </p>
        <div className="h-px w-12 mx-auto my-6 bg-secondary/40" />
        <p className="text-lg text-foreground/40 font-display italic tracking-wide">
          De Nathan para Fernanda e Ronaldo
        </p>
      </footer>

      {/* Promise Modal */}
      <PromiseModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Index;
