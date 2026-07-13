import { forwardRef } from "react";
import { cn } from "utils/cn";

interface Props extends Omit<
  React.LabelHTMLAttributes<HTMLLabelElement>,
  "className"
> {
  className?: string;
}

export const FormLabel = forwardRef<HTMLLabelElement, Props>(
  ({ className = "", children, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          "text-[18px] font-semibold text-muted uppercase shrink-0",
          className,
        )}
        {...props}
      >
        {children}
      </label>
    );
  },
);

FormLabel.displayName = "FormLabel";
