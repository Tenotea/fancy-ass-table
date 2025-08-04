import { ChangeEvent, useEffect, useReducer, useState } from "react";
import type { InputChangePayload } from "../types/index.types";

type NamesTypeMap<T> = {
  [P in keyof T]: P;
};

export type PropertiesOf<T> = {
  [P in keyof T]: T[P];
};

export default function useFormData<T extends object>(initialState: T) {
  const [fieldNames, setFieldNames] = useState(
    {} as unknown as NamesTypeMap<T>
  );
  const [state, dispatch] = useReducer(reducer, initialState);

  function reducer(state: T, payload: InputChangePayload) {
    return {
      ...state,
      [payload.field]: payload.value,
    } as T;
  }

  function reset() {
    Object.keys(initialState).forEach((k) =>
      dispatch({
        field: k,
        value: "",
      })
    );
  }

  function setValues(payload: Partial<PropertiesOf<T>>) {
    Object.keys(payload).map((k) => {
      dispatch({
        field: k,
        value: (payload as Record<string, string>)[k],
      });
    });

    const _n: Record<string, string> = {};
    Object.keys({ ...state, ...payload }).forEach((k) => (_n[k] = k));
    setFieldNames(_n as unknown as NamesTypeMap<T>);
  }

  useEffect(() => {
    const _n: Record<string, string> = {};
    Object.keys(initialState).forEach((k) => (_n[k] = k));
    setFieldNames(_n as unknown as NamesTypeMap<T>);
  }, []);

  function handleNativeChange<T extends { name: string; value: string }>(
    e: ChangeEvent<T>
  ) {
    dispatch({
      field: e.currentTarget.name,
      value: e.currentTarget.value,
    });
  }

  return {
    formData: state,
    fieldNames,
    resetFormData: reset,
    handleChange: dispatch,
    handleNativeChange,
    setFields: setValues,
  };
}
