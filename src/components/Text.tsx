import type { ReactNode } from "react";

interface TextProps {
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | string; // Tailwind sizes or custom
  color?: string; // Tailwind color class or custom hex
  weight?: "light" | "normal" | "medium" | "bold" | "semibold" | string;
  align?: "left" | "center" | "right" | "justify";
  className?: string; // extra Tailwind classes
}

export default function CustomText({
  children,
  size = "md",
  color = "text-black",
  weight = "normal",
  align = "left",
  className = "",
}: TextProps) {
  // map font-weight to Tailwind classes
  const weightMap: Record<string, string> = {
    light: "font-light",
    normal: "font-normal",
    medium: "font-medium",
    semibold: "font-semibold",
    bold: "font-bold",
  };

  // map size to Tailwind classes
  const sizeMap: Record<string, string> = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
  };

  return (
    <p
      className={`${sizeMap[size] || size} ${weightMap[weight] || weight} text-${color} text-${align} ${className}`}
    >
      {children}
    </p>
  );
}
