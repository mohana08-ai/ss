import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-[#1e293b] rounded-xl shadow-lg border border-slate-700 overflow-hidden relative ${className}`}>
      {children}
    </div>
  );
};

export default Card;