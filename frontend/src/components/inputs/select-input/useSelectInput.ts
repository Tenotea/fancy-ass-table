import { useEffect, useState } from "react";
import { SelectInputProps } from "./SelectInput.types";
import { ListItem } from "../../../utils/types/index.types";

export default function useSelectInput(props: SelectInputProps) {
  const [options, setOptions] = useState<Array<ListItem>>(props.options || []);
  const [selectedOption, setSelectedOption] = useState<ListItem | undefined>(
    undefined
  );

  useEffect(() => {
    const __selected = props.options?.find(
      (option) => option.id === props.value
    );
    setSelectedOption(__selected);

    if (!props.comboBox && !__selected) {
      const searchResult = props.options?.filter((opt) =>
        opt.name.toLowerCase().startsWith(props.value?.toString().toLowerCase())
      );
      setOptions(searchResult ?? []);
    }

    setOptions(props.options || []);
  }, [props.value, props.options]);

  function handleSelect(option: ListItem) {
    props.onChange({
      field: props.name,
      value: option.id,
    });
  }

  function handleClearSelection() {
    if (props.value) {
      props.onChange({
        field: props.name,
        value: "",
      });
    }
  }

  return {
    options: options.map((opt) => ({
      ...opt,
      action() {
        props.onChange({
          field: props.name,
          value: opt.id,
        });
      },
    })),
    selectedOption,
    handleClearSelection,
    handleSelect,
  };
}
