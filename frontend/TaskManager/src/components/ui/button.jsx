import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"
import { cn } from "../../lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-[#522B5B] to-[#854F6C] text-white hover:from-[#2B124C] hover:to-[#522B5B] shadow-lg hover:shadow-xl transition-all duration-300",
        destructive: "bg-red-500 text-white hover:bg-red-600",
        outline: "border-2 border-[#DFB6B2] bg-transparent text-[#522B5B] hover:bg-[#DFB6B2] hover:text-[#522B5B]",
        secondary: "bg-gradient-to-r from-[#DFB6B2] to-[#FBE4D8] text-[#522B5B] hover:from-[#FBE4D8] hover:to-[#DFB6B2]",
        ghost: "hover:bg-[#DFB6B2]/20 text-[#522B5B]",
        link: "text-[#522B5B] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button, buttonVariants }
