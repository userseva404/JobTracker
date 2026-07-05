"use client";

import { useCreateApplicationModal } from "store/useCreateApplicationModal";
import { Modal } from "../ui/Modal";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { DragEventHandler, useEffect, useState } from "react";
import { createClientBrowser } from "utils/supabase/client";
import { StatusService } from "services/StatusService";
import { Status } from "types/database";
import {
  ApplicationService,
  IDBApplicationPayload,
} from "services/ApplicationService";
import { useUser } from "hooks/useUser";
import { Input } from "../ui/Input";
import * as Form from "@radix-ui/react-form";
import { FormField } from "../ui/FormField";
import { useRouter } from "next/navigation";
import { Select } from "../ui/Select";
import { cn } from "utils/cn";
import { FiUpload } from "react-icons/fi";
import Image from "next/image";

export interface ICreateApplicationModalForm {
  company_name: string;
  position: string;
  job_url?: string;
  notes?: string;
  status_id: string;
  poster_file?: FileList;
}

export function CreateApplicationModal() {
  const { isOpen, onOpen } = useCreateApplicationModal();
  const supabase = createClientBrowser();
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [imagePreview, setImagePreview] = useState<string>("");
  const { user } = useUser();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
    control,
  } = useForm<ICreateApplicationModalForm>({
    defaultValues: {
      company_name: "",
      position: "",
      job_url: "",
      notes: "",
      status_id: "",
    },
  });

  const status = watch("status_id");

  useEffect(() => {
    const fetchStatuses = async () => {
      const { data, error } = await StatusService.getStatuses(supabase);

      if (data && !error) {
        setStatuses(data);
      }
    };

    fetchStatuses();
  }, [supabase]);

  const onSubmit: SubmitHandler<ICreateApplicationModalForm> = async (
    formData,
  ) => {
    if (!user) {
      console.error("No user logged in!");
      return;
    }

    const { poster_file, ...textData } = formData;
    let imageUrl = null;

    // 1. ЕСЛИ ПОЛЬЗОВАТЕЛЬ ПРИКРЕПИЛ ФАЙЛ:
    if (poster_file && poster_file.length > 0) {
      const file = poster_file[0]; // Берем первый файл из FileList

      // Генерируем безопасное уникальное имя файла
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `${user.id}/${fileName}`; // Кладем в папку с ID юзера для порядка

      // 2. ЗАГРУЖАЕМ ФАЙЛ В SUPABASE STORAGE
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("posters") // <--- ЗАМЕНИ НА ИМЯ ТВОЕГО БАКЕТА
        .upload(filePath, file);

      if (uploadError) {
        console.error("Ошибка при загрузке файла:", uploadError.message);
        return; // Прерываем отправку формы, если файл не загрузился
      }

      // 3. ПОЛУЧАЕМ ПУБЛИЧНУЮ ССЫЛКУ НА ФАЙЛ
      const { data: publicUrlData } = supabase.storage
        .from("posters")
        .getPublicUrl(filePath);

      imageUrl = publicUrlData.publicUrl;
    }

    // 4. СОБИРАЕМ ВСЕ ДАННЫЕ ВМЕСТЕ
    const dbPayload: IDBApplicationPayload = {
      ...textData,
      user_id: user.id,
      poster_url: imageUrl,
    };

    // 5. СОХРАНЯЕМ В ТАБЛИЦУ APPLICATIONS
    const { data, error } = await ApplicationService.create(
      supabase,
      dbPayload,
    );

    if (!error) {
      console.log("Успешно создано!");
      onOpen(false);
      router.refresh();
    } else {
      console.error("Ошибка при сохранении в БД:", error.message);
    }
  };

  const statusOptions = statuses.map((status) => ({
    value: status.id,
    name: status.name,
  }));

  console.log(errors);

  useEffect(() => {
    // on drop do not react
    window.addEventListener("drop", (e) => {
      if ([...e.dataTransfer.items].some((item) => item.kind === "file")) {
        e.preventDefault();
      }
    });
    // on drag react as allow cursor or don`t allow
    window.addEventListener("dragover", (e) => {
      const fileItems = [...e.dataTransfer.items].filter(
        (item) => item.kind === "file",
      );
      if (fileItems.length > 0) {
        e.preventDefault();
        if (false) {
          e.dataTransfer.dropEffect = "none";
        }
      }
    });
  }, []);

  return (
    <Modal
      isOpen={isOpen}
      onChange={onOpen}
      className="bg-slate-900 border border-slate-800 rounded-xl max-h-[80dvh] py-5 px-0"
      title="Create new application"
      titleClass="text-[28px] font-bold text-white"
      description="Description"
      descriptionClass="text-[20px] text-slate-400 leading-none"
    >
      <div className="h-px bg-slate-800 w-full mt-5"></div>
      <div className="max-h-full overflow-y-scroll px-5">
        <Form.Root action="" onSubmit={handleSubmit(onSubmit)} id="application">
          <FormField
            label="Company name"
            name="company_name"
            placeholder="e.g. Meta, Amazon"
            type="text"
            required
            register={register}
            error={errors.company_name?.message}
          />
          <FormField
            label="Position"
            name="position"
            placeholder="e.g. Senior Developer"
            type="text"
            required
            register={register}
            error={errors.position?.message}
          />
          <FormField
            label="Job link"
            name="job_url"
            placeholder="https://..."
            type="text"
            register={register}
            error={errors.job_url?.message}
          />
          <FormField
            as="textarea"
            label="Notes"
            name="notes"
            placeholder="Enter your notes"
            className="resize-none aspect-3/1"
            register={register}
            error={errors.notes?.message}
          />

          <FormField
            as="custom"
            label="Status"
            name="status_id"
            required
            error={errors.status_id?.message}
          >
            <Controller
              name="status_id"
              control={control}
              rules={{ required: "Status is required" }}
              render={({ field }) => (
                <Select
                  options={statusOptions}
                  placeholder="Select status"
                  value={field.value}
                  onValueChange={field.onChange}
                  renderOption={({ name, value }) => {
                    return (
                      <span
                        style={{
                          color: statuses.find((st) => st.id === value)?.color,
                        }}
                      >
                        {name}
                      </span>
                    );
                  }}
                />
              )}
            />
          </FormField>

          <FormField
            as="custom"
            label="Screenshot / Poster"
            name="poster_file"
            error={errors.poster_file?.message}
          >
            <Controller
              name="poster_file"
              control={control}
              render={({ field: { onChange } }) => (
                <label
                  className={cn(
                    `relative overflow-hidden group w-full border-2 border-dashed border-slate-700
               flex items-center justify-center py-5
                px-3 rounded-xl 
                *:transition-all`,
                    isDragging
                      ? "border-blue-400 bg-slate-800/50"
                      : "border-slate-700 hover:border-blue-300",
                  )}
                  onDragEnter={() => console.log("Enter")}
                  onDragOver={(e) => {
                    e.preventDefault();

                    setIsDragging(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();

                    setIsDragging(false);
                  }}
                  onDrop={(e: DragEvent) => {
                    e.preventDefault();
                    console.log(e);
                    console.log(e.dataTransfer?.files[0]);
                    if (e.dataTransfer?.files[0]) {
                      const url = URL.createObjectURL(e.dataTransfer?.files[0]);
                      setImagePreview(url);
                    }
                    onChange(e.dataTransfer?.files);
                    setIsDragging(false);
                  }}
                >
                  <input type="file" name="" id="" className="sr-only" />
                  <div className="flex items-center flex-col gap-3 pointer-events-none">
                    <div className="text-[24px] p-3 rounded-full border border-slate-700 w-fit flex items-center justify-center group-hover:scale-115 group-hover:border-blue-300">
                      <FiUpload className="" />
                    </div>
                    <div className="text-center">
                      <p className="text-slate-300 font-semibold group-hover:text-blue-300">
                        Click to upload file{" "}
                      </p>
                      <span className="text-slate-600">
                        All types of images up to 5MB
                      </span>
                    </div>
                  </div>
                  <Image
                    width={100}
                    height={100}
                    src={imagePreview !== "" ? imagePreview : "next.svg"}
                    alt=""
                    className="h-full w-auto absolute -z-1"
                  />
                </label>
              )}
            />
          </FormField>
        </Form.Root>
      </div>
      <div className="">
        <div className="h-px bg-slate-800 w-full mb-5"></div>

        <div className="flex gap-5 px-5">
          <button
            onClick={() => reset()}
            className="w-full text-[20px] text-slate-200 font-semibold py-3 bg-slate-800 rounded-xl border border-slate-700"
            type="reset"
          >
            Сancel
          </button>

          <button
            form="application"
            className="w-full text-[20px] text-white font-semibold py-3 bg-blue-600 rounded-xl "
            type="submit"
          >
            Submit
          </button>
        </div>
      </div>
    </Modal>
  );
}
