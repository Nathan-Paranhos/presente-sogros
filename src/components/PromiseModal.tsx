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
          Para Você, Cinderela
        </h2>

        {/* Promise Text */}
        <div className="space-y-6 text-center text-foreground/80 leading-relaxed">
          <p className="text-secondary font-script text-3xl">
            É Cinderela,
          </p>
          
          <p className="font-light">
            Quem diria que a gente ia chegar nesse ponto em que estamos, namorando...
          </p>
          
          <p className="bg-primary/10 rounded-2xl p-5 border border-primary/20 font-light">
            Saiba que você foi a melhor coisa que me aconteceu esse ano, espero passar todos os outros anos que virão ao seu lado.
          </p>
          
          <p className="font-light">
            Você é uma garota Zika e eu sempre falo isso, além de te amar, eu te admiro muito, a sua personalidade, o seu carisma, a sua beleza e lógico que esses olhos.
          </p>
          
          <p className="bg-secondary/10 rounded-2xl p-5 border border-secondary/20 font-light">
            Quero ver você feliz e te proporcionar os <span className="text-primary font-display font-semibold italic">melhores momentos</span> e as melhores coisas.
          </p>
          
          <div className="pt-8">
            <div className="h-px w-20 mx-auto mb-6 bg-primary/50 rounded-full" />
            <p className="text-primary font-script text-3xl">
              Te amo coisa linda
            </p>
          </div>
        </div>

        {/* Decorative bottom */}
        <div className="mt-10 text-center">
          <div className="h-px w-16 mx-auto mb-4 bg-secondary/30" />
          <p className="text-sm text-muted-foreground/60 font-display italic">
            Com amor, Khaua
          </p>
        </div>
      </div>
    </div>
  );
};

export default PromiseModal;
