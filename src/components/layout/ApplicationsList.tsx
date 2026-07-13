"use client";

import { ApplicationCard } from "./ApplicationCard";
import { useUser } from "hooks/useUser";
import { useSearchParams } from "store/useSearchParams";
import { useApplications } from "hooks/useApplications";
import { Pagination } from "../ui/Pagination";
import { useEffect, useMemo } from "react";
import { useApplicationInfo } from "store/useApplicaitonInfo";
import { Application } from "types/database";

interface Props {
  applications: Application[];
}

export function ApplicationsList({ applications = [] }: Props) {
  const setCount = useApplicationInfo((state) => state.setCount);

  return (
    <div className="pt-5 flex flex-col gap-7 justify-between pb-5">
      {applications.length > 0 ? (
        <ul className="flex flex-col gap-5">
          {applications.map((app) => (
            <ApplicationCard key={app.id} application={app} />
          ))}
        </ul>
      ) : (
        <p>У вас пока нет заявок.</p>
      )}
    </div>
  );
}
