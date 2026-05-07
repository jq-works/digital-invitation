"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type Size = "xs" | "sm" | "md" | "lg" | "xl";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Gaya visual tombol */
  variant?: Variant;
  /** Ukuran tombol */
  size?: Size;
  /** Tampilkan spinner loading dan nonaktifkan interaksi */
  loading?: boolean;
  /** Icon di sebelah kiri label */
  leftIcon?: ReactNode;
  /** Icon di sebelah kanan label */
  rightIcon?: ReactNode;
  /** Tombol memenuhi lebar parent */
  fullWidth?: boolean;
  /** Hanya tampilkan icon (square/rounded pill) */
  iconOnly?: boolean;
  children?: ReactNode;
}

// ─── Style Maps ──────────────────────────────────────────────────────────────

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-orange-500 text-white shadow-sm shadow-orange-200 hover:bg-orange-600 active:bg-orange-700 focus-visible:ring-orange-400",
  secondary:
    "bg-gray-100 text-gray-800 hover:bg-gray-200 active:bg-gray-300 focus-visible:ring-gray-400",
  outline:
    "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 active:bg-gray-100 focus-visible:ring-gray-400",
  ghost:
    "bg-transparent text-gray-600 hover:bg-gray-100 active:bg-gray-200 focus-visible:ring-gray-400",
  danger:
    "bg-red-500 text-white shadow-sm shadow-red-200 hover:bg-red-600 active:bg-red-700 focus-visible:ring-red-400",
};

const sizeStyles: Record<Size, string> = {
  xs: "h-7 px-2.5 text-xs gap-1 rounded-md",
  sm: "h-8 px-3 text-sm gap-1.5 rounded-lg",
  md: "h-10 px-4 text-sm gap-2 rounded-lg",
  lg: "h-11 px-5 text-base gap-2 rounded-xl",
  xl: "h-12 px-6 text-base gap-2.5 rounded-xl",
};

const iconOnlySizeStyles: Record<Size, string> = {
  xs: "h-7 w-7 rounded-md",
  sm: "h-8 w-8 rounded-lg",
  md: "h-10 w-10 rounded-lg",
  lg: "h-11 w-11 rounded-xl",
  xl: "h-12 w-12 rounded-xl",
};

const loaderSizeStyles: Record<Size, number> = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function Button({
  variant = "primary",
  size = "md",
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  iconOnly = false,
  children,
  disabled,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none";

  const sizeClass = iconOnly
    ? iconOnlySizeStyles[size]
    : sizeStyles[size];

  const classes = [
    baseStyles,
    variantStyles[variant],
    sizeClass,
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} disabled={isDisabled} className={classes} {...props}>
      {/* Loading spinner */}
      {loading && (
        <Loader2
          size={loaderSizeStyles[size]}
          className="animate-spin shrink-0"
        />
      )}

      {/* Left icon (hidden when loading) */}
      {!loading && leftIcon && (
        <span className="shrink-0">{leftIcon}</span>
      )}

      {/* Label */}
      {!iconOnly && children && (
        <span className={loading ? "opacity-70" : ""}>{children}</span>
      )}

      {/* Icon only (no loading) */}
      {iconOnly && !loading && children}

      {/* Right icon (hidden when loading) */}
      {!loading && rightIcon && (
        <span className="flex-shrink-0">{rightIcon}</span>
      )}
    </button>
  );
}