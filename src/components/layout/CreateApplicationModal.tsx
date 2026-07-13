"use client";

import { useCreateApplicationModal } from "store/useCreateApplicationModal";
import { SubmitHandler } from "react-hook-form";
import { createClientBrowser } from "utils/supabase/client";
import {
  ApplicationService,
  IDBApplicationPayload,
} from "services/ApplicationService";
import { useUser } from "hooks/useUser";
import { useRouter } from "next/navigation";
import { ApplicationForm } from "./ApplicationForm";
import { FileService } from "services/FileService";
import { MainModal } from "./MainModal";
import { mutate } from "swr";
import { useApplicationActions } from "hooks/useApplications";

export interface ICreateApplicationModalForm {
  company_name: string;
  position: string;
  job_url?: string;
  notes?: string;
  status_id: string;
  poster_file?: FileList;
}

export function CreateApplicationModal() {
  // modal state
  const { isOpen, onOpen } = useCreateApplicationModal();
  const supabase = createClientBrowser();
  const { user } = useUser();

  const { addApplication } = useApplicationActions();

  // on form submit call
  const onSubmit: SubmitHandler<ICreateApplicationModalForm> = async (
    formData,
  ) => {
    if (!user) {
      console.error("No user logged in!");
      return;
    }

    const { poster_file, ...textData } = formData;
    let imageUrl = null;

    if (poster_file && poster_file.length > 0) {
      const file = poster_file[0];

      const { data, error: uploadError } = await FileService.saveUserFile(
        supabase,
        file,
        user.id,
      );

      if (uploadError) {
        console.error("Error during file upload:", uploadError.message);
        return;
      }
      imageUrl = data?.fullPath || "";
    }

    const dbPayload: IDBApplicationPayload = {
      ...textData,
      user_id: user.id,
      poster_url: imageUrl,
    };

    const { data, error } = await addApplication(dbPayload);

    if (!error) {
      console.log("Successfully created!");
      onOpen(false);
    } else {
      console.error("Error saving in DB:", error.message);
    }
  };

  return (
    <MainModal
      id="create_app"
      isOpen={isOpen}
      onChange={(e) => {
        onOpen(e);
      }}
      title="Create new application"
      description="Description"
      controls
      controlsFor="application"
    >
      <ApplicationForm id="application" onSubmit={onSubmit} />
    </MainModal>
  );
}
