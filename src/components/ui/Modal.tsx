import * as Dialog from "@radix-ui/react-dialog";
import { IoCloseOutline } from "react-icons/io5";
import { cn } from "utils/cn";
import { motion, AnimatePresence } from "framer-motion";
export interface IModalProps {
  children?: React.ReactNode;
  isOpen?: boolean;
  onChange: (e: boolean) => void;
  title?: string;
  titleClass?: string;
  descriptionClass?: string;
  description?: string;
  className?: string;
  id?: string;
  animationType?: AnimationType;
}
type AnimationType = "scale";
const contentVariants = {
  scale: {
    initial: { x: "-50%", y: "-50%", scale: 0.9, opacity: 0 },
    animate: { x: "-50%", y: "-50%", scale: 1, opacity: 1 },
    exit: { x: "-50%", y: "-50%", scale: 0.9, opacity: 0 },
  },
};
const overlayVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export function Modal({
  children,
  isOpen = false,
  onChange,
  title = "",
  description = "",
  titleClass = "",
  descriptionClass = "",
  className = "",
  id = "",
  animationType = "scale",
}: IModalProps) {
  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={onChange}
      defaultOpen={isOpen}
      modal={true}
    >
      <AnimatePresence>
        {isOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                variants={overlayVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-neutral-500/30"
              />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              id={id}
              onPointerDownOutside={(e) => e.preventDefault()}
            >
              <motion.div
                variants={contentVariants[animationType]}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ type: "spring", duration: 0.4, bounce: 0 }}
                className={cn(
                  `
          fixed
          top-1/2
          left-1/2
           flex
              flex-col  
              justify-center
            w-dvw
            max-w-[606px]
            h-dvh
            max-h-dvh
            p-7
            sm:h-auto
            bg-card border border-border sm:rounded-xl sm:max-h-[80dvh] py-5 px-0
          `,
                  className,
                )}
              >
                <Dialog.Title
                  className={cn(
                    "text-center text-[28px] font-bold text-foreground",
                    titleClass,
                  )}
                >
                  {title}
                </Dialog.Title>
                <Dialog.Description
                  className={cn(
                    "text-center text-[20px] text-muted leading-none",
                    descriptionClass,
                  )}
                >
                  {description}
                </Dialog.Description>
                {children}
                <Dialog.Close className="cursor-pointer text-[28px] absolute right-2 top-2">
                  <IoCloseOutline />
                </Dialog.Close>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
