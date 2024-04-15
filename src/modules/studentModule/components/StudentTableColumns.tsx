import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  BusinessPermissionEnum,
  StudentInterface,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton, UserTableProfile } from "components";
import { PageLinks } from "routes";
import { useAuthorizationHook, usePageQueryHook } from "hooks";

import { StudentContext } from "../context";
import { AppContext } from "context";
import {
  StudentAttributeEnum,
  StudentAttributeStatusInterface,
} from "../interfaces";
import { GenderOptionObj } from "utils";

function StudentTableColumns({
  pageQuery,
  attributeStatus,
}: {
  pageQuery: any;
  attributeStatus: StudentAttributeStatusInterface;
}): TableColumnInterface<StudentInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteStudentHandler, getStudentsHandler },
  } = useContext(StudentContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.STUDENT_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.STUDENT_UPDATE);
  const { calcSNHandler } = usePageQueryHook();
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{calcSNHandler(key)}.</span>;
      },
    },
    attributeStatus[StudentAttributeEnum.NAME] && {
      title: "Name",
      sort: {
        dataIndex: "first_name",
      },
      render(renderData) {
        return (
          <UserTableProfile
            onClick={() =>
              navigate(PageLinks.student.viewStudentDetails(renderData?.id))
            }
            details={{
              firstName: renderData?.first_name,
              middleName: renderData?.middle_name,
              lastName: renderData?.last_name,
              profile: renderData?.image,
              user_name: renderData?.username,
            }}
            configuration={{
              show_user_name: true,
            }}
          />
        );
      },
    },
    attributeStatus[StudentAttributeEnum.GRADE] && {
      title: "Grade",
      sort: {
        dataIndex: "grade_id",
      },
      render(renderData) {
        let name = renderData?.grade_id || "";
        if (
          renderData?.level_id &&
          profileDetails?.preference?.features?.show_level
        ) {
          name = name.concat(` ${renderData?.level_id}`);
        }
        if (
          renderData?.stream_id &&
          profileDetails?.preference?.features?.show_level
        ) {
          name = name.concat(` ${renderData?.stream_id}`);
        }
        if (renderData?.section_id) {
          name = name.concat(` ${renderData?.section_id}`);
        }
        return <>{name}</>;
      },
    },

    attributeStatus[StudentAttributeEnum.HOUSE] &&
      profileDetails?.preference?.features?.show_house && {
        title: "House",
        sort: {
          dataIndex: "house_id",
        },
        render(renderData) {
          return <>{renderData?.house_id || "-"}</>;
        },
      },
    attributeStatus[StudentAttributeEnum.ROLL_NO] && {
      title: "Roll No.",
      sort: {
        dataIndex: "roll_no",
      },
      render(renderData) {
        return <>{renderData?.roll_no || "-"}</>;
      },
    },
    attributeStatus[StudentAttributeEnum.ROLL_NO] && {
      title: "Roll No.",
      sort: {
        dataIndex: "roll_no",
      },
      render(renderData) {
        return <>{renderData?.roll_no || "-"}</>;
      },
    },
    attributeStatus[StudentAttributeEnum.NATIONALITY] && {
      title: "Nationality",
      render(renderData) {
        return <>{renderData?.national_id || "-"}</>;
      },
    },
    attributeStatus[StudentAttributeEnum.GENDER] && {
      title: "Gender",
      render(renderData) {
        return <>{GenderOptionObj[renderData?.gender] || "-"}</>;
      },
    },
    attributeStatus[StudentAttributeEnum.TEMPORARY_ADDRESS] && {
      title: "Temporary Address",
      render(renderData) {
        return <>{renderData?.temporary_address || "-"}</>;
      },
    },
    attributeStatus[StudentAttributeEnum.PERMANENT_ADDRESS] && {
      title: "Permanent Address",
      render(renderData) {
        return <>{renderData?.permanent_address || "-"}</>;
      },
    },
    attributeStatus[StudentAttributeEnum.EMERGENCY_CONTACT_NO] && {
      title: "Emergency Contact",
      render(renderData) {
        return <>{renderData?.emergency_contact_person_contact_no || "-"}</>;
      },
    },
    attributeStatus[StudentAttributeEnum.DOB] && {
      title: "DOB",
      render(renderData) {
        return <>{renderData?.dob_ad || "-"}</>;
      },
    },
    attributeStatus[StudentAttributeEnum.BLOOD_GROUP] && {
      title: "Blood Group",
      render(renderData) {
        return <>{renderData?.blood_group || "-"}</>;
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
                  navigate(
                    PageLinks.student.viewStudentDetails(renderData?.id),
                  );
                },
              },
              canEdit && {
                name: "Edit",
                handler() {
                  navigate(PageLinks.student.editStudent(renderData?.id));
                },
              },
              canDelete && {
                name: "Delete",
                handler() {
                  deleteStudentHandler(renderData?.id, {
                    onSuccess() {
                      getStudentsHandler(pageQuery);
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

export default StudentTableColumns;
