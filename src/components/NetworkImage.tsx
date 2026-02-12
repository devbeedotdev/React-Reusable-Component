import { useState } from "react";

interface NetworkImageProps {
  src: string; // URL of the network image
  alt?: string; // alt text
  width?: number | string; // optional width
  height?: number | string; // optional height
  fit?: "cover" | "contain" | "fill" | "none"; // like Flutter BoxFit
  scale?: number; // scale factor, default 1
  className?: string; // extra Tailwind classes
  placeholderSrc?: string; // optional placeholder while loading
  errorSrc?: string; // fallback if image fails
}

export default function NetworkImage({
  src,
  alt = "",
  width,
  height,
  fit = "cover",
  scale = 1,
  className = "",
  placeholderSrc,
  errorSrc,
}: NetworkImageProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleLoad = () => setLoading(false);
  const handleError = () => {
    setError(true);
    setLoading(false);
  };

  const displaySrc = error ? errorSrc || placeholderSrc || "" : src;

  return (
    <img
      src={displaySrc}
      alt={alt}
      onLoad={handleLoad}
      onError={handleError}
      style={{
        width,
        height,
        objectFit: fit,
        transform: `scale(${scale})`,
        transformOrigin: "center",
      }}
      className={`${className} ${loading ? "opacity-50 animate-pulse" : ""}`}
    />
  );
}
