import React from "react";
import { cva, type VariantProps } from "class-variance-authority";

const button = cva(
  "inline-flex items-center justify-center gap-1.5 font-display font-bold uppercase tracking-wide transition-all duration-150 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2",
  {
    variants: {
      variant: {
        primary:
          "bg-navy text-cream border-2 border-navy shadow-[3px_3px_0_#1e2d52] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#1e2d52] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        terracotta:
          "bg-terracotta text-cream border-2 border-brown shadow-[3px_3px_0_#4a2f1a] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#4a2f1a] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        outline:
          "bg-cream text-brown border-2 border-brown shadow-[2px_2px_0_#4a2f1a] hover:bg-cream-dark hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#4a2f1a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
        ghost:
          "bg-transparent text-brown border-2 border-transparent hover:border-brown hover:bg-cream-dark",
        danger:
          "bg-red-700 text-cream border-2 border-red-900 shadow-[2px_2px_0_#7f1d1d] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#7f1d1d] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
        add:
          "bg-olive text-cream border-2 border-brown shadow-[2px_2px_0_#4a2f1a] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#4a2f1a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
      },
      size: {
        sm: "text-xs px-2 py-1 rounded-sm",
        md: "text-sm px-3 py-1.5 rounded",
        lg: "text-base px-5 py-2.5 rounded",
        icon: "text-xs p-1 rounded-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button> {}

export function Button({ variant, size, className, children, ...props }: ButtonProps) {
  return (
    <button className={button({ variant, size, className })} {...props}>
      {children}
    </button>
  );
}
