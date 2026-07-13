"use client";

import { useCreateApplicationModal } from "store/useCreateApplicationModal";
import { Search } from "../features/Search";
import { useApplicationInfo } from "store/useApplicaitonInfo";

export function ApplicationsToolbar() {
  const { onOpen } = useCreateApplicationModal();

  const { count } = useApplicationInfo();

  return (
    <div className="bg-card p-7 rounded-2xl border border-border w-full">
      <div className="flex items-center justify-between flex-wrap gap-5">
        <div className="flex flex-col">
          <h2 className="text-[32px] font-bold text-white ">My Applications</h2>
          <p className="text-[20px] text-muted leading-none">
            You have applied to{" "}
            <span className="text-slate-300">{`${count} `}</span>
            jobs so far.
          </p>
        </div>
        <button
          onClick={() => onOpen()}
          className="text-[20px] bg-blue-600 rounded-xl px-5 py-3 font-semibold cursor-pointer"
        >
          + New application
        </button>
      </div>
      <div className="h-px bg-slate-800 w-full my-5"></div>
      <Search />
    </div>
  );
}
