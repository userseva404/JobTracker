import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";
import { cn } from "utils/cn";

interface Props {
  job_url: string;
  className?: string;
}

export function JobLink({ className = "", job_url = "" }: Props) {
  return (
    <Link
      href={job_url}
      target="_blank"
      className={cn(
        "text-primary text-[20px] flex gap-1 items-center truncate ml-auto",
        className,
      )}
    >
      Job link <FaExternalLinkAlt className="text-[0.65em] mt-1" />
    </Link>
  );
}
