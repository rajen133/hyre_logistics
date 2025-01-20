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
import { OptionContext } from "context";
import { PageLinks } from "routes";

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
      informationOptionsObject,
    },
  } = useContext(OptionContext);
  const PhoneIcon = getIconHelper(IconTypeEnum.PHONE);
  const UserIcon = getIconHelper(IconTypeEnum.USER);
  const RelationIcon = getIconHelper(IconTypeEnum.RELATION);
  const BloodIcon = getIconHelper(IconTypeEnum.BLOOD_GROUP);

  const getYearAcademicDetails = (): AcademicHistoryInterface => {
    let academicDetails = studentDetails?.academic_histories?.find(
      (e) => yearOptionsObject[e?.year_id]?.status === 1,
    );
    if (!academicDetails) {
      academicDetails =
        studentDetails?.academic_histories?.length > 0 &&
        studentDetails?.academic_histories[0];
    }

    return academicDetails;
  };
  const academicDetails = getYearAcademicDetails();
  useEffect(() => {
    if (id) {
      getStudentDetailsHandler(id);
    }
  }, [id]);
  const tabs = [
    {
      title: "Personal",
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
      title: "Academic History Graph",
      pathName: "academicHistoryGraph",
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
        name: "Back",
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
          {/*student card*/}
          <div>
            <div
              className={
                "flex  gap-4 bg-white p-3 border-2 border-gray-100 rounded-md min-w-[450px]"
              }
            >
              <div className={"flex flex-col gap-2 items-center"}>
                {academicDetails?.image ? (
                  <img
                    alt={"student"}
                    src={academicDetails?.image}
                    className={
                      "flex items-center justify-center w-[90px] h-[90px]  object-cover bg-gray-50  rounded-md"
                    }
                  />
                ) : (
                  <div
                    className={
                      "flex items-center justify-center w-[90px] h-[90px] bg-primary text-white rounded-md"
                    }
                  >
                    <b className={"text-[26px]"}>
                      {studentDetails?.first_name?.charAt(0)}{" "}
                      {studentDetails?.last_name?.charAt(0)}
                    </b>
                  </div>
                )}
              </div>
              <div
                className={
                  "flex flex-col items-start gap-3 text-[14px] text-primary"
                }
              >
                <div className={"flex items-center gap-2"}>
                  <b className={"text-[14px] "}>
                    {studentDetails?.first_name} {studentDetails?.middle_name}{" "}
                    {studentDetails?.last_name}
                  </b>
                  {studentDetails?.name_in_nepali && (
                    <b className={"text-[12px]"}>
                      ({studentDetails?.name_in_nepali})
                    </b>
                  )}
                </div>
                <div className={"flex items-center gap-14"}>
                  <div>
                    <b>Grade: </b>
                    <span>
                      {gradeOptionsObject[academicDetails?.grade_id]?.name}
                      {` ${
                        sectionOptionsObject[academicDetails?.section_id]?.name
                          ? sectionOptionsObject[academicDetails?.section_id]
                              ?.name
                          : ""
                      }`}
                    </span>
                  </div>
                  <div>
                    <b>Roll No: </b>
                    <span> {academicDetails?.roll_no || "-"}</span>
                  </div>
                </div>
                <div>
                  <b>Registration no.: </b>
                  <span>{academicDetails?.registration_no || "-"}</span>
                </div>
              </div>
            </div>
          </div>
          {/*emergency */}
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
                  {studentDetails?.emergency_contact_person_name || "-"}
                </span>{" "}
              </div>
              <div className={"flex items-center gap-2"}>
                <PhoneIcon />
                <span>
                  {studentDetails?.emergency_contact_person_contact_no || "-"}
                </span>
              </div>
              <div className={"flex items-center gap-2"}>
                <RelationIcon />
                <span>
                  {informationOptionsObject?.[
                    studentDetails?.emergency_contact_person_relation
                  ]?.sub_category || "-"}
                </span>
              </div>
              <div className={"flex items-center gap-2"}>
                <BloodIcon />
                <span>{studentDetails?.blood_group || "-"}</span>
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
