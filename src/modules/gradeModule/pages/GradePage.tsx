import React, { useContext, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { MyButton, TableComponent } from "components";

import { GradeContext } from "../context";
import { GradeTableColumns } from "../components";
import { IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

function GradePage() {
  const {
    grades,
    isLoading,
    handlers: { getGradeHandler, setGradePriorityHandler },
  } = useContext(GradeContext);
  const GradeTable = GradeTableColumns();
  const navigate = useNavigate();
  useEffect(() => {
    getGradeHandler();
  }, []);
  return (
    <PageTemplate
      title={"Grade"}
      breadcrumb={[
        {
          name: "Grade",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <MyButton
            colorType={"primary"}
            name={"Create"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.grade.createGrade)}
          />
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          draggable={{
            isDraggable: true,
            onDragEnd(payload) {
              setGradePriorityHandler(
                payload?.map((e) => {
                  return {
                    priority: e?.priority,
                    grade_id: e?.data?.id,
                  };
                })
              );
            },
          }}
          column={GradeTable}
          dataSource={grades}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default GradePage;
