import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  BusinessPermissionEnum,
  QueryStringEnum,
  StaffInterface,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton, UserTableProfile } from "components";
import { OptionContext } from "context";
import { PageLinks } from "routes";

import { StaffContext } from "../context";
import { useAuthorizationHook } from "hooks";

function StaffTableColumns(): TableColumnInterface<StaffInterface>[] {
  const {
    options: { informationOptions },
  } = useContext(OptionContext);
  const teacherIDs = informationOptions
    ?.filter(
      (e) =>
        e?.category === "teacher-type" &&
        e?.sub_category?.toLowerCase()?.includes("teacher"),
    )
    ?.map((e) => e?.id);
  const {
    handlers: { deleteStaffHandler, getStaffsHandler },
  } = useContext(StaffContext);
  const navigate = useNavigate();
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.STAFF_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.STAFF_UPDATE);
  const canTeachingDetails = checkHaveAccess(
    BusinessPermissionEnum.STAFF_TEACHING_DETAILS,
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
      sort: {
        dataIndex: "first_name",
      },
      render(renderData) {
        return (
          <UserTableProfile
            user_id={renderData?.id}
            onClick={() =>
              navigate(PageLinks.staff.viewStaffDetails(renderData?.id))
            }
            details={{
              firstName: renderData?.first_name,
              middleName: renderData?.middle_name,
              lastName: renderData?.last_name,
              profile: renderData?.image,
            }}
          />
        );
      },
    },
    {
      title: "User level",
      sort: {
        dataIndex: "user_level_id",
      },
      render(renderData) {
        return <>{renderData?.user_level_id || "-"}</>;
      },
    },
    {
      title: "Staff Type",
      sort: {
        dataIndex: "staff_type_id",
      },
      render(renderData) {
        return <>{renderData?.staff_type_id || "-"}</>;
      },
    },
    {
      title: "Position",
      sort: {
        dataIndex: "position_id",
      },
      render(renderData) {
        return <>{renderData?.position_id || "-"}</>;
      },
    },
    {
      title: "Contact No.",
      render(renderData) {
        return <>{renderData?.contact_no}</>;
      },
    },
    {
      title: "Emergency Contact No.",
      render(renderData) {
        return <>{renderData?.emergency_contact_person_contact_no}</>;
      },
    },

    {
      title: "Action",
      render(renderData) {
        const isTeacher = teacherIDs?.some(
          (e) => e == renderData?.staff_type_id,
        );
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "View Profile",
                handler() {
                  navigate(PageLinks.staff.viewStaffDetails(renderData?.id));
                },
              },
              canTeachingDetails &&
                isTeacher && {
                  name: "Teaching Details",
                  handler() {
                    navigate(
                      PageLinks.staff.teachingDetails +
                        `?${QueryStringEnum.STAFF_ID}=${renderData?.id}`,
                    );
                  },
                },
              canEdit && {
                name: "Edit",
                handler() {
                  navigate(PageLinks.staff.editStaffDetails(renderData?.id));
                },
              },
              // TODO: permission assign user level
              {
                name: "Assign User Role",
                handler() {
                  navigate(PageLinks.staff.assignUserLevel(renderData?.id));
                },
              },
              canDelete && {
                name: "Delete",
                handler() {
                  deleteStaffHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getStaffsHandler();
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

export default StaffTableColumns;
