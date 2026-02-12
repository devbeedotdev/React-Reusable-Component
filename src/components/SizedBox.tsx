import React from "react";

interface SizedBoxProps {
  width?: number | string;
  height?: number | string;
  children?: React.ReactNode;
  className?: string;
}

export default function SizedBox({
  width,
  height,
  children,
  className = "",
}: SizedBoxProps) {
  return (
    <div
      className={className}
      style={{
        width,
        height,
        flexShrink: 0,
      }}
    >
      {children}
    </div>
  );
}
