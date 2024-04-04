import React, { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { PageLinks } from "routes";
import { OptionContext } from "context";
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

function StudentPage() {
  const navigate = useNavigate();
  const [query] = useSearchParams();
  const selectedUserType = query.get("user_type");
  const [selectedStudents, setSelectedStudents] = useState<StudentInterface[]>(
    [],
  );
  const { year_id, grade_id, section_id, level_id, stream_id, search } =
    usePageQueryHook();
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
    },
  } = useContext(OptionContext);
  const [showWithoutUsername, setWithoutUsername] = useState(false);
  const pageQuery = {
    year_id,
    grade_id,
    section_id,
    level_id,
    stream_id,
  };
  const StudentTable = StudentTableColumns(pageQuery);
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
  }, [year_id, grade_id, section_id, level_id, stream_id]);

  let tempData: StudentInterface[] = useMemo(() => {
    return [
      ...students?.map((e, key) => ({
        ...e,
        section_id: sectionOptionsObject[e?.section_id]?.name,
        house_id: houseOptionsObject[e?.house_id]?.name,
        grade_id: gradeOptionsObject[e?.grade_id]?.name,
        level_id: gradeLevelOptionsObject[e?.level_id]?.name,
        stream_id: streamOptionsObject[e?.stream_id]?.name,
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
                inputNumberColumns: 6,
                showInLineFilterButton: true,
                filterLeftChildren: (
                  <AuthWrapper
                    business_permission={BusinessPermissionEnum.STUDENT_CREATE}
                  >
                    <MyButton
                      size={"sm"}
                      colorType={"dark_blue"}
                      name={"Add"}
                      iconType={IconTypeEnum.ADD}
                      onClick={() => navigate(PageLinks.student.createStudent)}
                    />
                  </AuthWrapper>
                ),
              }}
            />
          </div>
        )}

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
    </PageTemplate>
  );
}

export default StudentPage;
