import useSWR from "swr/immutable";
import { useForm } from "../../utils/hooks/useForm.hook";
import { EmployeesService } from "../../http/employees-api/employees-api.service";
import { SWRFetcher } from "../../utils/helpers/http.helpers";
import { useTab } from "../../utils/hooks/useTab";
import { useEffect, useMemo, useState } from "react";
import { socket, SocketEvents } from "../../utils/config/socket.config";
import { ListEmployeesDao } from "../../http/employees-api/employees-api.types";
import CheckboxInput from "../../components/inputs/checkbox-input/CheckboxInput";
import { TextInput } from "../../components/inputs/text-input/TextInput";
import { Icon } from "@iconify/react/dist/iconify.js";
import SelectInput from "../../components/inputs/select-input/SelectInput";

export default function useEmployeesTemplate() {
  const viewTab = useTab([
    { id: "compact", name: "humbleicons:view-list" },
    { id: "detailed", name: "material-symbols:view-list-rounded" },
  ]);

  const filter = useForm({
    initialFormData: {
      query: "",
      name: "",
      title: "",
      team: "",
      dateOfBirth: "",
      contact: "",
      address: "",
      role: "",
      page: "",
    },
  });

  const [selectedEmployees, setSelectedEmployees] = useState(
    new Map<string, string>()
  );

  const [liveEmployees, setLiveEmployees] = useState<
    ListEmployeesDao["employees"]
  >([]);

  const employeesData = useSWR(
    EmployeesService.ListEmployees.name,
    SWRFetcher(() => EmployeesService.ListEmployees())
  );

  const employeesInView = useMemo(
    () =>
      liveEmployees.concat(
        (employeesData.data?.data?.employees || []).slice(-liveEmployees)
      ),
    [liveEmployees.length, employeesData.data]
  );

  const tableColumns = [
    {
      id: "select",
      name: (
        <CheckboxInput
          label
          name="employees"
          onChange={handleSelectAllEmployees}
          value={
            employeesInView.length > 0 &&
            selectedEmployees.size === employeesInView.length
              ? "checked"
              : ""
          }
        />
      ),
    },
    {
      id: "name",
      name: (
        <div className="max-w-[150px]">
          <span className="block font-medium text-neutral-600 mb-1">Name</span>
          <TextInput
            label
            iconLeft={
              <span className="text-neutral-300 w-7 -mr-2 flex shrink-0">
                <Icon icon={"akar-icons:search"} className="m-auto size-4" />
              </span>
            }
            placeholder="Filter by name"
            name={filter.fieldNames.name}
            value={filter.formData.name}
            variant="xs"
            onChange={filter.handleChange}
          />
        </div>
      ),
    },
    {
      id: "position",
      name: (
        <div className="font-normal max-w-[200px]">
          <span className="block font-medium text-neutral-600 mb-1">
            Job Title
          </span>
          <SelectInput
            label
            placeholder="Click to select an option"
            name={filter.fieldNames.title}
            value={filter.formData.title}
            variant="xs"
            onChange={filter.handleChange}
          />
        </div>
      ),
    },
    {
      id: "team",
      name: (
        <div className="font-normal max-w-[100px]">
          <span className="block font-medium text-neutral-600 mb-1">Team</span>
          <SelectInput
            label
            placeholder="Click to select an option"
            name={filter.fieldNames.team}
            value={filter.formData.team}
            variant="xs"
            onChange={filter.handleChange}
          />
        </div>
      ),
    },
    {
      id: "dateOfBirth",
      name: (
        <div className="font-normal max-w-[150px]">
          <span className="block font-medium text-neutral-600 mb-1">
            Date of Birth
          </span>
          <TextInput
            label
            type="date"
            placeholder="Click to select an option"
            name={filter.fieldNames.dateOfBirth}
            value={filter.formData.dateOfBirth}
            variant="xs"
            onChange={filter.handleChange}
          />
        </div>
      ),
    },
    {
      id: "email",
      name: (
        <div className="font-normal max-w-[200px]">
          <span className="block font-medium text-neutral-600 mb-1">
            Contact
          </span>
          <TextInput
            label
            type="search"
            iconLeft={
              <span className="text-neutral-300 w-7 -mr-2 flex shrink-0">
                <Icon icon={"akar-icons:search"} className="m-auto size-4" />
              </span>
            }
            placeholder="Email or phone number"
            name={filter.fieldNames.contact}
            value={filter.formData.contact}
            variant="xs"
            onChange={filter.handleChange}
          />
        </div>
      ),
    },
    {
      id: "address",
      name: (
        <div className="font-normal max-w-[150px]">
          <span className="block font-medium text-neutral-600 mb-1">
            Address
          </span>
          <TextInput
            label
            placeholder="Enter an address"
            type="search"
            iconLeft={
              <span className="text-neutral-300 w-7 -mr-2 flex shrink-0">
                <Icon icon={"akar-icons:search"} className="m-auto size-4" />
              </span>
            }
            name={filter.fieldNames.address}
            value={filter.formData.address}
            variant="xs"
            onChange={filter.handleChange}
          />
        </div>
      ),
    },
    {
      id: "status",
      name: (
        <div className="font-normal max-w-[100px]">
          <span className="block font-medium text-neutral-600 mb-1">Role</span>
          <SelectInput
            label
            placeholder="Click to select an option"
            name={filter.fieldNames.role}
            value={filter.formData.role}
            variant="xs"
            onChange={filter.handleChange}
          />
        </div>
      ),
    },
    { id: "options", name: "" },
  ];

  function handleEmployeeCreated(
    employee: ListEmployeesDao["employees"][number]
  ) {
    setLiveEmployees((employees) => [employee, ...employees]);
  }

  function handleSelectEmployee(
    employee: ListEmployeesDao["employees"][number]
  ) {
    setSelectedEmployees((employees) => {
      const map = new Map(employees);
      if (map.has(employee.id)) {
        map.delete(employee.id);
      } else {
        map.set(employee.id, employee.id);
      }

      return map;
    });
  }

  function handleSelectAllEmployees() {
    setSelectedEmployees((employees) => {
      if (employees.size === employeesInView.length) {
        return new Map();
      } else {
        const map = new Map(employees);
        employeesInView.forEach((employee) => {
          map.set(employee.id, employee.id);
        });
        return map;
      }
    });
  }

  useEffect(() => {
    socket.on(SocketEvents.EmployeeCreated, handleEmployeeCreated);
    return () => {
      socket.off(SocketEvents.EmployeeCreated, handleEmployeeCreated);
    };
  }, []);

  return {
    filter,
    tableColumns,
    viewTab,
    employees: employeesInView,
    isFetchingEmployees: !employeesData.data && !employeesData.error,
    selectedEmployees,
    handleSelectEmployee,
  };
}
