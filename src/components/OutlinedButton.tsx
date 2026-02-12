import React from "react";

interface OutlinedButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  className?: string; // Extra Tailwind classes
  borderColor?: string; // Border color
  textColor?: string; // Text color
  padding?: string; // e.g., "px-4 py-2"
  rounded?: string; // e.g., "rounded-lg"
  prefixIcon?: React.ReactNode; // Optional icon before text
  suffixIcon?: React.ReactNode; // Optional icon after text
  disabled?: boolean;
  hoverBg?: string; // Optional hover background
}

export default function OutlinedButton({
  onClick,
  children,
  className = "w-full",
  borderColor = "border-[#1F144D0F]",
  textColor = "text-[##1F144D]",
  padding = "px-4 py-2",
  rounded = "rounded-lg",
  prefixIcon,
  suffixIcon,
  disabled = false,
  hoverBg = "hover:bg-blue-50",
}: OutlinedButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${borderColor} ${textColor} ${padding} ${rounded}
        text-[14px] 
        border flex items-center justify-center gap-2
        font-medium transition-colors duration-200
        ${hoverBg}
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
