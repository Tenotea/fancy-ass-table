import { Icon } from "@iconify/react/dist/iconify.js";
import DropDownController from "../../../../components/controllers/drop-down-controller/DropDownController";
import { TextInput } from "../../../../components/inputs/text-input/TextInput";
import DashboardHeaderChunk from "../../../../layouts/dashboard-layout/chunks/dashboard-header-chunk/DashboardHeaderChunk";
import { EmployeesHeaderChunkProps } from "./EmployeesHeaderChunk.types";
import BaseButton from "../../../../components/buttons/base-button/BaseButton";

export default function EmployeesHeaderChunk(props: EmployeesHeaderChunkProps) {
  return (
    <DashboardHeaderChunk title="Employees">
      <div className="flex items-center justify-between gap-2">
        <form className="w-full max-w-lg" onSubmit={props.filter.handleSubmit}>
          <TextInput
            label
            type="search"
            name={props.filter.fieldNames.query}
            onChange={props.filter.handleChange}
            value={props.filter.formData.query}
            placeholder="Search..."
            iconLeft={
              <div className="w-full max-w-[130px] border-r border-neutral-200">
                <DropDownController top={"100%"}>
                  <p className="flex items-center justify-between w-full pl-3 pr-2 text-neutral-500">
                    All Categories
                    <Icon icon={"quill:expand"} className="text-neutral-400" />
                  </p>
                </DropDownController>
              </div>
            }
            iconRight={
              <button className="bg-primary-00/10 hover:bg-primary-00 text-neutral-400 hover:text-white h-[38px] w-10 flex rounded-r-md shrink-0 transition-colors duration-150">
                <Icon icon={"akar-icons:search"} className="m-auto size-4" />
              </button>
            }
          />
        </form>

        <div className="items-center gap-2 hidden sm:flex [&>button]:hidden [&>button]:md:flex">
          <ul className="h-9 flex items-stretch rounded-md border border-neutral-200">
            {props.view.tabs.map((view) => (
              <li
                key={view.id}
                className={`not-last:border-r not-last:border-neutral-200 flex px-2 cursor-pointer transition-colors duration-100 ${
                  view.id === props.view.activeTab
                    ? "text-primary-00 bg-primary-00/5"
                    : "text-neutral-300 hover:text-neutral-400"
                }`}
                onClick={() => props.view.handleTabChange(view)}
              >
                <Icon
                  icon={view.name}
                  className="m-auto size-5 transition-colors duration-100"
                />
              </li>
            ))}
          </ul>
          <BaseButton fit size="small" variant="primary-00">
            <Icon icon={"fe:plus"} className="size-4" />
            Add Employee
          </BaseButton>
        </div>
      </div>
    </DashboardHeaderChunk>
  );
}
