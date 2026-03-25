import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export const Logo: React.FC<LogoProps> = ({ className = "", variant = 'dark' }) => {
  // Determine text colors based on variant
  // variant='dark' -> usually on light background -> dark text
  // variant='light' -> usually on dark background -> light text
  
  const primaryColorClass = variant === 'light' ? 'animate-logo-color-light' : 'animate-logo-color-dark';
  
  return (
    <div className={`flex items-center gap-1 font-display font-black tracking-tighter select-none ${className}`}>
      <span className={`text-4xl md:text-5xl transition-colors duration-300 ${primaryColorClass}`}>
        COPA
      </span>
      <span className="text-4xl md:text-5xl text-yellow-500 inline-block animate-logo-pop">
        FIG
      </span>
      <div className={`h-3 w-3 rounded-full bg-green-600 mt-3 animate-pulse ${variant === 'light' ? 'shadow-[0_0_10px_rgba(34,197,94,0.8)]' : ''}`}></div>
    </div>
  );
};
