import React, { useContext } from "react";
import {
  GradeInterface,
  BusinessPermissionEnum,
  QueryStringEnum,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import { GradeContext } from "../context";
import { useAuthorizationHook } from "hooks";
import { AppContext } from "context";

function GradeTableColumns(query: any): TableColumnInterface<GradeInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteGradeHandler, getGradeHandler },
  } = useContext(GradeContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.GRADE_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.GRADE_UPDATE);
  const canAssignSection = checkHaveAccess(
    BusinessPermissionEnum.GRADE_ASSIGN_SECTION,
  );
  const canAssignSubject = checkHaveAccess(
    BusinessPermissionEnum.GRADE_ASSIGN_SUBJECT,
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
              canEdit &&
                !profileDetails?.local_level_managed && {
                  name: "Edit",
                  handler() {
                    navigate(PageLinks.grade.editGrade(renderData?.id));
                  },
                },
              canAssignSubject && {
                name: "Assign Subject",
                handler() {
                  navigate({
                    pathname: PageLinks.grade.assignSubject,
                    search: `${QueryStringEnum.GRADE_ID}=${renderData?.id}`,
                  });
                },
              },
              canAssignSection && {
                name: "Assign Section",
                handler() {
                  navigate(PageLinks.grade.assignSection(renderData?.id));
                },
              },
              canDelete && {
                name: "Delete",
                handler() {
                  deleteGradeHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getGradeHandler(query);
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
