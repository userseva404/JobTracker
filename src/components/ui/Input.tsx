import * as React from "react";
import { cn } from "utils/cn";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<"input">
>(({ className, type, ...props }, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      data-slot="input"
      className={cn(
        `
                bg-background
                border
                border-border
                px-5
                py-3
                rounded-xl
                text-[20px]
                w-full
                mb-5
              `,
        className,
      )}
      {...props}
    />
  );
});

Input.displayName = "Input";
