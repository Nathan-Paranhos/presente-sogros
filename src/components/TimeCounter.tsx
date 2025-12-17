import { useState, useEffect } from 'react';

interface TimeCounterProps {
  startDate: Date;
}

const TimeCounter = ({ startDate }: TimeCounterProps) => {
  const [time, setTime] = useState({ 
    years: 0, 
    months: 0, 
    days: 0, 
    hours: 0, 
    minutes: 0, 
    seconds: 0 
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();
      
      // Calcular anos, meses e dias
      let years = now.getFullYear() - startDate.getFullYear();
      let months = now.getMonth() - startDate.getMonth();
      let days = now.getDate() - startDate.getDate();
      
      if (days < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
      }
      
      if (months < 0) {
        years--;
        months += 12;
      }
      
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTime({ years, months, days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    
    return () => clearInterval(interval);
  }, [startDate]);

  const TimeBlock = ({ value, label }: { value: number | string; label: string }) => (
    <div className="flex flex-col items-center px-2 md:px-4">
      <span className="text-3xl md:text-5xl lg:text-6xl font-display font-semibold tabular-nums text-foreground">
        {typeof value === 'number' ? String(value).padStart(2, '0') : value}
      </span>
      <span className="text-[10px] md:text-xs text-muted-foreground/60 uppercase tracking-[0.15em] mt-2 font-display">
        {label}
      </span>
    </div>
  );

  const Separator = () => (
    <div className="text-muted-foreground/30 text-xl md:text-2xl font-light mx-1">:</div>
  );

  return (
    <div className="text-center">
      <div className="inline-flex items-center justify-center flex-wrap gap-y-4 ios-card rounded-3xl px-6 py-8 md:px-10 md:py-10">
        <TimeBlock value={time.years} label="anos" />
        <Separator />
        <TimeBlock value={time.months} label="meses" />
        <Separator />
        <TimeBlock value={time.days} label="dias" />
        <Separator />
        <TimeBlock value={time.hours} label="horas" />
        <Separator />
        <TimeBlock value={time.minutes} label="min" />
        <Separator />
        <TimeBlock value={time.seconds} label="seg" />
      </div>
    </div>
  );
};

export default TimeCounter;
