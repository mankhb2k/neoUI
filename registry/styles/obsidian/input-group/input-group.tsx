import type { ButtonHTMLAttributes, ComponentPropsWithRef, HTMLAttributes } from "react";
import styles from "./input-group.module.css";

export type InputGroupAddonAlign = "inline-start" | "inline-end" | "block-start" | "block-end";
export type InputGroupButtonVariant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
export type InputGroupButtonSize = "xs" | "icon-xs" | "sm" | "icon-sm";

export function InputGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="group"
      {...props}
      data-slot="input-group"
      className={[styles.group, className].filter(Boolean).join(" ")}
    />
  );
}

export function InputGroupInput({ className, ...props }: ComponentPropsWithRef<"input">) {
  return (
    <input
      {...props}
      data-slot="input-group-control"
      className={[styles.input, className].filter(Boolean).join(" ")}
    />
  );
}

export function InputGroupTextarea({ className, ...props }: ComponentPropsWithRef<"textarea">) {
  return (
    <textarea
      {...props}
      data-slot="input-group-control"
      className={[styles.textarea, className].filter(Boolean).join(" ")}
    />
  );
}

export interface InputGroupAddonProps extends HTMLAttributes<HTMLDivElement> {
  align?: InputGroupAddonAlign;
}

export function InputGroupAddon({ align = "inline-start", className, ...props }: InputGroupAddonProps) {
  return (
    <div
      {...props}
      data-slot="input-group-addon"
      data-align={align}
      className={[styles.addon, className].filter(Boolean).join(" ")}
    />
  );
}

export function InputGroupText({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      data-slot="input-group-text"
      className={[styles.text, className].filter(Boolean).join(" ")}
    />
  );
}

export interface InputGroupButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: InputGroupButtonVariant;
  size?: InputGroupButtonSize;
}

export function InputGroupButton({
  variant = "ghost",
  size = "xs",
  type = "button",
  className,
  ...props
}: InputGroupButtonProps) {
  return (
    <button
      {...props}
      type={type}
      data-slot="input-group-button"
      data-variant={variant}
      data-size={size}
      className={[styles.button, className].filter(Boolean).join(" ")}
    />
  );
}
