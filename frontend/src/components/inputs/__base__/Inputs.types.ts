import type { InputHTMLAttributes, ReactNode } from "react";
import type {
  InputChangePayload,
  PartialRequired,
} from "../../../utils/types/index.types";
import type { ZodSchema } from "zod/v3";

export type InputProps<E = HTMLInputElement> = PartialRequired<
  Omit<InputHTMLAttributes<E>, "className" | "onChange"> & {
    label: ReactNode;
    onChange: (payload: InputChangePayload) => void;
    validationTrigger?: string | null;
    validation?: ZodSchema;
  },
  "name" | "value"
>;
