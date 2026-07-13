"use client";

import { SubmitHandler } from "react-hook-form";
import { createClientBrowser } from "utils/supabase/client";
import { IDBApplicationPayload } from "services/ApplicationService";
import { useUser } from "hooks/useUser";
import { useRouter } from "next/navigation";
import { ApplicationForm } from "./ApplicationForm";
import { FileService } from "services/FileService";
import { useUpdateApplicationModal } from "store/useUpdateApplicationModal";
import { MainModal } from "./MainModal";

import { useApplicationActions } from "hooks/useApplications";

export interface IUpdateApplicationModalForm {
  company_name: string;
  position: string;
  job_url?: string;
  notes?: string;
  status_id: string;
  poster_file?: FileList;
}

export function UpdateApplicationModal() {
  // modal state
  const { isOpen, onOpen, application } = useUpdateApplicationModal();
  const supabase = createClientBrowser();
  const { user } = useUser();
  const router = useRouter();

  const { editApplication } = useApplicationActions();

  // on form submit call
  const onSubmit: SubmitHandler<IUpdateApplicationModalForm> = async (
    formData,
  ) => {
    if (!application) {
      return;
    }
    if (!user) {
      console.error("No user logged in!");
      return;
    }

    const { poster_file, ...textData } = formData;
    let imageUrl = application.poster_url;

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

      if (imageUrl) {
        const { data: fileDeletion, error: fileError } =
          await FileService.deleteUserFile(
            supabase,
            imageUrl.split("posters/")[1],
          );
        if (fileError) {
          console.error("App delete error");
          return;
        }
      }
      imageUrl = data?.fullPath || "";
    }

    const dbPayload: IDBApplicationPayload = {
      ...textData,
      user_id: user.id,
      poster_url: imageUrl,
    };

    const { data, error } = await editApplication(application.id, dbPayload);

    if (!error) {
      console.log("Successfully updated!");
      onOpen(false);
      router.refresh();
    } else {
      console.error("Error saving in DB:", error.message);
    }
  };

  return (
    <MainModal
      id="update_app"
      isOpen={isOpen}
      onChange={(e) => {
        onOpen(e);
      }}
      title="Update your application"
      description="Description"
      controls
      controlsFor="update_form"
    >
      <ApplicationForm
        id="update_form"
        onSubmit={onSubmit}
        application={application}
      />
    </MainModal>
  );
}
