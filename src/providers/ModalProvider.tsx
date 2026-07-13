"use client";

import { CreateApplicationModal } from "@/components/layout/CreateApplicationModal";
import { AuthModal } from "@/components/layout/AuthModal";
import { useEffect, useState } from "react";
import { UpdateApplicationModal } from "@/components/layout/UpdateApplicationModal";
import { ApplicationModal } from "@/components/layout/ApplicationModal";

export function ModalProvider() {
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <>
      <AuthModal />
      <CreateApplicationModal />
      <UpdateApplicationModal />
      <ApplicationModal />
    </>
  );
}
