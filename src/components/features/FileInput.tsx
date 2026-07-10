"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";
import { FiUpload } from "react-icons/fi";
import { cn } from "utils/cn";
import { Img } from "../ui/Img";
import Image from "next/image";

interface Props {
  onChange: (files: FileList | null) => void;
  value: FileList | undefined;
  defaultImage?: string;
}

export function FileInput({
  onChange,
  value,
  defaultImage = "",
  ...props
}: Props) {
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [imagePreview, setImagePreview] = useState<string>(defaultImage);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleChangePreviewImage = (file: File) => {
    const url = URL.createObjectURL(file);
    setImagePreview(url);
  };

  // input change
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.files);
  };
  // input drop
  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    onChange(e.dataTransfer.files);
  };

  useEffect(() => {
    if (value?.[0]) {
      handleChangePreviewImage(value[0]);
    } else {
      setImagePreview(defaultImage);
    }
    return () => {
      setImagePreview("");
    };
  }, [value]);

  useEffect(() => {
    // on drop do not react
    window.addEventListener("drop", (e: DragEvent) => {
      if (e.dataTransfer) {
        if ([...e.dataTransfer.items].some((item) => item.kind === "file")) {
          e.preventDefault();
        }
      }
    });
    // on drag react as allow cursor or don`t allow
    window.addEventListener("dragover", (e: DragEvent) => {
      if (e.dataTransfer) {
        const fileItems = [...e.dataTransfer.items].filter(
          (item) => item.kind === "file",
        );
        if (fileItems.length > 0) {
          e.preventDefault();
          if (inputRef.current?.files?.length) {
            e.dataTransfer.dropEffect = "none";
          } else {
            e.dataTransfer.dropEffect = "copy";
          }
        }
      }
    });
  }, []);

  return (
    <label
      className={cn(
        `relative overflow-hidden group w-full border-2 border-dashed border-border-hover
               flex items-center justify-center py-5
                px-3 rounded-xl 
                *:transition-all`,
        isDragging
          ? "border-primary bg-accent/50"
          : "hover:border-primary-hover hover:bg-accent/50",
      )}
      onDragOver={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        handleDrop(e);
        setIsDragging(false);
      }}
    >
      <input
        onChange={handleChange}
        ref={inputRef}
        type="file"
        className="sr-only"
        {...props}
      />

      <div
        className={cn(
          "flex items-center flex-col gap-3 pointer-events-none",
          imagePreview && "invisible",
        )}
      >
        <div
          className={cn(
            "text-[24px] p-3 rounded-full border border-border-hover w-fit flex items-center justify-center",
            isDragging
              ? "scale-115 text-primary-hover"
              : "group-hover:scale-115 group-hover:text-primary-hover",
          )}
        >
          <FiUpload className="" />
        </div>
        <div className="text-center">
          <p
            className={cn(
              "text-muted-light font-semibold ",
              isDragging
                ? "text-primary-hover"
                : "group-hover:text-primary-hover",
            )}
          >
            Click to upload file
          </p>
          <span className="text-slate-600">All types of images up to 5MB</span>
        </div>
      </div>

      <div className="h-full w-[150px] -z-1 absolute">
        {imagePreview &&
          (defaultImage && defaultImage === imagePreview ? (
            <Img src={imagePreview} alt="" fill />
          ) : (
            <Image src={imagePreview} alt="" fill />
          ))}
      </div>
    </label>
  );
}
