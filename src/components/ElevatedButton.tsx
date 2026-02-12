import React from "react";

interface ElevatedButtonProps {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void | Promise<void>;
  children: React.ReactNode;
  className?: string; // Extra Tailwind classes
  color?: string; // Background color
  textColor?: string; // Text color
  padding?: string; // e.g., "px-4 py-2"
  rounded?: string; // e.g., "rounded-lg"
  prefixIcon?: React.ReactNode; // Optional icon before text
  suffixIcon?: React.ReactNode; // Optional icon after text
  disabled?: boolean;
}

export default function ElevatedButton({
  onClick,
  children,
  className = "",
  color = "bg-blue-600",
  textColor = "text-white",
  padding = "px-4 py-2",
  rounded = "rounded-lg",
  prefixIcon,
  suffixIcon,
  disabled = false,
}: ElevatedButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${color} ${textColor} ${padding} ${rounded} 
        flex items-center justify-center gap-2 
        font-medium shadow-md hover:shadow-lg 
        transition-shadow duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {prefixIcon && <span className="flex items-center">{prefixIcon}</span>}
      <span>{children}</span>
      {suffixIcon && <span className="flex items-center">{suffixIcon}</span>}
    </button>
  );
}
