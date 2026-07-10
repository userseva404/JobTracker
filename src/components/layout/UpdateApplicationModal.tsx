"use client";
import { Modal } from "../ui/Modal";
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
import { useUpdateApplicationModal } from "store/useUpdateApplicationModal";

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

    const { data, error } = await ApplicationService.updateApplication(
      supabase,
      application.id,
      dbPayload,
    );

    console.log(data);
    

    if (!error) {
      console.log("Successfully updated!");
      onOpen(false);
      router.refresh();
    } else {
      console.error("Error saving in DB:", error.message);
    }
  };

  return (
    <Modal
      id="update_app"
      isOpen={isOpen}
      onChange={(e) => {
        onOpen(e);
      }}
      className="bg-card border border-border rounded-xl max-h-[80dvh] py-5 px-0"
      title="Update your application"
      titleClass="text-[28px] font-bold text-foreground"
      description="Description"
      descriptionClass="text-[20px] text-muted leading-none"
    >
      <div className="splitter mb-0"></div>
      <div className="max-h-full overflow-y-scroll px-5 py-5">
        <ApplicationForm onSubmit={onSubmit} application={application} />
      </div>

      <div className="splitter mt-0"></div>

      <div className="flex gap-5 px-5">
        <button
          form="application"
          onClick={() => {
            onOpen(false);
          }}
          className="w-full text-[20px] text-slate-200 font-semibold py-3 bg-accent rounded-xl border border-border-hover"
          type="reset"
        >
          Сancel
        </button>
        <button
          form="application"
          className="w-full text-[20px] text-white font-semibold py-3 bg-blue-600 rounded-xl "
          type="submit"
        >
          Update
        </button>
      </div>
    </Modal>
  );
}
