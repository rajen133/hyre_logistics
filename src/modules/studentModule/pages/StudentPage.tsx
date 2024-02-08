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
  const { year_id, grade_id, section_id, search } = usePageQueryHook();
  const {
    students,
    isLoading,
    handlers: { getStudentsHandler },
  } = useContext(StudentContext);
  const {
    optionObjects: {
      informationOptionsObject,
      sectionOptionsObject,
      gradeOptionsObject,
      houseOptionsObject,
    },
  } = useContext(OptionContext);
  const pageQuery = {
    year_id,
    grade_id,
    section_id,
  };
  const StudentTable = StudentTableColumns(pageQuery);

  useEffect(() => {
    getStudentsHandler(pageQuery);
  }, [year_id, grade_id, section_id]);

  let tempData: StudentInterface[] = useMemo(() => {
    return [
      ...students?.map((e) => ({
        ...e,
        section_id: sectionOptionsObject[e?.section_id]?.name,
        house_id: houseOptionsObject[e?.house_id]?.name,
        grade_id: gradeOptionsObject[e?.grade_id]?.name,
      })),
    ];
  }, [students]);
  if (search) {
    tempData = searchArrayObjectHandler(tempData, search);
  }
  return (
    <PageTemplate
      title={"Student"}
      breadcrumb={[
        {
          name: "Student",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between"}>
          <FilterComponent
            haveSearch
            haveGradeFilter
            haveYearFilter
            haveSectionFilter
          />
          <AuthWrapper permission={BusinessPermissionEnum.STUDENT_CREATE}>
            <MyButton
              colorType={"primary"}
              name={"Add"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.student.createStudent)}
            />
          </AuthWrapper>
        </div>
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
