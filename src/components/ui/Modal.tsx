import * as Dialog from "@radix-ui/react-dialog";
import { IoCloseOutline } from "react-icons/io5";
import { cn } from "utils/cn";

interface Props {
  children?: React.ReactNode;
  isOpen?: boolean;
  onChange: (e: boolean) => void;
  title?: string;
  titleClass?: string;
  descriptionClass?: string;
  description?: string;
  className?: string;
}

export function Modal({
  children,
  isOpen = false,
  onChange,
  title = "",
  description = "",
  titleClass = "",
  descriptionClass = "",
  className = "",
}: Props) {
  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={onChange}
      defaultOpen={isOpen}
      modal={true}
    >
      <Dialog.Portal>
        <Dialog.Overlay
          className={`
            fixed
            inset-0
            bg-neutral-500/30
            `}
        />
        <Dialog.Content
          className={cn(
            `
          fixed
          top-1/2
          left-1/2
          -translate-1/2
           flex
              flex-col  
              justify-center
            bg-neutral-800
            w-dvw
            max-w-[606px]
            h-dvh
            max-h-dvh
            p-7
            border-2
            border-neutral-900
            sm:h-auto
          `,
            className,
          )}
        >
          <Dialog.Title className={cn("text-center", titleClass)}>
            {title}
          </Dialog.Title>
          <Dialog.Description
            className={cn("text-center text-neutral-500", descriptionClass)}
          >
            {description}
          </Dialog.Description>

          {children}
          <Dialog.Close className="cursor-pointer text-[28px] absolute right-2 top-2">
            <IoCloseOutline />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
