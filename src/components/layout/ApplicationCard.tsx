"use client";

import { IoCalendarClearOutline } from "react-icons/io5";
import { MdAttachFile, MdDeleteOutline } from "react-icons/md";
import { Application } from "types/database";
import { Img } from "../ui/Img";
import { FaEdit, FaExternalLinkAlt } from "react-icons/fa";
import Link from "next/link";
import { createClientBrowser } from "utils/supabase/client";
import { FileService } from "services/FileService";
import { useUpdateApplicationModal } from "store/useUpdateApplicationModal";
import { useApplicationModal } from "store/useApplicationModal";
import { useApplicationActions } from "hooks/useApplications";
import { StatusBadge } from "../ui/StatusBadge";
import { JobLink } from "../ui/JobLink";

interface Props {
  application: Application;
}

const options = { year: "numeric", month: "short", day: "numeric" } as const;

export function ApplicationCard({ application }: Props) {
  const {
    company_name,
    position,
    status,
    created_at,
    poster_url,
    notes = "",
    job_url,
    id,
  } = application;

  const { removeApplication } = useApplicationActions();
  const supabase = createClientBrowser();
  const onOpen = useUpdateApplicationModal((state) => state.onOpen);
  const onOpenToRead = useApplicationModal((state) => state.onOpen);
  const dateObj = new Date(created_at);
  const formattedDate = new Intl.DateTimeFormat("en-US", options).format(
    dateObj,
  );

  const handleDelete = async () => {
    const { error: appError } = await removeApplication(id);
    if (appError) {
      console.error("App delete error");
      return;
    }
    if (poster_url) {
      const { data: fileDeletion, error: fileError } =
        await FileService.deleteUserFile(
          supabase,
          poster_url.split("posters/")[1],
        );
      if (fileError) {
        console.error("App delete error");
        return;
      }
    }
  };

  const handleEdit = () => {
    onOpen(true, application);
  };

  const handleOpen = () => {
    onOpenToRead(true, application);
  };

  return (
    <div
      onClick={() => handleOpen()}
      className="p-5 bg-card rounded-xl border border-border hover:border-primary/75 hover:bg-primary-hover/10"
    >
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3">
        <Img
          key={poster_url}
          className="w-[50px] aspect-square object-cover rounded-xl"
          src={poster_url || ""}
          alt={`Application poster`}
          width={50}
          height={50}
        />
        <div className="flex flex-col gap-3 min-w-0">
          <div className="grid grid-cols-[1fr_auto] gap-x-5">
            <div className="grid grid-cols-[1fr] gap-y-2 gap-x-5 items-center sm:grid-cols-[minmax(350px,1fr)_2fr]">
              <div className="flex flex-col text-start truncate">
                <p className="text-[32px] font-semibold truncate">
                  {company_name}
                </p>
                <span className="leading-8 text-[24px] text-muted truncate -mt-2">
                  {position}
                </span>
              </div>
              <p className="font-medium text-[18px] line-clamp-3">{notes}</p>
            </div>

            <div className="grid grid-cols-[auto_auto] gap-2 text-[26px] self-start text-muted">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit();
                }}
                className="p-1 rounded-sm hover:bg-primary/30 hover:text-primary"
              >
                <FaEdit />
              </button>
              <button
                className="p-1 rounded-sm hover:bg-red-400/30 hover:text-red-500"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete();
                }}
              >
                <MdDeleteOutline />
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1 min-w-0">
            <StatusBadge status={application.status} />
            <div className="text-muted text-[20px] flex gap-1 items-center min-w-0">
              <IoCalendarClearOutline className="shrink-0" />
              <p className="truncate shrink">
                {"Created" + " " + formattedDate}
              </p>
            </div>
            {poster_url && (
              <div className="text-muted text-[20px] flex gap-1 items-center truncate">
                <MdAttachFile className="shrink-0 rotate-z-24" />
                <span className="truncate">has poster</span>
              </div>
            )}
            {job_url && <JobLink job_url={application.job_url} />}
          </div>
        </div>
      </div>
    </div>
  );
}
