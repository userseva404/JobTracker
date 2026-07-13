"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { cn } from "utils/cn";

interface Props {
  total: number;
  current: number;
}

export function Pagination({ total = 1, current }: Props) {
  // const [current, setCurrent] = useState<number>(currentOne);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const addParameter = (key: string, value: string) => {
    // 1. Create a mutable copy of the current parameters
    const params = new URLSearchParams(searchParams.toString());

    // 2. Insert or update the key/value pair
    params.set(key, value);

    // 3. Update the URL without reloading the page
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleSet = (page: number) => {
    addParameter("page", `${page}`);
    // setCurrent(page);
  };

  return (
    <div className="flex items-end justify-center">
      <div
        className={cn(
          "flex items-end gap-2",
          !(current - 2 > 0) && "invisible",
        )}
      >
        <PaginationBtn onClick={handleSet} className="text-end">
          {1}
        </PaginationBtn>
        <span className="text-muted leading-none">...</span>
      </div>

      <div className="flex items-end">
        <PaginationBtn
          onClick={handleSet}
          className={cn("", !(current - 1 > 0) && "invisible")}
        >
          {current - 1}
        </PaginationBtn>
        <PaginationBtn active onClick={handleSet}>
          {current}
        </PaginationBtn>

        <PaginationBtn
          onClick={handleSet}
          className={cn("", !(current + 1 <= total) && "invisible")}
        >
          {current + 1}
        </PaginationBtn>
      </div>

      <div
        className={cn(
          "flex items-end gap-2",
          !(current <= total - 2) && "invisible",
        )}
      >
        <span className="text-muted leading-none">...</span>
        <PaginationBtn onClick={handleSet} className="text-start">
          {total}
        </PaginationBtn>
      </div>
    </div>
  );
}

interface IBtn {
  children?: number;
  active?: boolean;
  onClick: (page: number) => void;
  className?: string;
}

function PaginationBtn({
  children = 1,
  active = false,
  onClick,
  className = "",
}: IBtn) {
  return (
    <button
      onClick={() => onClick(children)}
      className={cn(
        "text-[18px] text-muted cursor-pointer tabular-nums min-w-[32px] text-center leading-none",
        active && "text-[24px] text-white font-medium leading-none",
        className,
      )}
    >
      {children}
    </button>
  );
}
