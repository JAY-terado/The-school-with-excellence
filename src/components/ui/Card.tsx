import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverGlow?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', hoverGlow = false, ...props }) => {
  return (
    <div
      className={`glass-card rounded-2xl p-6 ${
        hoverGlow
          ? 'hover:border-school-gold-500/30 hover:shadow-lg hover:shadow-school-gold-500/5 dark:hover:border-school-gold-500/20'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
