import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { usePageQueryHook } from "hooks";
import { PageTemplate } from "templates";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TableComponent,
} from "components";

import { AssignmentTableColumns } from "../components";
import { AssignmentContext } from "../context";

function AssignmentPage() {
  const navigate = useNavigate();
  const { grade_id, section_id, date, subject_id, level_id, stream_id } =
    usePageQueryHook();
  const {
    assignments,
    isLoading,
    handlers: { getAssignmentHandler },
  } = useContext(AssignmentContext);
  const pageQuery = {
    grade_id,
    date,
    subject_id,
    section_id,
    level_id,
    stream_id,
  };
  const AssignmentTable = AssignmentTableColumns(pageQuery);

  useEffect(() => {
    getAssignmentHandler(pageQuery);
  }, [grade_id, section_id, subject_id, level_id, stream_id, date]);
  return (
    <PageTemplate title={"Assignment"}>
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between"}>
          <FilterComponent
            inputFields={{
              haveGradeGroupFilter: true,
              haveSubjectFilter: true,
              haveDateFilter: true,
            }}
            configuration={{
              showInLineFilterButton: false,
              hideSubmitValuesInQuery: false,
              inputNumberColumns: 4,
              filterRightChildren: (
                <>
                  <AuthWrapper
                    hideChild
                    permission={BusinessPermissionEnum.ASSIGNMENT_CREATE}
                  >
                    <MyButton
                      size={"sm"}
                      colorType={"primary"}
                      name={"Add"}
                      iconType={IconTypeEnum.ADD}
                      onClick={() =>
                        navigate(PageLinks.assignments.createAssignment)
                      }
                    />
                  </AuthWrapper>
                </>
              ),
            }}
          />
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={AssignmentTable}
          dataSource={assignments}
        />
      </div>
    </PageTemplate>
  );
}

export default AssignmentPage;
