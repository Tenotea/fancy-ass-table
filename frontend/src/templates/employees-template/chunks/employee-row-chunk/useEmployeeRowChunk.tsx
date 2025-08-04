import { Icon } from "@iconify/react/dist/iconify.js";
import DropDownController from "../../../../components/controllers/drop-down-controller/DropDownController";
import CheckboxInput from "../../../../components/inputs/checkbox-input/CheckboxInput";
import { useForm } from "../../../../utils/hooks/useForm.hook";
import { ReactNode, useEffect, useState } from "react";
import dayjs from "dayjs";
import { EmployeeRowChunkProps } from "./EmployeeRowChunk.types";

export function useEmployeeRowChunk(props: EmployeeRowChunkProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const form = useForm({
    initialFormData: {
      name: "",
      surname: "",
      position: "",
      experience: "",
      team: "",
      dateOfBirth: "",
      emailAddress: "",
      phoneNumber: "",
      address: "",
      employmentType: "",
    },
  });

  const rowData: Record<string, ReactNode> = {
    select: (
      <CheckboxInput
        label
        name={props.employee.id}
        onChange={props.onSelect}
        value={props.isSelected ? props.employee.id : ""}
      />
    ),
    name: (
      <>
        <p className="text-sm text-primary-01 font-medium">
          {props.employee.firstName} {props.employee.lastName}
        </p>
        <span className="text-xs block text-neutral-400 mt-0.5">
          {props.employee.id}
        </span>
      </>
    ),
    position: (
      <>
        <p className="text-sm text-neutral-600">{props.employee.jobTitle}</p>
        <span className="text-xs block text-neutral-400 mt-0.5">
          {props.employee.yearsOfExperience} years
        </span>
      </>
    ),
    team: (
      <p className="text-sm text-neutral-600">{props.employee.teamNumber}</p>
    ),
    dateOfBirth: (
      <p className="text-sm text-neutral-600">
        {dayjs(props.employee.dateOfBirth).format("MMM DD, YYYY")}
      </p>
    ),
    email: (
      <>
        <a
          href={`mailto:${props.employee.emailAddress}`}
          className="text-sm truncate text-primary-01 font-medium hover:underline block max-w-max"
          onClick={(e) => e.stopPropagation()}
        >
          {props.employee.emailAddress}
        </a>
        <a
          href={`tel:${props.employee.phoneNumber}`}
          className="text-xs block truncate text-neutral-400 hover:underline max-w-max"
          onClick={(e) => e.stopPropagation()}
        >
          {props.employee.phoneNumber}
        </a>
      </>
    ),
    address: (
      <p className="text-sm text-neutral-500">{props.employee.homeAddress}</p>
    ),
    status: (
      <p className="text-sm text-neutral-500">{props.employee.jobType}</p>
    ),
    options: (
      <div className="group ml-auto max-w-min">
        <DropDownController right={0}>
          <span className="flex h-7 w-6 rounded-md group-hover:bg-neutral-200 auto text-neutral-600">
            <Icon icon={"mage:dots"} className="size-4 m-auto" />
          </span>
        </DropDownController>
      </div>
    ),
  };

  function toggleExpanded() {
    setIsExpanded(!isExpanded);
  }

  useEffect(() => {
    form.setFields({
      address: props.employee.homeAddress,
      dateOfBirth: props.employee.dateOfBirth,
      emailAddress: props.employee.emailAddress.toLowerCase(),
      employmentType: props.employee.jobType,
      experience: props.employee.yearsOfExperience.toString(),
      name: props.employee.firstName,
      surname: props.employee.lastName,
      phoneNumber: props.employee.phoneNumber,
      position: props.employee.jobTitle,
      team: props.employee.teamNumber.toString(),
    });
  }, []);

  return { form, rowData, isExpanded, toggleExpanded };
}
