import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  { variants: { variant: { default: "bg-primary text-primary-foreground hover:bg-[#db3e16] hover:-translate-y-0.5", outline: "border-2 border-primary bg-transparent text-foreground hover:bg-primary hover:text-white", ghost: "hover:bg-orange-50 hover:text-primary dark:hover:bg-white/10" }, size: { default: "h-12 px-7", sm: "h-10 px-5", lg: "h-14 px-9 text-base", icon: "size-11" } }, defaultVariants: { variant: "default", size: "default" } },
);

function Button({ className, variant, size, asChild = false, ...props }: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
export { Button, buttonVariants };
