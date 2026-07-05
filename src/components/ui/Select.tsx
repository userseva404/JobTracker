import * as RSelect from "@radix-ui/react-select";
import { IoChevronDown, IoChevronUp } from "react-icons/io5";
import { cn } from "utils/cn";

interface IOption {
  value: string;
  name: string;
}

interface ISelect {
  placeholder?: string;
  options: IOption[];
  triggerClass?: string;
  optionClass?: string;
  value: string;
  onValueChange?: (value: string) => void;
  renderOption?: (option: IOption) => React.ReactNode;
}

export function Select({
  placeholder = "",
  options,
  triggerClass = "",
  optionClass = "",
  value,
  onValueChange,
  renderOption,
}: ISelect) {
  return (
    <RSelect.Root value={value} onValueChange={onValueChange}>
      <RSelect.Trigger
        className={cn(
          `flex items-center justify-between gap-1 text-[20px] font-semibold bg-slate-950
                border
                border-slate-800
                px-5
                py-3
                rounded-xl
                text-[20px]
                w-full
                mb-5`,
          triggerClass,
        )}
      >
        <RSelect.Value placeholder={placeholder} />
        <RSelect.Icon>
          <IoChevronDown />
        </RSelect.Icon>
      </RSelect.Trigger>

      <RSelect.Portal>
        <RSelect.Content
          style={{ width: "var(--radix-select-trigger-width)" }}
          position="popper"
          side="bottom"
          className="bg-slate-950 rounded-xl text-[20px] px-5 py-2"
        >
          <RSelect.ScrollUpButton>
            <IoChevronUp />
          </RSelect.ScrollUpButton>
          <RSelect.Viewport>
            {options.map((option) => (
              <RSelect.Item
                key={option.value}
                value={option.value}
                className={cn(``, optionClass)}
              >
                <RSelect.ItemText>
                  {renderOption ? renderOption(option) : option.name}
                </RSelect.ItemText>
                <RSelect.ItemIndicator />
              </RSelect.Item>
            ))}

            {/* <RSelect.Group>
              <RSelect.Label />
              <RSelect.Item>
                <RSelect.ItemText />
                <RSelect.ItemIndicator />
              </RSelect.Item>
            </RSelect.Group> */}

            {/* <RSelect.Separator /> */}
          </RSelect.Viewport>
          <RSelect.ScrollDownButton />
          <RSelect.Arrow />
        </RSelect.Content>
      </RSelect.Portal>
    </RSelect.Root>
  );
}
