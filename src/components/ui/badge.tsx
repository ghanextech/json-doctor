import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-[#C9A86B]/30 bg-[#C9A86B]/15 text-[#C9A86B]",
        secondary: "border-[#344252] bg-[#273342] text-[#94A3B8]",
        success: "border-[#22C55E]/30 bg-[#22C55E]/15 text-[#22C55E]",
        destructive: "border-[#EF4444]/30 bg-[#EF4444]/15 text-[#EF4444]",
        outline: "border-[#344252] text-[#94A3B8]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
