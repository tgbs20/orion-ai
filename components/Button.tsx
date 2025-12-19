import React from 'react';
import { ChevronRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  withIcon?: boolean;
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  withIcon = false,
  className = '',
  href,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-200 rounded-lg py-4 px-8 text-lg transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer no-underline";
  
  const variants = {
    primary: "bg-orion-accent hover:bg-orion-accentHover text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] border border-transparent",
    secondary: "bg-white text-orion-black hover:bg-gray-100",
    outline: "border border-orion-muted/30 hover:border-orion-accent hover:text-orion-accent text-orion-muted bg-transparent",
  };

  const widthStyle = fullWidth ? "w-full" : "w-auto";
  const classes = `${baseStyles} ${variants[variant]} ${widthStyle} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
        {withIcon && <ChevronRight className="ml-2 w-5 h-5" />}
      </a>
    );
  }

  return (
    <button 
      className={classes}
      {...props}
    >
      {children}
      {withIcon && <ChevronRight className="ml-2 w-5 h-5" />}
    </button>
  );
};