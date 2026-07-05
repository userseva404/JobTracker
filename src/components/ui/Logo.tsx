import { ROUTES } from "lib/routes";
import Link from "next/link";
import { cn } from "utils/cn";

interface Props {
  className?: string;
}

export function Logo({ className = "" }: Props) {
  return (
    <Link href={ROUTES.home} className={cn("text-[26px] font-bold", className)}>
      JopApplication
    </Link>
  );
}
