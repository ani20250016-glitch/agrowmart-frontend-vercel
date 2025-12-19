// src/components/ui/Button.jsx
import React from "react";
import { cn } from "../../utils/helpers";
import { Slot } from "@radix-ui/react-slot";
import { Send } from "lucide-react";

const buttonVariants = {
  default: "bg-[#d4d400]text-white hover:[#d4d400] transition-all rounded-md px-4 py-2 inline-flex items-center justify-center gap-2",
  outline: "border border-[#d4d400] text-[#d4d400] hover:[#d4d400] hover:text-white transition-all rounded-md px-4 py-2 inline-flex items-center justify-center gap-2",
};

export function Button({ variant = "default", size, asChild = false, className, children, ...props }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp className={cn(buttonVariants[variant], className)} {...props}>
      {children}
    </Comp>
  );
}
