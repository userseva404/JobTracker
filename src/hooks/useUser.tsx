"use client";

import { createContext, useContext, useEffect, useState } from "react";
// Переконайся, що шлях правильний
import { User } from "@supabase/supabase-js";
import { createClientBrowser } from "utils/supabase/client";
import { useRouter } from "next/navigation";

// Для твого MVP нам потрібен лише сам юзер та статус завантаження
type UserContextType = {
  user: User | null;
  isLoading: boolean;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const supabase = createClientBrowser();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  useEffect(() => {
    // 1. Отримуємо користувача при першому завантаженні сторінки
    const initializeUser = async () => {
      setIsLoading(true);
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setIsLoading(false);
    };

    initializeUser();

    // 2. Слухаємо зміни (наприклад, коли користувач успішно залогінився або натиснув "Вийти")
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
        if (event === "SIGNED_IN" || event === "SIGNED_OUT") {
          router.refresh();
        }
      },
    );

    // Очищення слухача при видаленні компонента
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []); // Порожній масив залежностей - запускається один раз

  return (
    <UserContext.Provider value={{ user, isLoading }}>
      {children}
    </UserContext.Provider>
  );
};

// Хук, який ти будеш використовувати у своїх компонентах
export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser повинен використовуватися всередині UserProvider");
  }
  return context;
};
