import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide whitespace-nowrap border transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 select-none",
  {
    variants: {
      variant: {
        attended: "bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100/80",
        "not-attended": "bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200/80",
        cancelled: "bg-red-50 text-red-500 border-red-200 hover:bg-red-100/80",
        vip: "bg-orange-50 text-orange-500 border-orange-200 hover:bg-orange-100/80",
        // Standard shadcn variants for compatibility
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "not-attended",
    },
  }
);

const defaultLabels: Record<string, string> = {
  attended: "HADIR",
  "not-attended": "BELUM HADIR",
  cancelled: "DIBATALKAN",
  vip: "VIP",
};

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  label?: string;
  variant: "attended" | "not-attended" | "cancelled" | "vip";
}

function Badge({ className, variant, label, ...props }: BadgeProps) {
  const displayLabel = label ?? defaultLabels[variant] ?? "";
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props}>
      {displayLabel}
    </div>
  );
}

export { Badge, badgeVariants };
export default Badge;
