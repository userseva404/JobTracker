import React, { forwardRef } from "react";
import * as RSelect from "@radix-ui/react-select";

import { IoChevronDown, IoChevronUp } from "react-icons/io5";
import { cn } from "utils/cn";

interface IOption {
  value: string;
  name: string;
}

interface ISelect extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "value"
> {
  placeholder?: string;
  options: IOption[];
  triggerClass?: string;
  optionClass?: string;
  value: string;
  onValueChange?: (value: string) => void;
  renderOption?: (option: IOption) => React.ReactNode;
  portal?: string;
}

export const Select = forwardRef<HTMLButtonElement, ISelect>(
  (
    {
      placeholder = "",
      options,
      triggerClass = "",
      optionClass = "",
      value,
      onValueChange,
      renderOption,
      portal,
      ...props
    },
    ref,
  ) => {
    return (
      <RSelect.Root value={value} onValueChange={onValueChange}>
        <RSelect.Trigger
          ref={ref}
          className={cn(
            `flex items-center justify-between gap-1 text-[20px] font-semibold bg-background
                border
                border-border
                px-5
                py-3
                rounded-xl
                w-full
                mb-5`,
            triggerClass,
          )}
          {...props}
        >
          <RSelect.Value placeholder={placeholder} />
          <RSelect.Icon>
            <IoChevronDown />
          </RSelect.Icon>
        </RSelect.Trigger>

        <RSelect.Content
          style={{ width: "var(--radix-select-trigger-width)" }}
          position="popper"
          side="bottom"
          className="bg-background rounded-xl text-[20px] px-2 py-2 z-[999]"
        >
          <RSelect.ScrollUpButton>
            <IoChevronUp />
          </RSelect.ScrollUpButton>
          <RSelect.Viewport>
            {options.map((option) => (
              <RSelect.Item
                key={option.value}
                value={option.value}
                className={cn(
                  `px-5 py-2 rounded-xl hover:bg-accent focus-within:bg-accent focus:bg-accent`,
                  optionClass,
                )}
              >
                <RSelect.ItemText>
                  {renderOption ? renderOption(option) : option.name}
                </RSelect.ItemText>
                <RSelect.ItemIndicator />
              </RSelect.Item>
            ))}
          </RSelect.Viewport>
          <RSelect.ScrollDownButton />
          <RSelect.Arrow />
        </RSelect.Content>
      </RSelect.Root>
    );
  },
);

Select.displayName = "Select";
