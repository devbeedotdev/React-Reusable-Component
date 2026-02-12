import type { ReactNode } from "react";

interface StackProps {
  children: ReactNode;
  className?: string;
}

export default function Stack({ children, className = "" }: StackProps) {
  return (
    <div className={`relative ${className}`}>
      {children}
    </div>
  );
}



