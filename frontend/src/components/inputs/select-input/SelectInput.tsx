/* eslint-disable @typescript-eslint/no-unused-vars */
import { Icon } from "@iconify/react/dist/iconify.js";
import DropDownController from "../../controllers/drop-down-controller/DropDownController";
import { TextInput } from "../text-input/TextInput";
import { SelectInputProps } from "./SelectInput.types";
import useSelectInput from "./useSelectInput";

export default function SelectInput(props: SelectInputProps) {
  const h = useSelectInput(props);
  const { value, comboBox, ...inputProps } = props;
  return (
    <DropDownController
      onSelect={h.handleSelect}
      options={h.options}
      top={
        props.variant === "xs" ? 30 : typeof props.label === "boolean" ? 50 : 62
      }
    >
      <TextInput
        {...inputProps}
        value={h.selectedOption?.name || props.value}
        label={props.label || <>&nbsp;</>}
        iconRight={
          <span className="flex px-1.5">
            <Icon
              icon={props.value ? "lets-icons:close-round" : "quill:expand"}
              width={16}
              onClick={h.handleClearSelection}
              className="text-neutral-500 m-auto"
            />
          </span>
        }
        readOnly={!props.comboBox}
        style={
          !props.comboBox
            ? { outline: "none", cursor: "pointer", ...(props.style || {}) }
            : props.style
        }
      />
    </DropDownController>
  );
}
