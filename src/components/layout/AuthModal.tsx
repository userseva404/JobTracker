"use client";

import { useAuthModal } from "store/useAuthModal";
import { Modal } from "../ui/Modal";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { createClientBrowser } from "utils/supabase/client";
import { useUser } from "hooks/useUser";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
export function AuthModal() {
  const { isOpen, onChange } = useAuthModal();
  const client = createClientBrowser();
  const { user } = useUser();
  const router = useRouter();
  useEffect(() => {
    if (user) {
      console.log("close");

      onChange(false);
      router.replace("/");
    }
  }, [user]);

  return (
    <Modal isOpen={isOpen} onChange={onChange}>
      <Auth
        supabaseClient={client}
        providers={["github", "google"]}
        appearance={{
          theme: ThemeSupa,
          variables: {
            default: {
              colors: {
                brand: "#404040",
                brandAccent: "#22c55e",
                inputText: "#fff",
                defaultButtonBackground: "#232325",
                defaultButtonBorder: "#000",
                defaultButtonBackgroundHover: "",
                defaultButtonText: "",
                dividerBackground: "#404040",
              },
            },
          },
        }}
      />
    </Modal>
  );
}
