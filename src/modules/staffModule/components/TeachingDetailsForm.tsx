import React, { useContext, useEffect } from "react";
import { FieldArray, useFormikContext } from "formik";

import { MyButton, MySelectField } from "components";
import {
  decodeGradeLevelOptionsHandler,
  decodeGradeOptionsHandler,
  decodeGradeSubjectOptionsHandler,
  decodeSectionOptionsHandler,
  decodeStaffOptionsHandler,
  decodeStreamOptionsHandler,
  decodeYearOptionsHandler,
} from "utils";
import { OptionContext } from "context";
import { GradeInterface, IconTypeEnum } from "interfaces";
import { useOptionHook } from "hooks";

import {
  TeachingDetailsFormInterface,
  TeachingDetailsRowFormInterface,
} from "../interface";
import { TeachingDetailsFormikValues } from "../helpers";
import { StaffContext } from "../context";

function TeachingDetailsForm() {
  const {
    options: { staffOptions, yearOptions },
  } = useContext(OptionContext);
  const {
    teachingDetails,
    handlers: { getTeachingDetailsHandler },
  } = useContext(StaffContext);

  const { values, setFieldValue } =
    useFormikContext<TeachingDetailsFormInterface>();
  useEffect(() => {
    if (values?.staff_id && values?.year_id) {
      setFieldValue("data", [TeachingDetailsFormikValues.rowsValues()]);
      getTeachingDetailsHandler(values?.staff_id, values?.year_id);
    }
  }, [values?.year_id, values?.staff_id]);
  const groupTeachingDetailsHandler = async () => {
    let gradeGroupData: {
      [grade_id: string]: TeachingDetailsRowFormInterface;
    } = {};
    teachingDetails?.forEach((e) => {
      const value = gradeGroupData?.[e?.grade_id];
      if (value) {
        let isSectionAlready = value?.section_id?.some(
          (f) => f === e?.section_id
        );
        let isSubjectAlready = value?.subject_id?.some(
          (f) => f === e?.subject_id
        );
        if (!isSectionAlready) {
          value.section_id.push(e?.section_id);
        }
        if (!isSubjectAlready) {
          value.subject_id.push(e?.subject_id);
        }
      } else {
        gradeGroupData[e?.grade_id] = {
          section_id: [e?.section_id],
          grade_id: e?.grade_id,
          subject_id: [e?.subject_id],
        };
      }
    });
    await setFieldValue("data", Object.values(gradeGroupData));
  };
  useEffect(() => {
    if (!teachingDetails?.length) setFieldValue("data", []);
    groupTeachingDetailsHandler();
  }, [teachingDetails]);
  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-4 gap-3 items-start"}>
        <MySelectField
          option={{ selectOptions: decodeYearOptionsHandler(yearOptions) }}
          name={"year_id"}
          label={"Year"}
          inputSize={"sm"}
        />
        <MySelectField
          option={{ selectOptions: decodeStaffOptionsHandler(staffOptions) }}
          name={"staff_id"}
          label={"Staff"}
          inputSize={"sm"}
        />
      </div>
      <FieldArray
        name={"data"}
        render={({ insert, remove }) => {
          return (
            <>
              {values?.data?.length === 0 && values?.staff_id && (
                <div>
                  <MyButton
                    onClick={() =>
                      insert(0, TeachingDetailsFormikValues.rowsValues())
                    }
                    size={"sm"}
                    isOutline
                    iconType={IconTypeEnum.ADD}
                    name={"Assign Subjects"}
                  />
                </div>
              )}
              {values?.staff_id && values?.year_id && values?.data?.length > 0 && (
                <table
                  className={
                    "table rounded-full text-left  w-full text-[14px] rounded-md  table-auto "
                  }
                >
                  <thead className={"table_head"}>
                    <th>SN</th>
                    <th>Grade</th>
                    <th>Level</th>
                    <th>Stream</th>
                    <th>Section</th>
                    <th>Subject</th>
                    <th></th>
                  </thead>
                  <tbody>
                    {values?.data.map((e, key) => {
                      return (
                        <DataRowComponent
                          rowDetails={e}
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
  rowDetails,
}: {
  index: number;
  insert: any;
  remove(index: number);
  rowDetails: TeachingDetailsRowFormInterface;
}) => {
  const {
    options: { gradeOptions },
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);
  const { values, setFieldValue } =
    useFormikContext<TeachingDetailsFormInterface>();

  const {
    getSectionOptionsHandler,
    getStreamOptionsHandler,
    getGradeLevelOptionsHandler,
    gradeSubjectOptions,
  } = useOptionHook({
    gradeID: rowDetails?.grade_id,
    yearID: values?.year_id,
    fetchGradeSubject: true,
  });
  const streamOptions = getStreamOptionsHandler(rowDetails?.grade_id);
  const levelOptions = getGradeLevelOptionsHandler(rowDetails?.grade_id);
  const sectionOptions = getSectionOptionsHandler(rowDetails?.grade_id);
  const getRemainingGradesOptionsHandler = (): GradeInterface[] => {
    const currentRowValue = values?.data?.[index]?.grade_id;
    let tempValues = values?.data?.filter(
      (e) => e?.grade_id !== currentRowValue
    );
    const remainingOptions = gradeOptions?.filter(
      (e) => !tempValues?.some((_e) => _e?.grade_id === e?.id)
    );
    return remainingOptions;
  };
  const remainingGradeOptions = getRemainingGradesOptionsHandler();
  return (
    <tr className={"table_row"}>
      <td>{index + 1}.</td>
      <td>
        <MySelectField
          inputSize={"sm"}
          option={{
            selectOptions: decodeGradeOptionsHandler(remainingGradeOptions),
            defaultLabel: "Select grade",
            callbackHandler(value) {
              setFieldValue(`data.${index}.section_id`, []);
              setFieldValue(`data.${index}.subject_id`, []);
            },
          }}
          name={`data.${index}.grade_id`}
        />
      </td>
      <td>
        <MySelectField
          inputSize={"sm"}
          option={{
            selectOptions: decodeGradeLevelOptionsHandler(levelOptions),
            defaultLabel: "Select level",
          }}
          name={`data.${index}.level_id`}
        />
      </td>
      <td>
        <MySelectField
          inputSize={"sm"}
          option={{
            selectOptions: decodeStreamOptionsHandler(streamOptions),
            defaultLabel: "Select stream",
          }}
          name={`data.${index}.stream_id`}
        />
      </td>
      <td>
        <MySelectField
          inputSize={"sm"}
          option={{
            selectOptions: decodeSectionOptionsHandler(sectionOptions),
            defaultLabel: "Select section",
          }}
          name={`data.${index}.section_id`}
        />
      </td>
      <td>
        <MySelectField
          inputSize={"sm"}
          option={{
            selectOptions: decodeGradeSubjectOptionsHandler(
              gradeSubjectOptions,
              subjectOptionsObject
            ),
            defaultLabel: "Select subject",
          }}
          name={`data.${index}.subject_id`}
        />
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
