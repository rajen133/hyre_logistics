import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  QueryStringEnum,
  StaffInterface,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton, UserTableProfile } from "components";
import { OptionContext } from "context";
import { PageLinks } from "routes";
import { StaffContext } from "../context";

function StaffTableColumns(): TableColumnInterface<StaffInterface>[] {
  const {
    optionObjects: { informationOptionsObject },
    options: { informationOptions },
  } = useContext(OptionContext);
  const teacherIDs = informationOptions
    ?.filter(
      (e) =>
        e?.category === "teacher-type" &&
        e?.sub_category?.toLowerCase()?.includes("teacher")
    )
    ?.map((e) => e?.id);
  const {
    handlers: { deleteStaffHandler, getStaffsHandler },
  } = useContext(StaffContext);
  const navigate = useNavigate();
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
      title: "Nationality",
      render(renderData) {
        return (
          <>
            {informationOptionsObject[renderData?.nationality]?.sub_category ||
              "-"}
          </>
        );
      },
    },
    {
      title: "Staff Type",
      render(renderData) {
        return (
          <>
            {informationOptionsObject[renderData?.staff_type_id]
              ?.sub_category || "-"}
          </>
        );
      },
    },
    {
      title: "Position",
      render(renderData) {
        return (
          <>
            {informationOptionsObject[renderData?.position_id]?.sub_category ||
              "-"}
          </>
        );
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
          (e) => e == renderData?.staff_type_id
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
              isTeacher && {
                name: "Teaching Details",
                handler() {
                  navigate(
                    PageLinks.staff.teachingDetails +
                      `?${QueryStringEnum.STAFF_ID}=${renderData?.id}`
                  );
                },
              },
              {
                name: "Edit",
                handler() {
                  navigate(PageLinks.staff.editStaffDetails(renderData?.id));
                },
              },
              {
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
