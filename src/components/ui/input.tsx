import * as React from "react";
import { cn } from "../../lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        "flex h-9 w-full rounded-md border border-[#344252] bg-[#0E141B] px-3 py-1 text-sm text-[#E5E7EB] placeholder:text-[#94A3B8]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86B] disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export { Input };
