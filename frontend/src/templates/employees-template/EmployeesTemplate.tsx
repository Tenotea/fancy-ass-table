import DashboardLayout from "../../layouts/dashboard-layout/DashboardLayout";
import useEmployeesTemplate from "./useEmployeesTemplate";
import EmployeesHeaderChunk from "./chunks/employees-header-chunk/EmployeesHeaderChunk";
import EmployeeRowChunk from "./chunks/employee-row-chunk/EmployeeRowChunk";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import ReactPaginate from "react-paginate";
import { Icon } from "@iconify/react/dist/iconify.js";

export default function EmployeesTemplate() {
  const h = useEmployeesTemplate();
  const [animateRef] = useAutoAnimate();

  return (
    <DashboardLayout>
      <EmployeesHeaderChunk view={h.viewTab} filter={h.filter} />

      <section className="px-2 overflow-auto hidden-scroll">
        <table ref={animateRef} className="w-full overflow-auto">
          <thead>
            <tr className="text-left text-sm border-y border-neutral-100">
              {h.tableColumns.map((column) => (
                <th
                  key={column.id}
                  className="py-2.5 pl-4 first:align-bottom last:align-bottom"
                >
                  {column.name}
                </th>
              ))}
            </tr>
          </thead>

          {h.employees.map((employee) => (
            <EmployeeRowChunk
              key={employee.id}
              isSelected={h.selectedEmployees.has(employee.id)}
              columns={h.tableColumns as never}
              employee={employee}
              onSelect={() => h.handleSelectEmployee(employee)}
            />
          ))}
        </table>
      </section>

      <section className="flex items-center justify-between pt-4 pb-6 px-4 flex-wrap gap-4">
        <p className="text-sm text-neutral-500 text-center max-w-max mx-auto sm:mx-0">
          Showing{" "}
          <span className="font-semibold text-neutral-800">
            1-{h.employees.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-neutral-800">
            {170 + h.employees.length}
          </span>{" "}
          entries
        </p>

        <ReactPaginate
          pageRangeDisplayed={1}
          pageCount={10}
          className="w-full sm:max-w-max flex justify-between"
          onPageChange={(payload) =>
            h.filter.handleChange({
              field: "page",
              value: payload.selected.toString(),
            })
          }
          containerClassName="flex gap-0.5 items-center justify-between"
          breakLabel={
            <li className="size-6 text-gray-400 hidden sm:flex">
              <Icon icon={"mage:dots-horizontal"} className="size-4 m-auto" />
            </li>
          }
          pageLinkClassName="size-6 text-gray-400 hover:bg-primary-01/10 hover:text-primary-01 rounded-md cursor-pointer items-center justify-center text-xs cursor-pointer hidden sm:flex"
          nextLabel={
            <>
              Next <Icon icon={"akar-icons:chevron-right"} />
            </>
          }
          nextLinkClassName="bg-neutral-100 text-xs font-medium text-neutral-700 pl-3 pr-1.5 py-1.5 rounded flex items-center gap-1 cursor-pointer max-w-max"
          previousLabel={
            <>
              <Icon icon={"akar-icons:chevron-left"} />
              Previous
            </>
          }
          previousLinkClassName="bg-neutral-100 text-xs font-medium text-neutral-700 pr-3 pl-1.5 py-1.5 rounded flex items-center gap-1 cursor-pointer max-w-max"
          renderOnZeroPageCount={null}
        />
      </section>
    </DashboardLayout>
  );
}
