// src/components/ui/Textarea.jsx
import React from "react";
import { cn } from "../../utils/helpers";

export function Textarea({ className, ...props }) {
  return (
    <textarea
      className={cn(
        "w-full px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none resize-none min-h-[120px] transition-all disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
      {...props}
    />
  );
}
