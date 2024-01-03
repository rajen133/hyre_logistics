import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { FilterComponent, MyButton, TableComponent } from "components";
import { IconTypeEnum } from "interfaces";
import { usePageQueryHook } from "hooks";
import { PageLinks } from "routes";

import { ExamColumns } from "../components";
import { DataContext } from "../context";

function ExamPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler, setExamPriorityHandler },
  } = useContext(DataContext);
  const { exam_type_id } = usePageQueryHook();
  const query = {
    exam_type_id,
  };
  const ExamTypesTable = ExamColumns(query);

  useEffect(() => {
    getListsHandler(query);
  }, [exam_type_id]);
  return (
    <PageTemplate
      title={"Exam"}
      breadcrumb={[
        {
          name: "Exam",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between items-center"}>
          <FilterComponent haveExamType />
          <MyButton
            colorType={"primary"}
            name={"Create"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.exam.createExam)}
          />
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          draggable={{
            isDraggable: true,
            onDragEnd(payload) {
              setExamPriorityHandler(
                payload?.map((e) => {
                  return {
                    priority: e?.priority,
                    exam_id: e?.data?.id,
                  };
                })
              );
            },
          }}
          column={ExamTypesTable}
          dataSource={lists}
        />
      </div>
    </PageTemplate>
  );
}

export default ExamPage;
