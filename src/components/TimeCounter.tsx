import { useState, useEffect } from 'react';

interface TimeCounterProps {
  startDate: Date;
}

const TimeCounter = ({ startDate }: TimeCounterProps) => {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTime({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000); // Update every second
    
    return () => clearInterval(interval);
  }, [startDate]);

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 md:gap-4 text-2xl md:text-4xl font-light tracking-wider">
        <div className="flex flex-col items-center">
          <span className="text-foreground tabular-nums">{time.days}</span>
          <span className="text-xs md:text-sm text-muted-foreground uppercase tracking-widest mt-1">dias</span>
        </div>
        <span className="text-primary/60">•</span>
        <div className="flex flex-col items-center">
          <span className="text-foreground tabular-nums">{String(time.hours).padStart(2, '0')}</span>
          <span className="text-xs md:text-sm text-muted-foreground uppercase tracking-widest mt-1">horas</span>
        </div>
        <span className="text-primary/60">•</span>
        <div className="flex flex-col items-center">
          <span className="text-foreground tabular-nums">{String(time.minutes).padStart(2, '0')}</span>
          <span className="text-xs md:text-sm text-muted-foreground uppercase tracking-widest mt-1">minutos</span>
        </div>
        <span className="text-primary/60">•</span>
        <div className="flex flex-col items-center">
          <span className="text-foreground tabular-nums">{String(time.seconds).padStart(2, '0')}</span>
          <span className="text-xs md:text-sm text-muted-foreground uppercase tracking-widest mt-1">segundos</span>
        </div>
      </div>
    </div>
  );
};

export default TimeCounter;
