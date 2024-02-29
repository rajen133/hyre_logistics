import React, { useContext, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { OptionContext } from "context";
import { usePageQueryHook } from "hooks";
import { PageTemplate } from "templates";
import { searchArrayObjectHandler } from "utils";
import {
  IconTypeEnum,
  BusinessPermissionEnum,
  StudentInterface,
} from "interfaces";
import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TableComponent,
} from "components";

import { StudentTableColumns } from "../components";
import { StudentContext } from "../context";

function StudentPage() {
  const navigate = useNavigate();
  const { year_id, grade_id, section_id, level_id, stream_id, search } =
    usePageQueryHook();
  const {
    students,
    isLoading,
    handlers: { getStudentsHandler },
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
  const pageQuery = {
    year_id,
    grade_id,
    section_id,
    level_id,
    stream_id,
  };
  const StudentTable = StudentTableColumns(pageQuery);

  useEffect(() => {
    getStudentsHandler(pageQuery);
  }, [year_id, grade_id, section_id, level_id, stream_id]);

  let tempData: StudentInterface[] = useMemo(() => {
    return [
      ...students?.map((e) => ({
        ...e,
        section_id: sectionOptionsObject[e?.section_id]?.name,
        house_id: houseOptionsObject[e?.house_id]?.name,
        grade_id: gradeOptionsObject[e?.grade_id]?.name,
        level_id: gradeLevelOptionsObject[e?.level_id]?.name,
        stream_id: streamOptionsObject[e?.stream_id]?.name,
      })),
    ];
  }, [students]);
  if (search) {
    tempData = searchArrayObjectHandler(tempData, search);
  }
  return (
    <PageTemplate title={"Student"}>
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveSearchFilter: true,
            haveGradeGroupFilter: true,
            haveYearFilter: true,
          }}
          configuration={{
            inputNumberColumns: 4,
            filterRightChildren: (
              <AuthWrapper
                business_permission={BusinessPermissionEnum.STUDENT_CREATE}
              >
                <MyButton
                  size={"sm"}
                  colorType={"primary"}
                  name={"Add"}
                  iconType={IconTypeEnum.ADD}
                  onClick={() => navigate(PageLinks.student.createStudent)}
                />
              </AuthWrapper>
            ),
          }}
        />

        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={StudentTable}
          dataSource={tempData}
        />
      </div>
    </PageTemplate>
  );
}

export default StudentPage;
