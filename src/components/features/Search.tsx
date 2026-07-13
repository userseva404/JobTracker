"use client";

import { SubmitHandler, useForm } from "react-hook-form";
import { Input } from "../ui/Input";
import { useSearchParams } from "store/useSearchParams";
import { useParams } from "hooks/useParams";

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

  const setSearch = useSearchParams((state) => state.setSearch);
  const { addParameter } = useParams();

  const onSubmit: SubmitHandler<ISearchInput> = (data) => {
    setSearch(data.search);
    addParameter("query", data.search);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input
        placeholder="Enter your search param..."
        className="w-full"
        type="text"
        {...register("search")}
      />
    </form>
  );
}
