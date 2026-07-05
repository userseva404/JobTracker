"use client";

import { useCreateApplicationModal } from "store/useCreateApplicationModal";
import { Input } from "../ui/Input";
import { Container } from "./Container";

export function ApplicationsToolbar() {
  const { onOpen } = useCreateApplicationModal();

  return (
    <Container className="max-w-[1050px]">
      <div className="bg-slate-900 p-7 rounded-2xl border border-slate-800">
        <div className="flex items-center justify-between flex-wrap gap-5">
          <div className="flex flex-col">
            <h2 className="text-[32px] font-bold text-white ">
              My Applications
            </h2>
            <p className="text-[20px] text-slate-400 leading-none">
              You have applied to <span className="text-slate-300">{45}</span>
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
        <Input
          className={`
                bg-slate-950
                border
                border-slate-800
                px-5
                py-3
                rounded-xl
                text-[20px]
                w-full
            `}
          placeholder="Search companies, roles, or notes..."
        />
      </div>
    </Container>
  );
}
