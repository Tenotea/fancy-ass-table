import type { FormEvent } from "react";
import { useState } from "react";
import useFormData from "./useFormData.hook";
import { ZodObject, ZodType } from "zod";

export type ZRawShapeOf<T> = {
  [property in keyof T]: ZodType<T[property]>;
};

export interface UseFormParams<T> {
  initialFormData: T;
  validationSchema?:
    | ((formData: T) => ZodObject<ZRawShapeOf<T>>)
    | ZodObject<ZRawShapeOf<T>>;
  onSubmit?: (formData: T, reset: VoidFunction) => Promise<void>;
}

export function useForm<T extends object>(params: UseFormParams<T>) {
  const form = useFormData(params.initialFormData);
  const [timestamp, setTimeStamp] = useState<number | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  async function validate() {
    try {
      setValidationError(null);
      if (!params.validationSchema) return;
      if (typeof params.validationSchema == "object")
        await params.validationSchema.parseAsync(form.formData);
      else {
        await params.validationSchema(form.formData).parseAsync(form.formData);
      }
      return null;
    } catch (error: unknown) {
      const errorMessage = (error as Error).message.toString();
      setValidationError(errorMessage);
      return errorMessage;
    }
  }

  async function handleSubmit(e?: FormEvent) {
    setTimeStamp(Date.now());
    if (e) e.preventDefault();
    const validationFailed = await validate();
    if (params.onSubmit && !validationFailed) {
      await params.onSubmit(form.formData, form.resetFormData);
    }
  }

  return {
    ...form,
    resetFormData () {
      form.resetFormData();
      setValidationError(null);
    },
    submissionTimestamp: timestamp,
    handleSubmit,
    validationError,
    validationSchema:
      typeof params.validationSchema == "object"
        ? params.validationSchema?.shape
        : params.validationSchema?.(form.formData)?.shape,
    validate,
  };
}
