import React from 'react';
import Spinner from './Spinner';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClick: () => void;
  isLoading: boolean;
  disabled: boolean;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ onClick, isLoading, disabled, children, variant = 'primary', className, ...props }) => {
  const baseClasses = "flex items-center justify-center font-semibold py-3 px-4 rounded-xl transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black";
  
  const primaryClasses = "bg-white hover:bg-neutral-200 text-black focus:ring-white";
  const secondaryClasses = "bg-neutral-800 hover:bg-neutral-700 text-neutral-200 focus:ring-neutral-700";
  
  const disabledClasses = "disabled:bg-neutral-900 disabled:text-neutral-600 disabled:cursor-not-allowed";

  const variantClasses = variant === 'primary' ? primaryClasses : secondaryClasses;

  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${baseClasses} ${variantClasses} ${disabledClasses} ${className}`}
      {...props}
    >
      {isLoading ? <Spinner /> : children}
    </button>
  );
};

export default Button;