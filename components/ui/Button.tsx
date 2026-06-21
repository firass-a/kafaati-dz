"use client";
import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "whiteOutline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

const variants = {
  primary: "bg-[#047857] hover:bg-[#065f46] text-white border-transparent",
  outline: "bg-white hover:bg-emerald-50 text-[#047857] border-[#047857]",
  whiteOutline: "bg-transparent hover:bg-transparent text-white border-white/30 hover:text-white",
  ghost: "bg-transparent hover:bg-gray-100 text-gray-700 border-transparent",
  danger: "bg-red-600 hover:bg-red-700 text-white border-transparent",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export default function Button({ variant = "primary", size = "md", className = "", children, ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg border font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variant === "whiteOutline" ? "transition-none" : "transition-all"} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
