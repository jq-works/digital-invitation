"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-orange-500 text-white shadow-md shadow-orange-200 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-300 active:bg-orange-700",
        outline:
          "border border-gray-200 bg-white text-gray-700 shadow-sm hover:bg-gray-50 hover:border-gray-300",
        ghost: "text-gray-500 hover:bg-gray-50 hover:text-gray-700",
        // Standard shadcn variants for compatibility/future use
        default:
          "bg-orange-500 text-white shadow-md shadow-orange-200 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-300 active:bg-orange-700",
        destructive:
          "bg-red-500 text-white shadow-md shadow-red-200 hover:bg-red-600 active:bg-red-700",
        secondary:
          "bg-gray-100 text-gray-950 hover:bg-gray-200",
        link: "text-orange-500 underline-offset-4 hover:underline",
      },
      size: {
        sm: "text-xs px-3.5 py-2",
        md: "text-sm px-4 py-2.5",
        lg: "text-sm px-5 py-3 w-full",
        // Standard shadcn sizes for compatibility
        default: "text-sm px-4 py-2.5",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      icon,
      fullWidth = false,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size, className }),
          fullWidth && "w-full"
        )}
        ref={ref}
        disabled={props.disabled || loading}
        {...props}
      >
        {loading ? (
          <Loader2 className="animate-spin" size={16} strokeWidth={2.5} />
        ) : (
          icon
        )}
        {children}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
export default Button;
