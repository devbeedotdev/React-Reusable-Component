interface DividerProps {
  thickness?: number; // Height of the divider in px
  color?: string; // Divider color
  marginY?: number; // Vertical margin in px
  width?: string | number; // Width of divider (default full width)
  className?: string; // Extra Tailwind/custom classes
}

export default function Divider({
  thickness = 1,
  color = "#E5E7EB", // default gray-200
  marginY = 8,
  width = "100%",
  className = "",
}: DividerProps) {
  return (
    <div
      className={className}
      style={{
        height: thickness,
        backgroundColor: color,
        marginTop: marginY,
        marginBottom: marginY,
        width: width,
      }}
    />
  );
}
