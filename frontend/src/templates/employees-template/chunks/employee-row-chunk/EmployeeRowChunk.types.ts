import { ListItem } from "../../../../utils/types/index.types";
import { ListEmployeesDao } from "../../../../http/employees-api/employees-api.types";

export type EmployeeRowChunkProps = {
  isSelected: boolean;
  employee: ListEmployeesDao["employees"][number];
  columns: Array<ListItem & { children?: ListItem[] }>;
  onSelect: VoidFunction;
};
