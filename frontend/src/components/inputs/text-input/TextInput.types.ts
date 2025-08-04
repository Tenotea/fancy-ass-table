import { InputHTMLAttributes, ReactNode } from "react";
import {
  InputChangePayload,
  PartialRequired,
} from "../../../utils/types/index.types";
import { ZodSchema } from "zod/v3";

export type TextInputProps = PartialRequired<
  Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "onChange"> & {
    label: ReactNode;
    onChange: (payload: InputChangePayload) => void;
    validationTrigger?: string | null;
    validation?: ZodSchema;
    iconLeft?: ReactNode;
    iconRight?: ReactNode;
    variant?: "xs";
  },
  "name" | "value"
>;
