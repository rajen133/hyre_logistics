import React, { memo, useContext, useMemo } from "react";
import { useFormikContext } from "formik";
import { useNavigate } from "react-router-dom";

import {
  MySelectField,
  MyTextField,
  UserTableProfile,
  VirtualTableComponent,
} from "components";
import { PageLinks } from "routes";
import { OptionContext } from "context";
import { GradeGroupForm } from "contents";
import { decodeHouseOptionsHandler } from "utils";

import { AssignStudentDetailsFormInterface } from "../interfaces";

const AssignRollNumberForm = memo(() => {
  const navigate = useNavigate();
  const { values, errors } =
    useFormikContext<AssignStudentDetailsFormInterface>();
  const {
    options: { houseOptions },
  } = useContext(OptionContext);
  const isUpgradeGrade = values?.type === "upgrade_grade";
  const isUpgradeHouse = values?.type === "upgrade_house";
  const students = useMemo(() => {
    return values?.students;
  }, [values?.students?.length]);

  return useMemo(() => {
    return (
      <VirtualTableComponent
        height={400}
        headers={[
          "SN.",
          "Student",
          isUpgradeHouse
            ? "Upgrade House"
            : isUpgradeGrade
              ? "Upgrade Grade"
              : "Assign Roll Number",
        ]}
        totalCount={students.length}
        itemContent={(index) => {
          const student = students[index];
          if (!student) return null;
          return (
            <>
              <td className={"w-[2%]"}>{index + 1}.</td>
              <td className={"w-[30%]"}>
                <UserTableProfile
                  user_id={student?.id}
                  onClick={() =>
                    navigate(PageLinks.student.viewStudentDetails(student?.id))
                  }
                  details={{
                    firstName: student?.first_name,
                    middleName: student?.middle_name,
                    lastName: student?.last_name,
                    profile: student?.image,
                  }}
                />
              </td>
              {isUpgradeHouse ? (
                <td className={"w-full"}>
                  <div className={"w-[200px]"}>
                    <MySelectField
                      inputSize={"sm"}
                      name={`students.${index}.house_id`}
                      option={{
                        selectOptions: decodeHouseOptionsHandler(houseOptions),
                      }}
                    />
                  </div>
                </td>
              ) : isUpgradeGrade ? (
                <td className={"w-full"}>
                  <div className={"grid grid-cols-5 gap-2"}>
                    <GradeGroupForm
                      prefixName={`students.${index}.`}
                      inputSize={"sm"}
                      year={{ hide: true }}
                    />
                  </div>
                </td>
              ) : (
                <td>
                  <div className={"w-[200px]"}>
                    <MyTextField
                      inputSize={"sm"}
                      placeholder={"Enter roll number"}
                      name={`students.${index}.roll_no`}
                    />
                  </div>
                </td>
              )}
            </>
          );
        }}
      />
    );
  }, [students, values?.type]);
});

export default AssignRollNumberForm;
