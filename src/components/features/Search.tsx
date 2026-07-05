"use client";

import { SubmitHandler, useForm } from "react-hook-form";

interface ISearchInput {
  search: string;
}

export function Search() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ISearchInput>({
    defaultValues: {
      search: "",
    },
  });

  const onSubmit: SubmitHandler<ISearchInput> = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        placeholder="Enter your search param..."
        className="w-full"
        type="text"
        {...register("search")}
      />
    </form>
  );
}
