"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { IoExitOutline } from "react-icons/io5";
import { createClientBrowser } from "utils/supabase/client";
export function LogOutBtn() {
  const supabase = createClientBrowser();
  const router = useRouter();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("You have been log out");
      router.refresh();
    }
  };

  return (
    <button
      className="text-[24px] text-white cursor-pointer shrink-0"
      onClick={handleLogout}
    >
      <IoExitOutline />
    </button>
  );
}
