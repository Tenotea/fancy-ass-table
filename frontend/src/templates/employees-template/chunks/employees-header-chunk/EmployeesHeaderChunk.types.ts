import { useForm } from "../../../../utils/hooks/useForm.hook";
import { useTab } from "../../../../utils/hooks/useTab";

export type EmployeesHeaderChunkProps = {
  filter: ReturnType<typeof useForm<{ query: string }>>;
  view: ReturnType<typeof useTab>;
};
