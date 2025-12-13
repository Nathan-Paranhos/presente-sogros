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
    >
      {/* Backdrop with blur */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md animate-fade-in-slow" />
      
      {/* Modal Content */}
      <div 
        className="relative z-10 w-full max-w-lg bg-card/90 backdrop-blur-xl border border-border/30 rounded-2xl p-8 md:p-10 shadow-elegant animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-light text-center mb-8 tracking-wide text-glow">
          Minha Promessa
        </h2>

        {/* Promise Text */}
        <div className="space-y-6 text-center text-foreground/90 leading-relaxed font-light">
          <p>
            Eu prometo escolher você,<br />
            mesmo quando o dia for difícil,<br />
            mesmo quando o mundo for barulho.
          </p>
          
          <p>
            Prometo cuidar da nossa conexão<br />
            como quem cuida do que não pode perder.
          </p>
          
          <p>
            Você não é só parte da minha vida.<br />
            Você é o ponto onde tudo faz sentido.
          </p>
          
          <p className="pt-4 text-primary/90">
            Hoje, nas nossas Bodas de Conexão,<br />
            eu reafirmo:<br />
            <span className="text-lg font-normal">é você. Sempre foi.</span>
          </p>
        </div>

        {/* Decorative line */}
        <div className="line-divider mt-8" />
      </div>
    </div>
  );
};

export default PromiseModal;
