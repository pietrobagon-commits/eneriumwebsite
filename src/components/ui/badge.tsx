import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-black text-white hover:bg-gray-800",
        performance:
          "bg-performance text-white",
        daily:
          "bg-daily text-white",
        longevity:
          "bg-longevity text-white",
        outline:
          "border border-gray-300 text-gray-700",
        success:
          "bg-success text-white",
        warning:
          "bg-warning text-white",
        error:
          "bg-error text-white",
        new:
          "bg-accent text-black",
        bestseller:
          "bg-gradient-to-r from-accent to-accent-dark text-black",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
