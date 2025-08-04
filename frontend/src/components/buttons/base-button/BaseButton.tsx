import type { BaseButtonProps } from "./BaseButton.types";
import useBaseButton from "./useBaseButton";

export default function BaseButton(props: BaseButtonProps) {
  const h = useBaseButton(props);
  return (
    <button
      className={`w-full flex items-center gap-1.5 flex-shrink-0 disabled:cursor-not-allowed ${
        h.size
      } ${h.variant} ${h.fit ? "max-w-max" : "w-full"} ${
        h.dashed ? "border-dashed border-2" : ""
      }`}
      {...h.buttonProps}
    />
  );
}
