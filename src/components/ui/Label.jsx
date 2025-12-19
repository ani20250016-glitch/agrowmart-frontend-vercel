// src/components/ui/Label.jsx
import React from "react";
import { cn } from "../../utils/helpers";

export function Label({ className, children, ...props }) {
  return (
    <label className={cn("block text-sm font-medium text-gray-700 mb-1", className)} {...props}>
      {children}
    </label>
  );
}
