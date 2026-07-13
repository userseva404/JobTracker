import { Status } from "types/database";
import { cn } from "utils/cn";

interface Props {
  className?: string;
  status: Omit<Status, "id">;
}

export function StatusBadge({ status, className = "" }: Props) {
  return (
    <p
      className={cn(
        "px-5 py-0.5 min-w-[115px] flex justify-center items-center border-[var(--color)] bg-[var(--color)]/10 border rounded-full text-[18px] truncate",
        className,
      )}
      style={
        {
          color: status.color,
          "--color": status.color,
        } as React.CSSProperties
      }
    >
      {status.name}
    </p>
  );
}
