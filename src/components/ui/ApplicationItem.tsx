import { cn } from "utils/cn";
import { FormLabel } from "./FormLabel";

interface Props {
  className?: string;
  labelClass?: string;
  textClass?: string;
  asChild?: boolean;
  children?: React.ReactNode;
  label: string;
}

export function ApplicationItem({
  className = "",
  labelClass = "",
  textClass = "",
  asChild = false,
  label = "",
  children,
}: Props) {
  return (
    <div className={cn("", className)}>
      <FormLabel className={cn("", labelClass)}>{label}</FormLabel>
      {!asChild ? (
        <p className={cn("text-[26px] truncate -mt-2", textClass)}>
          {children}
        </p>
      ) : (
        <>{children}</>
      )}
    </div>
  );
}
