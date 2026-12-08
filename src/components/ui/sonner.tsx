import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, XIcon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      position="top-right"
      offset={{ top: 100, right: 24 }}
      closeButton
      icons={{
        success: <CircleCheckIcon className="size-6" />,
        close: <XIcon className="size-6" />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-max items-center gap-2 rounded-lg border border-success bg-success-bg px-6 py-3 text-base leading-6 font-semibold text-success",
          closeButton: "order-last ml-2 cursor-pointer",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
