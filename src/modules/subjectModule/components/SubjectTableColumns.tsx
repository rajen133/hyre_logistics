import React, { useContext } from "react";
import { SubjectInterface, TableColumnInterface } from "interfaces";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import { MyMoreOptionButton } from "components";
import { SubjectContext } from "../context";

function SubjectTableColumns(): TableColumnInterface<SubjectInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteSubjectHandler, getSubjectsHandler },
  } = useContext(SubjectContext);
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Name",
      render(renderData) {
        return <span>{renderData?.name}</span>;
      },
    },
    {
      title: "Code",
      render(renderData) {
        return <span>{renderData?.code}</span>;
      },
    },
    {
      title: "Priority",
      render(renderData) {
        return <span>{renderData?.priority}</span>;
      },
    },
    {
      title: "Credit Hour",
      render(renderData) {
        return <span>{renderData?.credit_hour}</span>;
      },
    },
    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "Edit",
                handler() {
                  navigate(PageLinks.subject.editSubject(renderData?.id));
                },
              },
              {
                name: "Delete",
                handler() {
                  deleteSubjectHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getSubjectsHandler();
                    },
                  });
                },
              },
            ]}
          />
        );
      },
    },
  ];
}

export default SubjectTableColumns;
