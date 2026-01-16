import React from "react";
import { JSX } from "react/jsx-runtime";  
type Props = {
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
};

export function Container({
  children,
  as: Component = "div",
  className = "",
}: Props) {
  return (
    <Component className={`max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </Component>
  );
}
