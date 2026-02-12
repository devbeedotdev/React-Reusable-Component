interface SpacerProps {
  width?: number;
  height?: number;
}

export default function Spacer({ width, height }: SpacerProps) {
  return (
    <div
      style={{
        width: width ? `${width}px` : undefined,
        height: height ? `${height}px` : undefined,
      }}
    />
  );
}
