"use client";
import { forwardRef, type ButtonHTMLAttributes } from "react";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "quiet" };
export const PixelButton = forwardRef<HTMLButtonElement, Props>(function PixelButton({ children, className = "", variant = "primary", type = "button", ...props }, ref) {
  return <button ref={ref} type={type} className={`pixel-button pixel-button--${variant} ${className}`} {...props}>{children}</button>;
});
