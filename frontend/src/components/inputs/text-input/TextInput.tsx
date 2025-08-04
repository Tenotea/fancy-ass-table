/* eslint-disable @typescript-eslint/no-unused-vars */
import { TextInputProps } from "./TextInput.types";
import { useTextInput } from "./useTextInput";

export function TextInput(props: TextInputProps) {
  const {
    validationTrigger,
    validation,
    label,
    type,
    onChange,
    name,
    iconLeft,
    iconRight,
    placeholder,
    variant,
    ...inputProps
  } = props;

  const { inputType, validationError, handleChange, parentRef } =
    useTextInput(props);

  return (
    <div ref={parentRef} className="w-full">
      {typeof label !== "boolean" && (
        <label
          htmlFor={name}
          className="flex items-center text-xs tracking-tight text-neutral-500 gap-2 mb-1"
        >
          {props.label}
        </label>
      )}
      <div
        className={`relative border bg-transparent text-xs border-neutral-200 flex items-stretch ${
          variant === "xs" ? "h-7 rounded" : "h-10 rounded-md"
        }`}
        style={inputProps.style}
      >
        {props.iconLeft && props.iconLeft}
        <input
          {...inputProps}
          className={`block grow disabled:cursor-not-allowed disabled:opacity-70 disabled:bg-gray-100 text-ellipsis bg-transparent font-normal placeholder:text-neutral-300 text-neutral-600 w-full ${
            variant === "xs" ? "px-2" : "px-3"
          }`}
          type={inputType}
          onChange={handleChange}
          placeholder={props.placeholder}
        />
        {props.iconRight && props.iconRight}
      </div>
      {validationError != null && (
        <p className={"leading-none mt-0.5"}>
          <span className={"text-xs leading-none font-medium text-red-400"}>
            {validationError}
          </span>
        </p>
      )}
    </div>
  );
}
