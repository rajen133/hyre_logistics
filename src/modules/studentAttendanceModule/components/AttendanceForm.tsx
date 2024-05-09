import React, { useMemo, useState } from "react";

import { getIconHelper } from "utils";
import { useFormikContext } from "formik";
import { MyCheckInput, MyTextField } from "components";
import { AttendanceStatusEnum, IconTypeEnum } from "interfaces";

import { StudentAttendanceFormInterface } from "../interface";
import "./styles.css";

function AttendanceForm() {
  const { values, setFieldValue } =
    useFormikContext<StudentAttendanceFormInterface>();
  const [sortStatus, setSortStatus] = useState(0); // 0=unsorted, 1=asc. sorted, 2=desc. sorted

  const isAllOnTime = useMemo(() => {
    let value = values?.attendances?.find(
      (e) => e?.status !== AttendanceStatusEnum.PRESENT,
    );
    if (value) {
      return false;
    } else {
      return true;
    }
  }, [values?.attendances]);

  const isAllLate = useMemo(() => {
    let value = values?.attendances?.find(
      (e) => e?.status !== AttendanceStatusEnum.LATE,
    );
    if (value) {
      return false;
    } else {
      return true;
    }
  }, [values?.attendances]);

  let CheckIcon = getIconHelper(IconTypeEnum.CHECK);
  let UnCheckIcon = getIconHelper(IconTypeEnum.UN_CHECK);
  let SortIcon = getIconHelper(IconTypeEnum.SORT);
  const checkAllHandler = async (checkAllLate) => {
    if (checkAllLate) {
      values?.attendances?.forEach((e, key) => {
        setFieldValue(`attendances.${key}.status`, AttendanceStatusEnum.LATE);
      });
    } else {
      values?.attendances?.forEach((e, key) => {
        setFieldValue(
          `attendances.${key}.status`,
          AttendanceStatusEnum.PRESENT,
        );
      });
    }
  };
  const onSortHandler = () => {
    let attendance = [...values?.attendances];
    if (sortStatus === 0 || sortStatus === 2) {
      // asc. sorted
      attendance = attendance?.sort((a, b) => {
        return a?.roll?.localeCompare(b?.roll);
      });
      setSortStatus(1);
    } else {
      // desc. sort
      attendance = attendance?.sort((a, b) => {
        return b?.roll?.localeCompare(a?.roll);
      });
      setSortStatus(2);
    }
    setFieldValue("attendances", attendance);
  };
  return (
    <table
      className={
        "studentAttendance table rounded-full text-left  text-[14px] rounded-md  table-auto overflow-x-scroll"
      }
    >
      <thead className={"select-none bg-gray-50 border-b-2 whitespace-nowrap"}>
        <th>
          <div className={"flex items-center gap-2"}>
            Roll No.{" "}
            <SortIcon
              onClick={onSortHandler}
              className={"text-gray-500 text-[18px] cursor-pointer"}
            />
          </div>
        </th>
        <th>Student Name</th>
        <th className={"cursor-pointer"} onClick={() => checkAllHandler(false)}>
          <div className={"flex items-center justify-center gap-2"}>
            {isAllOnTime ? (
              <CheckIcon className={"text-[20px] text-tBlue cursor-pointer"} />
            ) : (
              <UnCheckIcon
                className={"text-[20px] text-gray-300 cursor-pointer"}
              />
            )}
            On Time
          </div>
        </th>
        <th className={"cursor-pointer"} onClick={() => checkAllHandler(true)}>
          <div className={"flex items-center justify-center gap-2"}>
            {isAllLate ? (
              <CheckIcon className={"text-[20px] text-tBlue cursor-pointer"} />
            ) : (
              <UnCheckIcon
                className={"text-[20px] text-gray-300 cursor-pointer"}
              />
            )}
            Late
          </div>
        </th>
        <th>Remarks</th>
      </thead>
      <tbody>
        {values?.attendances?.map((e, key) => {
          return (
            <tr key={key}>
              <td className={"w-[20px] text-center"}>{e?.roll}.</td>

              <td>{e?.fullName}</td>
              <td>
                <div className={"flex justify-center"}>
                  <MyCheckInput
                    inputSize={"md"}
                    name={`attendances.${key}.status`}
                    defaultValue={1}
                  />
                </div>
              </td>
              <td>
                <div className={"flex justify-center"}>
                  <MyCheckInput
                    inputSize={"md"}
                    name={`attendances.${key}.status`}
                    defaultValue={2}
                  />
                </div>
              </td>
              <td>
                <MyTextField
                  placeholder={"Enter remarks"}
                  inputSize={"sm"}
                  name={`attendances.${key}.remarks`}
                />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default AttendanceForm;
