import React, { useContext } from "react";
import { FieldArray, useFormikContext } from "formik";

import { MyButton, MyCheckInput, MySelectField } from "components";
import {
  decodeGradeSubjectOptionsHandler,
  decodeStaffOptionsHandler,
  GradeGroupFormik,
} from "utils";
import { OptionContext } from "context";
import { IconTypeEnum, StaffInterface } from "interfaces";
import { useOptionHook } from "hooks";

import {
  TeachingDetailsFormInterface,
  TeachingDetailsRowFormInterface,
} from "../interface";
import { TeachingDetailsFormikValues } from "../helpers";

function TeachingDetailsForm() {
  const { values } = useFormikContext<TeachingDetailsFormInterface>();

  return (
    <div className={"flex flex-col gap-5"}>
      <FieldArray
        name={"data"}
        render={({ insert, remove }) => {
          return (
            <>
              {values?.year_id &&
                values?.grade_id &&
                values?.data?.length > 0 && (
                  <table
                    className={
                      "table  text-left  w-full text-[14px] rounded-md  table-auto "
                    }
                  >
                    <thead className={"table_head"}>
                      <tr>
                        <th>SN</th>
                        <th>Staff</th>
                        <th>Subject</th>
                        <th>Class Teacher</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {values?.data.map((e, key) => {
                        return (
                          <DataRowComponent
                            insert={insert}
                            remove={remove}
                            index={key}
                            key={key}
                            rowDetails={e}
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
  rowDetails,
}: {
  index: number;
  insert: any;
  remove(index: number);
  rowDetails?: TeachingDetailsRowFormInterface;
}) => {
  const {
    options: { staffOptions },
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);
  const { values } = useFormikContext<TeachingDetailsFormInterface>();

  const { gradeSubjectOptions } = useOptionHook({
    ...GradeGroupFormik.initialValue(values),
    fetchGradeSubject: true,
  });

  const getRemainingStaffOptionsHandler = (): StaffInterface[] => {
    const currentRowValue = values?.data?.[index]?.staff_id;
    let tempValues = values?.data?.filter(
      (e) => e?.staff_id !== currentRowValue,
    );
    const remainingOptions = staffOptions?.filter(
      (e) => !tempValues?.some((_e) => _e?.staff_id === e?.id),
    );
    return remainingOptions;
  };
  const remainingStaffOptions = getRemainingStaffOptionsHandler();
  return (
    <tr className={"table_row"}>
      <td>{index + 1}.</td>
      <td>
        <MySelectField
          inputSize={"sm"}
          option={{
            selectOptions: decodeStaffOptionsHandler(remainingStaffOptions),
            defaultLabel: "Select staff",
          }}
          name={`data.${index}.staff_id`}
        />
      </td>
      <td className={"w-[60%]"}>
        <MySelectField
          inputSize={"sm"}
          option={{
            selectOptions: decodeGradeSubjectOptionsHandler(
              gradeSubjectOptions,
              subjectOptionsObject,
            ),
            defaultLabel: "Select subject",
          }}
          name={`data.${index}.subject_id`}
        />
      </td>
      <td>
        <div className={"flex justify-center"}>
          <MyCheckInput
            disabled={rowDetails?.staff_id ? false : true}
            name={"class_teacher"}
            defaultValue={rowDetails?.staff_id}
            iconType={IconTypeEnum.RADIO}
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
              insert(index + 1, TeachingDetailsFormikValues.rowsValues())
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
export default TeachingDetailsForm;
