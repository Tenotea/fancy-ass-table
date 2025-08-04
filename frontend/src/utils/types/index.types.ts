import type { ReactNode } from "react";

export type PartialRequired<T, K extends keyof T> = T & {
  [P in K]-?: T[P];
};

export type InputChangePayload = {
  field: string;
  value: string;
};

export type ListItem = {
  id: string;
  name: string;
  description?: string;
  disabled?: boolean;
  icon?: ReactNode;
  action?<T>(args: T): void;
  image?: string;
  component?(): ReactNode;
};
