import React, { useContext } from "react";
import {
  BusinessPermissionEnum,
  SectionInterface,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { useNavigate } from "react-router-dom";
import { SectionContext } from "../context";
import { useAuthorizationHook } from "hooks";

function SectionTableColumns(): TableColumnInterface<SectionInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteSectionHandler, getSectionsHandler },
  } = useContext(SectionContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.SECTION_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.SECTION_UPDATE);
  const canAssignGrade = checkHaveAccess(
    BusinessPermissionEnum.GRADE_ASSIGN_SECTION
  );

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
              canEdit && {
                name: "Edit",
                handler() {
                  navigate(PageLinks.section.editSection(renderData?.id));
                },
              },
              canAssignGrade && {
                name: "Associate Class",
                handler() {
                  navigate(PageLinks.section.assignGrade(renderData?.id));
                },
              },
              canDelete && {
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
