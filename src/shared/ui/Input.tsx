import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  id: string;
}

export function Input({ label, error, id, className = "", ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-0.5 w-full">
      {label && (
        <label htmlFor={id} className="text-xs font-display font-bold uppercase tracking-wide text-brown">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`
          w-full bg-transparent border-b-2 border-brown px-1 py-0.5
          text-sm text-brown font-body placeholder-brown/40
          focus:outline-none focus:border-navy transition-colors
          ${error ? "border-red-600" : ""}
          ${className}
        `}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-600 font-body" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
