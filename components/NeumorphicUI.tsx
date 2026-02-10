
import React from 'react';

interface Props {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<Props> = ({ children, className = "" }) => (
  <div className={`neu-flat rounded-3xl p-6 ${className}`}>
    {children}
  </div>
);

export const Inset: React.FC<Props> = ({ children, className = "" }) => (
  <div className={`neu-inset rounded-2xl p-4 ${className}`}>
    {children}
  </div>
);

export const Button: React.FC<Props> = ({ children, className = "", onClick }) => (
  <button 
    onClick={onClick}
    className={`neu-button rounded-full px-6 py-3 font-medium text-gray-600 hover:text-gray-800 ${className}`}
  >
    {children}
  </button>
);

export const CircleButton: React.FC<Props> = ({ children, className = "", onClick }) => (
  <button 
    onClick={onClick}
    className={`neu-button rounded-full w-14 h-14 flex items-center justify-center text-gray-600 ${className}`}
  >
    {children}
  </button>
);
