import * as React from "react";
import { cn } from "@/lib/utils";

interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, options, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-xs font-semibold text-gray-700 select-none">{label}</label>
        )}
        <select
          ref={ref}
          className={cn(
            "w-full px-3.5 py-2.5 rounded-xl text-sm font-medium bg-white border border-gray-200 text-gray-700 outline-none transition-all duration-200 cursor-pointer focus:border-orange-400 focus:ring-2 focus:ring-orange-100 hover:border-gray-300 disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }
);
Select.displayName = "Select";

export { Select };
export default Select;
