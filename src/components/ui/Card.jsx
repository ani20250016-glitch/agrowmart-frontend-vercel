// src/components/ui/Card.jsx
import React from "react";
import { cn } from "../../utils/helpers";

export function Card({ children, className }) {
  return <div className={cn("bg-white rounded-lg shadow-lg p-6 transition-shadow hover:shadow-xl", className)}>{children}</div>;
}
