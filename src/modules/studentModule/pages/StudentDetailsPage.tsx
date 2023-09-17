import React, { useContext, useEffect } from "react";
import { Outlet, useParams } from "react-router-dom";
import { PageTemplate } from "templates";
import {
  AcademicHistoryInterface,
  IconTypeEnum,
  ParamsStringEnum,
} from "interfaces";
import { TabComponent } from "components";

import { StudentContext } from "../context";
import { getIconHelper } from "utils";
import { OptionContext } from "../../../context";
import { PageLinks } from "../../../routes";

function StudentDetails() {
  const params = useParams<ParamsStringEnum>();
  const id = params.id;
  const {
    studentDetails,

    handlers: { getStudentDetailsHandler },
  } = useContext(StudentContext);
  const {
    optionObjects: {
      yearOptionsObject,
      gradeOptionsObject,
      sectionOptionsObject,
    },
  } = useContext(OptionContext);
  const PhoneIcon = getIconHelper(IconTypeEnum.PHONE);
  const UserIcon = getIconHelper(IconTypeEnum.USER);
  const RelationIcon = getIconHelper(IconTypeEnum.RELATION);
  const getYearAcademicDetails = (): AcademicHistoryInterface => {
    let academicDetails = studentDetails?.academic_histories?.find(
      (e) => yearOptionsObject[e?.year_id]?.status === 1
    );
    if (!academicDetails) {
      academicDetails =
        studentDetails?.academic_histories?.length > 0 &&
        studentDetails?.academic_histories[0];
    }

    return academicDetails;
  };
  console.log(studentDetails);
  const academicDetails = getYearAcademicDetails();
  useEffect(() => {
    if (id) {
      getStudentDetailsHandler(id);
    }
  }, [id]);
  const tabs = [
    {
      title: "General",
      pathName: "",
    },
    {
      title: "Family",
      pathName: "family",
    },
    {
      title: "Academic History",
      pathName: "academicHistory",
    },
    {
      title: "Additional",
      pathName: "additional",
    },
    {
      title: "Documents",
      pathName: "document",
    },
  ];
  return (
    <PageTemplate
      title={"Student"}
      haveBackPath={{
        path: PageLinks.student.viewStudent,
        name: "Students Page",
      }}
      breadcrumb={[
        {
          name: "Student",
        },
        {
          name: "Profile",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between"}>
          <div className={"flex items-center gap-4"}>
            {academicDetails?.image ? (
              <img
                src={academicDetails?.image}
                className={
                  "flex items-center justify-center w-[90px] h-[90px]  object-cover bg-gray-50 text-white rounded-full"
                }
              />
            ) : (
              <div
                className={
                  "flex items-center justify-center w-[90px] h-[90px] bg-primary text-white rounded-full"
                }
              >
                <b className={"text-[26px]"}>
                  {studentDetails?.first_name?.charAt(0)}{" "}
                  {studentDetails?.last_name?.charAt(0)}
                </b>
              </div>
            )}
            <div className={"flex flex-col gap-4 text-black"}>
              <div className={"flex flex-col"}>
                <span className={"text-[12px]"}>
                  {studentDetails?.name_in_nepali}{" "}
                  {` (${academicDetails?.registration_no})`}
                </span>
                <b className={"text-[18px] font-displayBold"}>
                  {studentDetails?.first_name} {studentDetails?.middle_name}{" "}
                  {studentDetails?.last_name}
                </b>
              </div>

              <div
                className={
                  "flex items-center gap-10 text-[14px] text-gray-500 "
                }
              >
                <span>
                  Year:{" "}
                  {yearOptionsObject[academicDetails?.year_id]?.name || "-"}
                </span>{" "}
                <span>
                  Grade:{" "}
                  {gradeOptionsObject[academicDetails?.grade_id]?.name || "-"}
                </span>{" "}
                <span>
                  Section:{" "}
                  {sectionOptionsObject[academicDetails?.grade_id]?.name || "-"}
                </span>{" "}
                <span>Roll No: {academicDetails?.roll_no || "-"}</span>
              </div>
            </div>
          </div>
          <div>
            <div
              className={
                "flex flex-col gap-1 bg-gray-50 rounded-md p-2 px-3 min-w-[350px] text-[14px]  "
              }
            >
              <b className={"pb-1 text-red-500"}>Emergency Contact</b>
              <div className={"flex items-center gap-2"}>
                <UserIcon />
                <span>
                  {studentDetails?.emergency_contact_person_name}
                </span>{" "}
              </div>
              <div className={"flex items-center gap-2"}>
                <PhoneIcon />
                <span>
                  {studentDetails?.emergency_contact_person_contact_no}
                </span>
              </div>
              <div className={"flex items-center gap-2"}>
                <RelationIcon />
                <span>{studentDetails?.emergency_contact_person_relation}</span>
              </div>
            </div>
          </div>
        </div>

        <TabComponent tabs={tabs} />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default StudentDetails;
