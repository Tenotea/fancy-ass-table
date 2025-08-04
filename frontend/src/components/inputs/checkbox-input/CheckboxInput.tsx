import { InputProps } from "../__base__/Inputs.types";

export default function CheckboxInput(props: InputProps) {
  return (
    <label htmlFor={props.id} className="inline-flex items-center gap-2">
      <div className="relative flex items-center justify-center cursor-pointer">
        <input
          id={props.id}
          type="checkbox"
          onChange={() =>
            props.onChange({
              field: props.name,
              value: props.value ? "" : props.name,
            })
          }
          onClick={(e) => e.stopPropagation()}
          checked={!!props.value}
          className="peer relative size-4 cursor-pointer appearance-none rounded border border-neutral-300 transition-all checked:border-primary-yellow checked:bg-primary-00 checked:border-none"
        />
        <span className="absolute text-white transition-opacity opacity-0 pointer-events-none top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 peer-checked:opacity-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-3.5 w-3.5"
            viewBox="0 0 20 20"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            ></path>
          </svg>
        </span>
      </div>

      {typeof props.label !== "boolean" && props.label && (
        <p className="text-sm text-neutral-400 font-medium">{props.label}</p>
      )}
    </label>
  );
}
