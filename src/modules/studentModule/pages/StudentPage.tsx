import React, { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext, OptionContext } from "context";
import { usePageQueryHook } from "hooks";
import { PageTemplate } from "templates";
import { getIconHelper, searchArrayObjectHandler } from "utils";
import {
  BusinessPermissionEnum,
  IconTypeEnum,
  StudentInterface,
} from "interfaces";
import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TableComponent,
} from "components";

import { StudentTableColumns, UpgradeGradeModel } from "../components";
import { StudentContext } from "../context";
import {
  StudentAttributeStatusInterface,
  StudentAttributeEnum,
} from "../interfaces";
import Popup from "reactjs-popup";
import { exportStudentHandler } from "../helpers";

function StudentPage() {
  const navigate = useNavigate();
  const [query] = useSearchParams();
  const selectedUserType = query.get("user_type");
  const [selectedStudents, setSelectedStudents] = useState<StudentInterface[]>(
    [],
  );
  const {
    year_id,
    grade_id,
    section_id,
    level_id,
    stream_id,
    search,
    school_id,
  } = usePageQueryHook();
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  let CheckIcon = getIconHelper(IconTypeEnum.CHECK);
  let UnCheckIcon = getIconHelper(IconTypeEnum.UN_CHECK);
  let SettingIcon = getIconHelper(IconTypeEnum.SETTING);
  const [attributeStatus, setAttributeStatus] =
    useState<StudentAttributeStatusInterface>({
      show_house: false,
      show_grade: true,
      show_roll_no: true,
      show_blood_group: false,
      show_dob: false,
      show_gender: false,
      show_name: true,
      show_nationality: false,
      show_permanent_address: false,
      show_temporary_location: false,
      show_emergency_contact_no: true,
      show_contact: true,
    });
  const AttributeNameValue = {
    Name: StudentAttributeEnum.NAME,
    Grade: StudentAttributeEnum.GRADE,
    "Roll No.": StudentAttributeEnum.ROLL_NO,
    Contact: StudentAttributeEnum.CONTACT,
    ...(profileDetails?.preference?.features?.show_house
      ? { House: StudentAttributeEnum.HOUSE }
      : {}),
    "Emergency Contact": StudentAttributeEnum.EMERGENCY_CONTACT_NO,
    Nationality: StudentAttributeEnum.NATIONALITY,
    DOB: StudentAttributeEnum.DOB,
    "Permanent Address": StudentAttributeEnum.PERMANENT_ADDRESS,
    "Temporary Address": StudentAttributeEnum.TEMPORARY_ADDRESS,
    "Blood Group": StudentAttributeEnum.BLOOD_GROUP,
    Gender: StudentAttributeEnum.GENDER,
  };
  const onChangeAttributeHandler = (attribute: StudentAttributeEnum) => {
    let tempAttribute = { ...attributeStatus };
    tempAttribute[attribute] = !tempAttribute?.[attribute];
    setAttributeStatus(tempAttribute);
  };
  const {
    students,
    isLoading,
    handlers: { getStudentsHandler, createUserHandler },
  } = useContext(StudentContext);
  const {
    optionObjects: {
      sectionOptionsObject,
      gradeOptionsObject,
      gradeLevelOptionsObject,
      streamOptionsObject,
      houseOptionsObject,
      informationOptionsObject,
    },
  } = useContext(OptionContext);
  const pageQuery = {
    year_id,
    grade_id,
    section_id,
    level_id,
    stream_id,
    tenant_id: school_id,
  };
  const StudentTable = StudentTableColumns({ pageQuery, attributeStatus });
  const selectedCreatableStudents = useMemo(() => {
    return selectedStudents?.filter((e) => !e?.username)?.map((e) => e?.id);
  }, [selectedStudents]);

  const onCreateUserHandler = () => {
    if (selectedCreatableStudents?.length > 0) {
      createUserHandler({
        students: selectedCreatableStudents,
      });
    }
  };
  useEffect(() => {
    getStudentsHandler(pageQuery);
  }, [year_id, grade_id, section_id, level_id, stream_id, school_id]);

  let tempData: StudentInterface[] = useMemo(() => {
    return [
      ...students?.map((e, key) => ({
        ...e,
        section_id: sectionOptionsObject[e?.section_id]?.name,
        house_id: houseOptionsObject[e?.house_id]?.name,
        grade_id: gradeOptionsObject[e?.grade_id]?.name,
        level_id: gradeLevelOptionsObject[e?.level_id]?.name,
        stream_id: streamOptionsObject[e?.stream_id]?.name,
        nationality: informationOptionsObject[e?.nationality]?.sub_category,
      })),
    ];
  }, [
    students,
    houseOptionsObject,
    gradeLevelOptionsObject,
    streamOptionsObject,
    gradeOptionsObject,
  ]);
  if (search) {
    tempData = searchArrayObjectHandler(tempData, search);
  }
  if (selectedUserType) {
    tempData = tempData?.filter((e) => {
      if (selectedUserType == "user") {
        return e?.username;
      }
      if (selectedUserType == "non_user") {
        return !e?.username;
      }
      return e;
    });
  }
  return (
    <PageTemplate title={"Student"}>
      <div className={"flex flex-col gap-5"}>
        {selectedStudents?.length > 0 ? (
          <div className={"flex items-center gap-2 text-[12px] text-gray-500"}>
            <span>{selectedStudents?.length} student selected</span>
            <div className={"flex items-center gap-2"}>
              {selectedCreatableStudents?.length > 0 && (
                <AuthWrapper
                  business_permission={
                    BusinessPermissionEnum.STUDENT_USER_CREATE
                  }
                >
                  <MyButton
                    isOutline
                    size={"sm"}
                    name={"Create User"}
                    onClick={onCreateUserHandler}
                  />
                </AuthWrapper>
              )}
              <AuthWrapper
                business_permission={BusinessPermissionEnum.STUDENT_UPDATE}
              >
                <UpgradeGradeModel
                  query={pageQuery}
                  selectedStudents={selectedStudents?.map((e) => e?.id)}
                />
              </AuthWrapper>
            </div>
          </div>
        ) : (
          <div className={"flex flex-col gap-2"}>
            <FilterComponent
              inputFields={{
                haveSearchFilter: true,
                haveSchoolFilter: true,
                haveGradeGroupFilter: true,
                haveYearFilter: true,
                customSelectFields: [
                  {
                    defaultValue: selectedUserType,
                    name: "user_type",
                    options: [
                      {
                        value: "user",
                        label: "User",
                      },
                      {
                        value: "non_user",
                        label: "Non Users",
                      },
                    ],
                    label: "User",
                    placeholder: "User Type",
                  },
                ],
              }}
              configuration={{
                inputNumberColumns: 5,
                showInLineFilterButton: true,
                doSubmitOnChange: true,
                filterLeftChildren: (
                  <div className={"flex gap-2 items-center"}>
                    <Popup
                      position="bottom right"
                      closeOnDocumentClick
                      contentStyle={{ width: "200px" }}
                      trigger={
                        <button
                          className="button"
                          data-testid="more-options-button"
                        >
                          <div
                            className={
                              "flex items-center gap-2 text-[14px] text-gray-500 hover:bg-gray-100 bg-gray-50 cursor-pointer px-2 py-1 rounded-sm"
                            }
                          >
                            <SettingIcon fontSize={16} />
                            <span>Manage Attribute</span>
                          </div>
                        </button>
                      }
                    >
                      <div className={"flex flex-col "}>
                        {Object.keys(AttributeNameValue)?.map((e, key) => {
                          const isActive =
                            attributeStatus?.[AttributeNameValue[e]];
                          const isLastItem =
                            key == Object.keys(AttributeNameValue).length - 1;
                          return (
                            <div
                              onClick={() =>
                                onChangeAttributeHandler(AttributeNameValue[e])
                              }
                              key={e}
                              className={`flex cursor-pointer items-center gap-1 text-[14px] ${
                                !isLastItem && "border-b-[1px] "
                              } py-1 text-gray-500 select-none`}
                            >
                              {isActive ? (
                                <CheckIcon className={"text-blue-600"} />
                              ) : (
                                <UnCheckIcon className={"text-gray-500"} />
                              )}
                              <span>{e}</span>
                            </div>
                          );
                        })}
                      </div>
                    </Popup>
                    <MyButton
                      size={"sm"}
                      colorType={"white"}
                      name={"Export"}
                      iconType={IconTypeEnum.EXCEL}
                      onClick={() =>
                        exportStudentHandler(
                          tempData,
                          attributeStatus,
                          profileDetails?.preference,
                        )
                      }
                    />
                    <AuthWrapper
                      business_permission={
                        BusinessPermissionEnum.STUDENT_CREATE
                      }
                      hideChild
                    >
                      <MyButton
                        size={"sm"}
                        colorType={"dark_blue"}
                        name={"Add"}
                        iconType={IconTypeEnum.ADD}
                        onClick={() =>
                          navigate(PageLinks.student.createStudent)
                        }
                      />
                    </AuthWrapper>
                  </div>
                ),
              }}
            />
          </div>
        )}
        <div className={"overflow-x-scroll"}>
          <TableComponent
            loading={{
              isLoading: isLoading,
            }}
            havePagination
            selectable={{
              isSelectable: true,
              onSelectHandler(values) {
                setSelectedStudents(values);
              },
            }}
            column={StudentTable}
            dataSource={tempData}
          />
        </div>
      </div>
    </PageTemplate>
  );
}

export default StudentPage;
