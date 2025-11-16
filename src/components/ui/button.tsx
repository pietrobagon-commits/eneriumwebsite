import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-black text-white hover:bg-gray-800 active:scale-95",
        primary:
          "bg-accent text-black hover:bg-accent-dark active:scale-95 font-semibold shadow-lg hover:shadow-xl",
        performance:
          "bg-performance text-white hover:bg-performance-dark active:scale-95",
        daily:
          "bg-daily text-white hover:bg-daily-dark active:scale-95",
        longevity:
          "bg-longevity text-white hover:bg-longevity-dark active:scale-95",
        outline:
          "border-2 border-black bg-transparent text-black hover:bg-black hover:text-white",
        ghost:
          "hover:bg-gray-100 active:bg-gray-200",
        link:
          "text-black underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8 text-base font-semibold",
        xl: "h-16 px-10 text-lg font-bold",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
