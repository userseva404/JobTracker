"use client";

import { useEffect } from "react";
import { useAuthModal } from "store/useAuthModal";

export default function Page() {
  const { onChange } = useAuthModal();

  useEffect(() => {
    onChange(true);
  }, []);

  return <div>Login</div>;
}
