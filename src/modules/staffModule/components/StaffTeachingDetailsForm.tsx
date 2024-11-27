import React from "react";
import { FieldArray, useFormikContext } from "formik";

import { MyButton } from "components";

import { IconTypeEnum } from "interfaces";

import { StaffTeachingFormInterface } from "../interface";
import { StaffTeachingDetailsFormikValues } from "../helpers";
import { GradeGroupForm } from "contents";
import { string } from "yup";

function StaffTeachingDetailsForm({ year_id }) {
  const { values } = useFormikContext<StaffTeachingFormInterface>();
  return (
    <div className={"flex flex-col gap-5"}>
      <FieldArray
        name={"data"}
        render={({ insert, remove }) => {
          return (
            <>
              {values?.data?.length > 0 && (
                <table
                  className={
                    "table text-left  w-full text-[14px] rounded-md  table-auto border-t"
                  }
                >
                  <tbody>
                    {values?.data?.map((e, key) => {
                      return (
                        <DataRowComponent
                          year_id={year_id}
                          insert={insert}
                          remove={remove}
                          index={key}
                          key={key}
                        />
                      );
                    })}
                  </tbody>
                </table>
              )}
            </>
          );
        }}
      />
    </div>
  );
}

const DataRowComponent = ({
  index,
  insert,
  remove,
  year_id,
}: {
  index: number;
  year_id: string;
  insert: any;
  remove(index: number): any;
}) => {
  const { setFieldValue } = useFormikContext<any>();
  return (
    <tr className={"table_row"}>
      <td>{index + 1}.</td>
      <td>
        <div className={"flex items-center gap-2"}>
          <GradeGroupForm
            inputSize={"sm"}
            grade={{
              onChange: async (value: string) => {
                await setFieldValue(`data.${index}.subject_id`, []);
              },
            }}
            stream={{
              onChange: async (value: string) => {
                await setFieldValue(`data.${index}.subject_id`, []);
              },
            }}
            level={{
              onChange: async (value: string) => {
                await setFieldValue(`data.${index}.subject_id`, []);
              },
            }}
            prefixName={`data.${index}.`}
            grade_subject={{
              hide: false,
              isNotRequired: false,
            }}
            year={{
              hide: true,
            }}
            showLabel={true}
          />
        </div>
      </td>
      <td>
        <div className={"flex items-center gap-2"}>
          <MyButton
            isOutline
            size={"sm"}
            iconType={IconTypeEnum.ADD}
            onClick={() =>
              insert(
                index + 1,
                StaffTeachingDetailsFormikValues.rowsValues({
                  year_id: year_id,
                }),
              )
            }
          />
          {index !== 0 && (
            <MyButton
              isOutline
              colorType={"danger"}
              size={"sm"}
              iconType={IconTypeEnum.DELETE}
              onClick={() => remove(index)}
            />
          )}
        </div>
      </td>
    </tr>
  );
};
export default StaffTeachingDetailsForm;
