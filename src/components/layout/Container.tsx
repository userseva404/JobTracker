import { cn } from "utils/cn";

interface Props {
  className?: string;
  children?: React.ReactNode;
}

export function Container({ className = "", children }: Props) {
  return <div className={cn("px-5 mx-auto w-full", className)}>{children}</div>;
}
