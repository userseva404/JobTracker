import { ROUTES } from "lib/routes";
import Link from "next/link";

export function ShortLogo() {
  return (
    <Link
      href={ROUTES.home}
      className="p-3 leading-none rounded-xl bg-primary text-[24px] font-bold"
    >
      JT
    </Link>
  );
}
