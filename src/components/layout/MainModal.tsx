import { IModalProps, Modal } from "../ui/Modal";

interface Props extends IModalProps {
  controls?: boolean;
  controlsFor?: string;
}

export function MainModal({
  children,
  controls,
  controlsFor = "",
  ...props
}: Props) {
  return (
    <Modal {...props}>
      <div className="splitter mb-0"></div>

      <div className="max-h-full overflow-y-scroll px-5 py-5">{children}</div>

      {controls && (
        <div>
          <div className="splitter mt-0"></div>
          <div className="flex gap-5 px-5">
            <button
              form={controlsFor}
              onClick={() => {
                props.onChange(false);
              }}
              className="w-full text-[20px] text-slate-200 font-semibold py-3 bg-accent rounded-xl border border-border-hover"
              type="reset"
            >
              Сancel
            </button>
            <button
              form={controlsFor}
              className="w-full text-[20px] text-white font-semibold py-3 bg-blue-600 rounded-xl "
              type="submit"
            >
              Submit
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
