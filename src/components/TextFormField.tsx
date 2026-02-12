import type { ChangeEvent } from "react";

interface TextFormProps {
  label?: string;
  value: string;
  prefixIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
  placeholder?: string;
  onChange: (value: string) => void;
  type?: string; // "text", "email", "password", etc.
  error?: string; // optional error message
  className?: string;
  labelClassName?: string; // wrapper extra classes
  inputClassName?: string; // custom classes for the input
}

export default function TextForm({
  label,
  value,
  placeholder = "",
  onChange,
  type = "text",
  error,
  className = "",
  labelClassName = "",
  inputClassName = "",
  prefixIcon,
  suffixIcon,
}: TextFormProps) {
  // Calculate padding-left / right if icons exist
  const paddingLeft = prefixIcon ? "pl-8.5" : "pl-2";
  const paddingRight = suffixIcon ? "pr-8.5" : "pl-2";

  return (
    <div className={`flex flex-col ${className}`}>
      {label && (
        <label className={`mb-1 font-medium ${labelClassName}`}>{label}</label>
      )}

      <div className="relative w-full">
        {/* Prefix Icon */}
        {prefixIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {prefixIcon}
          </div>
        )}

        {/* Input */}
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onChange(e.target.value)
          }
          className={`border border-gray-300 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400 ${paddingLeft} ${paddingRight} ${inputClassName}`}
        />

        {/* Suffix Icon */}
        {suffixIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            {suffixIcon}
          </div>
        )}
      </div>

      {error && <span className="text-red-500 text-sm mt-1">{error}</span>}
    </div>
  );
}
