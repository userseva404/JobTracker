import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const useParams = () => {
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

  return {
    searchParams,
    addParameter,
  };
};
