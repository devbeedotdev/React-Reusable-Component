import type { ReactNode } from "react";

interface StackItemProps {
  children: ReactNode;
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
  center?: boolean;
  className?: string;
}

export default function StackItem({
  children,
  top,
  right,
  bottom,
  left,
  center = false,
  className = "",
}: StackItemProps) {
  const style: React.CSSProperties = {
    top,
    right,
    bottom,
    left,
  };

  return (
    <div
      className={`absolute ${center ? "inset-0 flex items-center justify-center" : ""} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
