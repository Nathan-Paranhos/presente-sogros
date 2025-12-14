import { useState } from 'react';
import ImageCarousel from '@/components/ImageCarousel';
import TimeCounter from '@/components/TimeCounter';
import SpotifyEmbed from '@/components/SpotifyEmbed';
import PromiseModal from '@/components/PromiseModal';
import foto1 from '@/assets/WhatsApp Image 2025-12-13 at 20.21.16.jpeg';
import foto2 from '@/assets/WhatsApp Image 2025-12-13 at 20.21.16 (1).jpeg';
import foto3 from '@/assets/WhatsApp Image 2025-12-13 at 20.21.16 (2).jpeg';
import foto4 from '@/assets/WhatsApp Image 2025-12-13 at 20.21.17 (1).jpeg';

const Index = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Data de início do relacionamento - 26 de novembro de 2024
  const startDate = new Date('2024-11-26');
  
  const carouselImages = [foto1, foto2, foto3, foto4];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
        {/* Title */}
        <div className="text-center fade-in-up">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-[0.3em] uppercase text-foreground mb-4">
            Bodas de Conexão
          </h1>
          <p className="text-sm md:text-base text-muted-foreground font-light tracking-wider mb-6">
            Não foi o tempo.<br />
            Foi a ligação.
          </p>
          <div className="line-divider" />
        </div>

        {/* Carousel */}
        <div className="w-full mt-16 fade-in-up delay-200">
          <ImageCarousel images={carouselImages} />
          <p className="text-center text-sm text-muted-foreground mt-8 tracking-wide font-light">
            Momentos que nos conectam.
          </p>
        </div>
      </section>

      {/* Spotify Section */}
      <section className="py-20 px-6 fade-in-up delay-300">
        <p className="text-center text-sm uppercase tracking-[0.2em] text-muted-foreground mb-8 font-light">
          A trilha da nossa conexão
        </p>
        <SpotifyEmbed />
      </section>

      {/* Counter Section */}
      <section className="py-20 px-6 fade-in-up delay-400">
        <p className="text-center text-sm uppercase tracking-[0.2em] text-muted-foreground mb-8 font-light">
          Conectados há
        </p>
        <TimeCounter startDate={startDate} />
        <p className="text-center text-sm text-muted-foreground mt-8 font-light italic">
          E ainda parece o começo.
        </p>
      </section>

      {/* Impact Quote Section */}
      <section className="py-24 px-6">
        <blockquote className="text-xl md:text-2xl lg:text-3xl text-center font-light leading-relaxed max-w-3xl mx-auto text-glow animate-pulse-glow">
          "Entre bilhões de sinais, eu encontrei o seu."
        </blockquote>
      </section>

      {/* CTA Button Section */}
      <section className="py-20 px-6 flex justify-center">
        <button
          onClick={() => setIsModalOpen(true)}
          className="group relative px-10 py-4 bg-primary text-primary-foreground font-light tracking-wider uppercase text-sm rounded-full overflow-hidden transition-all duration-500 hover:shadow-glow hover:scale-105"
        >
          <span className="relative z-10">Ler minha promessa</span>
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </button>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 text-center border-t border-border/20">
        <p className="text-xs text-muted-foreground tracking-widest uppercase">
          06 • Bodas de Conexão
        </p>
        <p className="text-xs text-muted-foreground/60 mt-2 tracking-wide">
          Criado exclusivamente para Isabelle
        </p>
      </footer>

      {/* Promise Modal */}
      <PromiseModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Index;
