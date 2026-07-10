"use client";

import { Controller, useForm } from "react-hook-form";
import * as Form from "@radix-ui/react-form";
import { FormField } from "../ui/FormField";
import { Select } from "../ui/Select";

import { FileInput } from "../features/FileInput";
import { useEffect, useState } from "react";
import { Application, Status } from "types/database";
import { ICreateApplicationModalForm } from "./CreateApplicationModal";
import { StatusService } from "services/StatusService";
import { createClientBrowser } from "utils/supabase/client";
interface Props {
  onSubmit: (e: ICreateApplicationModalForm) => void;
  id?: string;
  application?: Application;
}

export function ApplicationForm({ onSubmit, id, application }: Props) {
  const [statuses, setStatuses] = useState<Status[]>([]);
  const supabase = createClientBrowser();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm<ICreateApplicationModalForm>({
    defaultValues: {
      company_name: application?.company_name || "",
      position: application?.position || "",
      job_url: application?.job_url || "",
      notes: application?.notes || "",
      status_id: application?.status_id || "",
    },
  });

  const statusOptions = statuses.map((status) => ({
    value: status.id,
    name: status.name,
  }));

  useEffect(() => {
    const fetchStatuses = async () => {
      const { data, error } = await StatusService.getStatuses(supabase);

      if (data && !error) {
        setStatuses(data);
      }
    };

    fetchStatuses();
  }, [supabase]);

  return (
    <Form.Root
      action=""
      onSubmit={handleSubmit(onSubmit)}
      id={id || "application"}
    >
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

      <Controller
        name="status_id"
        control={control}
        rules={{ required: "Status is required" }}
        render={({ field }) => (
          <FormField
            as="custom"
            label="Status"
            name={field.name}
            required
            error={errors.status_id?.message}
          >
            <Select
              portal="create_app"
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
          </FormField>
        )}
      />

      <Controller
        name="poster_file"
        control={control}
        render={({ field: { onChange, name, value } }) => (
          <FormField
            as="custom"
            name={name}
            label="Screenshot / Poster"
            error={errors.poster_file?.message}
          >
            <FileInput
              onChange={onChange}
              value={value}
              defaultImage={application?.poster_url || ""}
            />
          </FormField>
        )}
      />
    </Form.Root>
  );
}
