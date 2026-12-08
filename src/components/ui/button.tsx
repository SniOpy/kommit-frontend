import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex cursor-pointer shrink-0 items-center justify-center border whitespace-nowrap transition-opacity outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "rounded-sm border-primary bg-linear-to-r from-primary to-primary-end px-3 py-2 text-sm leading-5 sm:px-4 sm:py-3 sm:text-base sm:leading-6 font-semibold text-primary-foreground hover:opacity-80",
        secondary:
          "rounded-sm border-primary bg-white px-3 py-2 text-sm leading-5 sm:px-4 sm:py-3 sm:text-base sm:leading-6 font-semibold text-brand-text hover:opacity-70",
        tertiary:
          "gap-2 rounded-lg border-transparent bg-white py-3 pr-3 pl-4 text-base leading-6 font-semibold text-grey-blue hover:opacity-70 [&_svg]:size-6",
        large:
          "h-[43px] w-full rounded-sm border-transparent bg-linear-[132.93deg] from-primary to-primary-end text-sm leading-5 font-bold tracking-[-0.35px] text-primary-foreground drop-shadow-xs disabled:opacity-30",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
)

function Button({
  className,
  variant = "primary",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
