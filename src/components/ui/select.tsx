"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

const Select = React.forwardRef<HTMLDivElement, SelectProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className="relative flex h-12 w-full items-center rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white focus-within:ring-2 focus-within:ring-indigo-400"
    >
      <select
        className={cn(
          "w-full bg-transparent text-sm text-white outline-none appearance-none",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none h-4 w-4 text-white/60" />
    </div>
  )
);
Select.displayName = "Select";

export { Select };
