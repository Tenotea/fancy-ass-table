import type { BaseButtonProps } from "./BaseButton.types";

export default function useBaseButton(props: BaseButtonProps) {
  const { variant, size, fit, dashed, ...buttonProps } = props;

  function getVariantClassNames() {
    if (variant === "primary-00") {
      return "bg-primary-00 text-white";
    }
  }

  function getSizeClassNames() {
    if (size === "small") {
      return "px-4 py-2.5 text-xs font-normal rounded-md";
    }

    if (size === "medium") {
      return "px-5 py-3 text-xs font-medium rounded-lg";
    }

    if (size === "large") {
      return "px-5 py-3 text-sm font-medium rounded-lg";
    }
  }

  return {
    variant: getVariantClassNames(),
    size: getSizeClassNames(),
    fit,
    dashed,
    buttonProps,
  };
}
