import * as Form from "@radix-ui/react-form";
import { UseFormRegister, FieldValues, Path } from "react-hook-form";
import { cn } from "utils/cn";
import { FormLabel } from "./FormLabel";

type FormFieldProps<T extends FieldValues> = {
  name: Path<T>;
  label: string;
  register?: UseFormRegister<T>;
  error?: string;
  required?: boolean;
  as?: "input" | "textarea" | "custom";
  children?: React.ReactNode;
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement> &
  React.TextareaHTMLAttributes<HTMLSelectElement>;

export function FormField<T extends FieldValues>({
  name,
  label,
  register,
  error,
  required,
  as: Component = "input",
  className = "",
  children,
  ...inputProps
}: FormFieldProps<T>) {
  return (
    <Form.Field name={name} className="flex flex-col gap-2">
      <div className="flex justify-between px-3 gap-5">
        <Form.Label asChild>
          <FormLabel>
            {label} {required && <span className="text-red-400">*</span>}
          </FormLabel>
        </Form.Label>
        {error && (
          <Form.Message className="truncate text-red-400">{error}</Form.Message>
        )}
      </div>
      {Component === "custom" ? (
        <Form.Control asChild>{children}</Form.Control>
      ) : (
        <Form.Control asChild>
          <Component
            {...(register
              ? register(name, {
                  required: required ? `${label} is required` : false,
                })
              : {})}
            {...inputProps}
            className={cn(
              `
                bg-background
                border
                border-border
                px-5
                py-3
                rounded-xl
                text-[20px]
                w-full
                mb-5
              `,
              className,
            )}
          >
            {children}
          </Component>
        </Form.Control>
      )}
    </Form.Field>
  );
}
