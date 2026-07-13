"use client";

import { useApplicationModal } from "store/useApplicationModal";

import { StatusBadge } from "../ui/StatusBadge";
import { JobLink } from "../ui/JobLink";
import { ApplicationItem } from "../ui/ApplicationItem";
import { MainModal } from "./MainModal";

export function ApplicationModal() {
  const { isOpen, onOpen, application } = useApplicationModal();

  if (!application) {
    return;
  }

  return (
    <MainModal
      id="read_app"
      isOpen={isOpen}
      onChange={(e) => {
        onOpen(e);
      }}
      title={`${application?.company_name} application`}
      description={`Created ${new Date(application?.created_at || "").toLocaleDateString()}`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center min-w-0">
          <ApplicationItem label="Company name">
            {application?.company_name}
          </ApplicationItem>
          <StatusBadge status={application.status} />
        </div>
        <ApplicationItem label="Position">
          {application?.position}
        </ApplicationItem>

        <ApplicationItem label="Notes" asChild>
          <textarea
            readOnly
            value={application?.notes || "No notes"}
            className={`
                mt-1
                pointer-events-none
                block
                w-full
                text-[18px]
                resize-none
                rounded-xl
                px-5
                py-1
                bg-background
                field-sizing-content
                min-h-[8em]
                max-h-[18em]
                `}
          ></textarea>
        </ApplicationItem>

        {application?.job_url && <JobLink job_url={application.job_url} />}
      </div>
    </MainModal>
  );
}
