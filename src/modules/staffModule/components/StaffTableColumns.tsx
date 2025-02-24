import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  BloodGroupTypeEnum,
  BusinessPermissionEnum,
  QueryStringEnum,
  StaffInterface,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton, UserTableProfile } from "components";
import { PageLinks } from "routes";

import { StaffContext } from "../context";
import { useAuthorizationHook } from "hooks";
import { StaffAttributeEnum, StaffAttributeInterface } from "../interface";
import { GenderOptionObj } from "utils";

function StaffTableColumns({
  attributeStatus,
}: {
  attributeStatus: StaffAttributeInterface;
}): TableColumnInterface<StaffInterface>[] {
  const {
    handlers: { deleteStaffHandler, getStaffsHandler },
  } = useContext(StaffContext);
  const navigate = useNavigate();
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.STAFF_DELETE);
  const canAssignUserRole = checkHaveAccess(
    BusinessPermissionEnum.STAFF_USER_ROLE,
  );
  const canEdit = checkHaveAccess(BusinessPermissionEnum.STAFF_UPDATE);
  const canAssignTeachingDetails = checkHaveAccess(
    BusinessPermissionEnum.STAFF_TEACHING_DETAILS,
  );

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.NAME] && {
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
    attributeStatus?.[StaffAttributeEnum.EMAIL] && {
      title: "Email",
      render(renderData) {
        return <>{renderData?.email || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.USER_LEVEL] && {
      title: "User Role",
      sort: {
        dataIndex: "user_level_id",
      },
      render(renderData) {
        return <>{renderData?.user_level_id || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.STAFF_TYPE] && {
      title: "Staff Type",
      sort: {
        dataIndex: "staff_type_id",
      },
      render(renderData) {
        return <>{renderData?.staff_type_id || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.POSITION] && {
      title: "Position",
      sort: {
        dataIndex: "position_id",
      },
      render(renderData) {
        return <>{renderData?.position_id || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.EMERGENCY_CONTACT_NO] && {
      title: "Emergency Contact",
      render(renderData) {
        return <>{renderData?.emergency_contact_person_contact_no || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.CONTACT_NO] && {
      title: "Contact",
      render(renderData) {
        return <>{renderData?.contact_no || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.NATIONALITY] && {
      title: "Nationality",
      render(renderData) {
        return <>{renderData?.nationality || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.DOB] && {
      title: "DOB",
      render(renderData) {
        return <>{renderData?.dob_ad || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.PERMANENT_ADDRESS] && {
      title: "Permanent Address",
      render(renderData) {
        return <>{renderData?.permanent_address || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.TEMPORARY_ADDRESS] && {
      title: "Temporary Address",
      render(renderData) {
        return <>{renderData?.temporary_address || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.HIRED_BY] && {
      title: "Hired by",
      render(renderData) {
        return <>{renderData?.hired_by || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.POSITION] && {
      title: "Position",
      render(renderData) {
        return <>{renderData?.position_id || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.BLOOD_GROUP] && {
      title: "Blood Group",
      render(renderData) {
        return <>{BloodGroupTypeEnum[renderData?.blood_group] || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.CITIZENSHIP_NO] && {
      title: "Citizenship No.",
      render(renderData) {
        return <>{renderData?.citizenship_no || "-"}</>;
      },
    },
    attributeStatus?.[StaffAttributeEnum.GENDER] && {
      title: "Gender",
      render(renderData) {
        return <>{GenderOptionObj[renderData?.gender] || "-"}</>;
      },
    },
    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "View Profile",
                handler() {
                  navigate(PageLinks.staff.viewStaffDetails(renderData?.id));
                },
              },
              canAssignTeachingDetails && {
                name: "Teaching Details",
                handler() {
                  navigate(
                    PageLinks.staff.staffTeachingDetails +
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
              canAssignUserRole && {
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
