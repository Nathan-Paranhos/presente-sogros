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
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md animate-fade-in-slow" />
      
      {/* Modal Content */}
      <div 
        className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-card/90 backdrop-blur-xl border border-border/30 rounded-2xl p-8 md:p-10 shadow-elegant animate-scale-in"
        onClick={(e) => e.stopPropagation()}
        role="document"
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
          <p className="text-primary/90 font-normal">
            Minha pequena,
          </p>
          
          <p>
            Hoje eu te faço uma promessa.
          </p>
          
          <p>
            Prometo estar ao seu lado nos dias em que o mundo parecer leve e também naqueles em que tudo parecer pesado demais. Prometo ser abrigo quando você precisar descansar e força quando você achar que não tem mais nenhuma.
          </p>
          
          <p>
            Prometo te amar de forma constante, não como algo passageiro, mas como uma lei fundamental do universo, daquelas que não mudam, não quebram e não falham. Mesmo que o tempo passe, que tudo ao nosso redor se transforme, o que sinto por você continuará estável, como uma constante absoluta.
          </p>
          
          <p>
            Se um dia a lógica falhar, eu ainda estarei aqui. Se a razão não souber explicar, eu vou sentir por nós dois. Nem mesmo a ciência, com toda a sua precisão, consegue prever o futuro, mas eu posso prometer que, em qualquer cenário possível, em qualquer linha do tempo, a minha escolha sempre será você.
          </p>
          
          <p>
            Prometo cuidar do seu coração como quem cuida de algo raro e precioso. Prometo respeitar seus sonhos, caminhar ao seu lado e nunca medir esforços quando se tratar de nós.
          </p>
          
          <p>
            Porque assim como o amor que sinto por você não pode ser calculado, essa promessa também não tem prazo de validade.
          </p>
          
          <p>
            Eu prometo te amar hoje, amanhã e em todos os sempre que existirem.
          </p>
          
          <p className="pt-4 text-primary/90 font-normal">
            Minha pequena, essa é a minha promessa. 💖
          </p>
        </div>

        {/* Decorative line */}
        <div className="line-divider mt-8" />
      </div>
    </div>
  );
};

export default PromiseModal;
