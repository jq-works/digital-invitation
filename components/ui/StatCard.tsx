import * as React from "react";
import { cn } from "@/lib/utils";

type ValueColor = "default" | "emerald" | "orange";

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string | number;
  suffix?: string;
  subValue?: string;
  valueColor?: ValueColor;
  icon?: React.ReactNode;
}

const colorClassMap: Record<ValueColor, string> = {
  default: "text-gray-900",
  emerald: "text-emerald-500",
  orange: "text-orange-500",
};

const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  ({ className, label, value, suffix, subValue, valueColor = "default", icon, ...props }, ref) => {
    const formattedValue =
      typeof value === "number" ? value.toLocaleString("id-ID") : value;

    return (
      <div
        ref={ref}
        className={cn(
          "bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-5 flex flex-col gap-2 flex-1 min-w-[200px]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest select-none">
            {label}
          </span>
          {icon && <span className="text-gray-300">{icon}</span>}
        </div>
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className={cn("text-3xl font-bold tabular-nums", colorClassMap[valueColor])}>
            {formattedValue}
          </span>
          {suffix && (
            <span className="text-sm font-medium text-gray-400">{suffix}</span>
          )}
          {subValue && (
            <span className="text-sm font-semibold text-emerald-500">{subValue}</span>
          )}
        </div>
      </div>
    );
  }
);
StatCard.displayName = "StatCard";

export { StatCard };
export default StatCard;
