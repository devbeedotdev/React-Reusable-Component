import type { ReactNode } from "react";

interface ColumnProps {
  children: ReactNode | ReactNode[];
  gap?: number; // spacing between items in px
  className?: string; // extra Tailwind classes
  align?: "start" | "center" | "end" | "stretch"; // horizontal alignment
}

export default function Column({
  children,
  gap = 16,
  className = "",
  align = "start",
}: ColumnProps) {
  const alignMap: Record<typeof align, string> = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch",
  };

  return (
    <div
      className={`flex flex-col ${alignMap[align]} ${className}`}
      style={{ gap: `${gap}px` }}
    >
      {children}
    </div>
  );
}
