import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { IconTypeEnum } from "interfaces";
import { FilterComponent, MyButton, TableComponent } from "components";

import { StudentTableColumns } from "../components";
import { StudentContext } from "../context";
import { usePageQueryHook } from "hooks";

function StudentPage() {
  const navigate = useNavigate();
  const { year_id, grade_id, section_id } = usePageQueryHook();
  const {
    students,
    isLoading,
    handlers: { getStudentsHandler },
  } = useContext(StudentContext);
  const pageQuery = {
    year_id,
    grade_id,
    section_id,
  };
  const StudentTable = StudentTableColumns(pageQuery);

  useEffect(() => {
    getStudentsHandler(pageQuery);
  }, [year_id, grade_id, section_id]);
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
          <FilterComponent haveGradeFilter haveYearFilter haveSectionFilter />
          <MyButton
            colorType={"primary"}
            name={"Create"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.student.createStudent)}
          />
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={StudentTable}
          dataSource={students}
        />
      </div>
    </PageTemplate>
  );
}

export default StudentPage;
