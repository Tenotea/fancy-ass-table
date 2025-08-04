import { Icon } from "@iconify/react/dist/iconify.js";
import type { DropDownControllerProps } from "./DropDownController.types";
import useDropDownController from "./useDropDownController";

export default function DropDownController(props: DropDownControllerProps) {
  const h = useDropDownController(props);
  return (
    <div ref={h.dropDownRef as never} className="relative w-full h-full">
      <button
        onClick={(e) => {
          e.stopPropagation();
          h.toggleOptionsOpen();
        }}
        type="button"
        className="w-full h-full"
        style={{ textAlign: "unset" }}
      >
        {props.children}
      </button>

      {h.isOptionsOpen && (
        <ul
          className="absolute bg-neutral-100 border border-neutral-200 rounded-md z-20 shadow-xl w-full max-h-[210px] overflow-auto"
          style={{
            top: props.top ?? undefined,
            bottom: props.bottom ?? undefined,
            right: props.right ?? undefined,
            left: props.left ?? undefined,
            minWidth: props.width ?? 180,
          }}
        >
          {(!props.options || props.options.length === 0) && (
            <li className="text-neutral-400 text-xs text-center py-3 px-5">
              <Icon
                icon={"lucide:info"}
                className="size-4 mx-auto text-neutral-300 mb-1"
              />
              There are no options at this moment.
            </li>
          )}

          {props.options?.map((option) => (
            <li
              key={option.id}
              className="py-2 px-3 hover:bg-opacity-5 bg-white bg-opacity-0 text-xs font-semibold cursor-pointer border-white border-opacity-5 border-b last:border-none"
              onClick={() => !option.disabled && h.handleOptionClick(option)}
            >
              <div className="flex items-start gap-2.5">
                {option.icon}
                <div>
                  {option.description ? (
                    <>
                      <p className="text-xs">{option.name}</p>
                      <span className="block mt-0.5 font-medium text-details leading-4">
                        {option.description}
                      </span>
                    </>
                  ) : (
                    <span className="font-medium">{option.name}</span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
