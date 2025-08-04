import type { ReactNode } from "react";
import type { ListItem } from "../../../utils/types/index.types";

export type DropDownControllerProps = {
  children: ReactNode;
  onSelect?: (payload: ListItem) => void;
  options?: ListItem[];
  width?: number;
  top?: number | string;
  left?: number | string;
  right?: number | string;
  bottom?: number | string;
};
