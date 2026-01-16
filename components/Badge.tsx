import React from "react";

type Props = {
  children: React.ReactNode;
  variant?: "default" | "info" | "success" | "warning";
  className?: string;
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: Props) {
  const base =
    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border";

  const variants = {
    default: "border-slate-300 text-slate-700 bg-white",
    info: "border-blue-200 text-blue-700 bg-blue-50",
    success: "border-emerald-200 text-emerald-700 bg-emerald-50",
    warning: "border-amber-200 text-amber-800 bg-amber-50",
  };

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
