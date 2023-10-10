import React, { useContext } from "react";
import { SectionInterface, TableColumnInterface } from "interfaces";
import { MyButton, MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { useNavigate } from "react-router-dom";
import { SectionContext } from "../context";

function SectionTableColumns(): TableColumnInterface<SectionInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteSectionHandler, getSectionsHandler },
  } = useContext(SectionContext);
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
                  navigate(PageLinks.section.editSection(renderData?.id));
                },
              },
              {
                name: "Associate Class",
                handler() {
                  navigate(PageLinks.section.assignGrade(renderData?.id));
                },
              },
              {
                name: "Delete",
                handler() {
                  deleteSectionHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getSectionsHandler();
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

export default SectionTableColumns;
