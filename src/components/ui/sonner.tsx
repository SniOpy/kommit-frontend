import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, XIcon } from "lucide-react"

const TOAST_OFFSET_TOP_PX = 100
const TOAST_OFFSET_RIGHT_PX = 24

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      position="top-right"
      offset={{ top: TOAST_OFFSET_TOP_PX, right: TOAST_OFFSET_RIGHT_PX }}
      closeButton
      icons={{
        success: <CircleCheckIcon className="size-6" />,
        close: <XIcon className="size-6" />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-max max-w-[calc(100vw-48px)] wrap-anywhere items-center gap-2 rounded-lg border border-success bg-success-bg px-6 py-3 text-base leading-6 font-semibold text-success",
          closeButton: "order-last ml-2 cursor-pointer",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
