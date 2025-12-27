import { useEffect } from 'react';
import { X } from 'lucide-react';

interface PromiseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PromiseModal = ({ isOpen, onClose }: PromiseModalProps) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      {/* Backdrop with blur */}
      <div className="absolute inset-0 bg-background/95 backdrop-blur-md" />
      
      {/* Modal Content */}
      <div 
        className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto ios-card rounded-3xl p-8 md:p-10"
        onClick={(e) => e.stopPropagation()}
        role="document"
      >
        {/* Decorative top bar - iOS style */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-foreground/20" />
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-foreground/10 text-muted-foreground hover:text-foreground hover:bg-foreground/20 transition-all duration-300"
          aria-label="Fechar"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-display font-semibold text-center mb-10 tracking-tight text-primary pt-4 italic">
          Para Vocês, Meus Sogros
        </h2>

        {/* Promise Text */}
        <div className="space-y-6 text-center text-foreground/80 leading-relaxed">
          <p className="text-secondary font-script text-3xl">
            Olá!
          </p>
          
          <p className="font-light">
            Eu sei que este presente é simples, mas quero que saibam o quanto sou grato por me acolherem em suas vidas. Graças a vocês, ganhei uma nova família e me sinto verdadeiramente acolhido.
          </p>
          
          <p className="bg-primary/10 rounded-2xl p-5 border border-primary/20 font-light">
            Agradeço à Isa e a vocês por me permitirem estar ao lado dela, e sou imensamente grato por tê-la em minha vida. Ela mudou completamente meus objetivos e metas, e ela é muito especial para mim. <span className="text-primary font-display font-semibold italic">Eu a amo profundamente.</span>
          </p>
          
          <p className="font-light">
            Também quero agradecer a vocês por toda a liberdade e confiança que me deram para namorar a Isa. O carinho e o respeito que sempre demonstraram fazem toda a diferença, e eu reconheço cada gesto e cada dedicação.
          </p>
          
          <p className="bg-secondary/10 rounded-2xl p-5 border border-secondary/20 font-light">
            Em um futuro próximo, eu e a Isa vamos <span className="text-primary font-display font-semibold italic">retribuir todo esse carinho e apoio.</span>
          </p>
          
          <p className="font-light">
            Sou muito grato por tudo, e o modo como vocês me receberam desde o início, sempre com paciência e carinho, significa muito para mim.
          </p>
          
          <div className="pt-8">
            <div className="h-px w-20 mx-auto mb-6 bg-primary/50 rounded-full" />
            <p className="text-primary font-script text-3xl">
              Que Deus continue abençoando a vida de todos nós imensamente. ❤️
            </p>
          </div>
        </div>

        {/* Decorative bottom */}
        <div className="mt-10 text-center">
          <div className="h-px w-16 mx-auto mb-4 bg-secondary/30" />
          <p className="text-sm text-muted-foreground/60 font-display italic">
            Com carinho e gratidão, Nathan
          </p>
        </div>
      </div>
    </div>
  );
};

export default PromiseModal;
