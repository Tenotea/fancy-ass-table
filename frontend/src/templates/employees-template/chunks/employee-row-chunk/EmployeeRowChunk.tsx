import { useAutoAnimate } from "@formkit/auto-animate/react";
import { TextInput } from "../../../../components/inputs/text-input/TextInput";
import { EmployeeRowChunkProps } from "./EmployeeRowChunk.types";
import { useEmployeeRowChunk } from "./useEmployeeRowChunk";
import SelectInput from "../../../../components/inputs/select-input/SelectInput";
import BaseButton from "../../../../components/buttons/base-button/BaseButton";

export default function EmployeeRowChunk(props: EmployeeRowChunkProps) {
  const [animateRef] = useAutoAnimate();
  const h = useEmployeeRowChunk(props);

  return (
    <tbody ref={animateRef}>
      <tr
        className={`border-b border-neutral-100 cursor-pointer transition-colors ${
          h.isExpanded
            ? "shadow-sm shadow-neutral-100"
            : "hover:bg-primary-01/5"
        }`}
        style={{ verticalAlign: "top" }}
        onClick={h.toggleExpanded}
      >
        {props.columns.map((column) => (
          <td
            key={column.id}
            className="py-2.5 pl-4 last:pr-4 first:align-middle last:align-middle first:min-w-0 not-last:min-w-[150px]"
          >
            {h.rowData[column.id]}
          </td>
        ))}
      </tr>
      {h.isExpanded && (
        <tr>
          <td colSpan={"100%" as never}>
            <form
              onSubmit={h.form.handleSubmit}
              className="grid grid-cols-5 bg-primary-01/3 p-4 gap-4 border-l-2 border-primary-01"
            >
              <div className="grid gap-4">
                <TextInput
                  label="First Name"
                  name={h.form.fieldNames.name}
                  value={h.form.formData.name}
                  onChange={h.form.handleChange}
                />
                <TextInput
                  label="Last Name"
                  name={h.form.fieldNames.surname}
                  value={h.form.formData.surname}
                  onChange={h.form.handleChange}
                />
              </div>
              <div className="grid gap-4">
                <SelectInput
                  label="Role"
                  name={h.form.fieldNames.position}
                  value={h.form.formData.position}
                  onChange={h.form.handleChange}
                />
                <SelectInput
                  label="Years of Experience"
                  placeholder="Click to select"
                  name={h.form.fieldNames.experience}
                  value={h.form.formData.experience}
                  onChange={h.form.handleChange}
                />
              </div>
              <div className="grid gap-4">
                <SelectInput
                  label="Team"
                  name={h.form.fieldNames.team}
                  value={h.form.formData.team}
                  onChange={h.form.handleChange}
                />
                <TextInput
                  label="Date of Birth"
                  placeholder="Click to select"
                  type="date"
                  name={h.form.fieldNames.dateOfBirth}
                  value={h.form.formData.dateOfBirth}
                  onChange={h.form.handleChange}
                />
              </div>
              <div className="grid gap-4">
                <TextInput
                  label="Email Address"
                  name={h.form.fieldNames.emailAddress}
                  value={h.form.formData.emailAddress}
                  onChange={h.form.handleChange}
                />
                <TextInput
                  label="Mobile Number"
                  placeholder="+1-(000)-000-000"
                  name={h.form.fieldNames.phoneNumber}
                  value={h.form.formData.phoneNumber}
                  onChange={h.form.handleChange}
                />
              </div>
              <div className="grid gap-4">
                <TextInput
                  label="Home Address"
                  name={h.form.fieldNames.address}
                  value={h.form.formData.address}
                  onChange={h.form.handleChange}
                />
                <SelectInput
                  label="Employment type"
                  placeholder="Click to select an option"
                  name={h.form.fieldNames.employmentType}
                  value={h.form.formData.employmentType}
                  onChange={h.form.handleChange}
                />
              </div>
              <div className="self-end">
                <BaseButton variant="primary-00" size="medium" fit>
                  Save changes
                </BaseButton>
              </div>
            </form>
          </td>
        </tr>
      )}
    </tbody>
  );
}
