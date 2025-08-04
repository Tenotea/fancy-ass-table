import { ButtonHTMLAttributes } from "react";

export type BaseButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "className"
> & {
  variant?: "primary-00";
  size?: "small" | "medium" | "large";
  fit?: boolean;
  dashed?: boolean;
};
