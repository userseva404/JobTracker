"use client";

import { useUser } from "hooks/useUser";

export function UserInfo() {
  const { user } = useUser();

  if (!user) {
    return;
  }

  return (
    <div className="text-end truncate">
      <p className="text-[20px] font-medium truncate">{user.id}</p>
      <span className="text-[18px] text-muted -mt-1 block truncate">
        {user.email}
      </span>
    </div>
  );
}
