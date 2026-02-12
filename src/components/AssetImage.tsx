interface AssetImageProps {
  src: string; // AssetImage source
  alt?: string; // alt text
  width?: number | string; // optional width
  height?: number | string; // optional height
  fit?: "cover" | "contain" | "fill" | "none"; // like Flutter BoxFit
  scale?: number; // scale factor, default 1
  className?: string; // extra Tailwind classes
}

export default function AssetImage({
  src,
  alt = "",
  width,
  height,
  fit = "cover",
  scale = 1,
  className = "",
}: AssetImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      style={{
        width,
        height,
        objectFit: fit,
        transform: `scale(${scale})`,
        transformOrigin: "center",
      }}
      className={className}
    />
  );
}
