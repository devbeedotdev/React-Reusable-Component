import type { ReactNode } from "react";

interface RowProps {
  children: ReactNode | ReactNode[];
  gap?: number; // optional spacing between items
  className?: string; // extra tailwind classes if needed
}

export default function Row({ children, gap = 4, className = "" }: RowProps) {
  return (
    <div className={`flex flex-row gap-${gap} ${className}`}>{children}</div>
  );
}
