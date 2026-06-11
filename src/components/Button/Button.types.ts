import { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant */
  variant?: ButtonVariant;
  /** Size of the button */
  size?: ButtonSize;
  /** Show loading spinner */
  loading?: boolean;
  /** Stretch to full container width */
  fullWidth?: boolean;
  /** Icon placed before label */
  leftIcon?: ReactNode;
  /** Icon placed after label */
  rightIcon?: ReactNode;
  children?: ReactNode;
}
