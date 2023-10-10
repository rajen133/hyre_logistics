import React, { useContext } from "react";
import {
  GradeInterface,
  QueryStringEnum,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import { GradeContext } from "../context";

function GradeTableColumns(): TableColumnInterface<GradeInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteGradeHandler, getGradeHandler },
  } = useContext(GradeContext);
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
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "Edit",
                handler() {
                  navigate(PageLinks.grade.editGrade(renderData?.id));
                },
              },
              {
                name: "Assign Subject",
                handler() {
                  navigate({
                    pathname: PageLinks.grade.assignSubject,
                    search: `${QueryStringEnum.GRADE_ID}=${renderData?.id}`,
                  });
                },
              },
              {
                name: "Assign Section",
                handler() {
                  navigate(PageLinks.grade.assignSection(renderData?.id));
                },
              },
              {
                name: "Delete",
                handler() {
                  deleteGradeHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getGradeHandler();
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

export default GradeTableColumns;
