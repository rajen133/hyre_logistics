import React from "react";
import { FieldArray, useFormikContext } from "formik";

import { MyButton, MyInput, MyTable } from "components";
import {
  AppIconType,
  IPackageInvoiceItem,
  ITableColumns,
  IUserPackageOrderPayload,
} from "interfaces";

import { ChargesValues } from "../../formikValues";

export const ExtraChargesForm = ({ isPriceFieldsLocked }: { isPriceFieldsLocked?: boolean }) => {
  const { values } = useFormikContext<IUserPackageOrderPayload>();

  return (
    <FieldArray
      name={"charges"}
      render={({ push, remove, insert }) => {
        const tableColumns: ITableColumns<IPackageInvoiceItem>[] = [
          {
            title: "Title",
            render: (_value, _record, index) => (
              <MyInput
                inputSize={"large"}
                name={`charges.${index}.title`}
                isRequired
                placeholder={"Enter title"}
                disabled={isPriceFieldsLocked}
              />
            ),
          },
          {
            title: "Description",
            ellipsis: true,
            render: (_value, _record, index) => (
              <div>
                <MyInput
                  placeholder={"Enter description"}
                  inputSize={"large"}
                  name={`charges.${index}.description`}
                  disabled={isPriceFieldsLocked}
                />
              </div>
            ),
          },
          {
            title: "Amount",
            ellipsis: true,
            render: (_value, _record, index) => (
              <div>
                <MyInput
                  placeholder={"0.00"}
                  inputType={"number"}
                  inputSize={"large"}
                  name={`charges.${index}.amount`}
                  disabled={isPriceFieldsLocked}
                />
              </div>
            ),
          },
          {
            title: "",
            render: (_value, _record, index) => (
              <div className={"flex  gap-2"}>
                <MyButton
                  size={"small"}
                  variant={"outlined"}
                  color={"red"}
                  iconType={AppIconType.DELETE}
                  disabled={isPriceFieldsLocked}
                  onClick={() => remove(index)}
                />
                <MyButton
                  size={"small"}
                  variant={"outlined"}
                  color={"blue"}
                  iconType={AppIconType.ADD}
                  disabled={isPriceFieldsLocked}
                  onClick={() => insert(index + 1, ChargesValues())}
                />
              </div>
            ),
          },
        ];

        if (values?.charges?.length < 1) {
          return (
            <div className={"sticky bottom-0 z-10 w-fit pt-2"}>
              <MyButton
                color={"blue"}
                variant={"filled"}
                size={"middle"}
                name={"Additional Charges"}
                iconType={AppIconType.ADD}
                disabled={isPriceFieldsLocked}
                onClick={() => push(ChargesValues())}
              />
            </div>
          );
        }

        return (
          <div className={`bg-white rounded-3xl p-4 flex flex-col gap-4`}>
            <div className={"font-semibold text-base"}>Additional Charges</div>
            <div className={"flex flex-col gap-2"}>
              <MyTable columns={tableColumns} data={values?.charges} />
            </div>
          </div>
        );
      }}
    />
  );
};
