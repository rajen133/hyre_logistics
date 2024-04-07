import React, { useContext, useEffect, useMemo, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { usePageQueryHook } from "hooks";
import { PageTemplate } from "templates";
import { OptionContext } from "context";
import { getIconHelper, searchArrayObjectHandler } from "utils";
import {
  IconTypeEnum,
  BusinessPermissionEnum,
  StaffInterface,
} from "interfaces";
import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TableComponent,
} from "components";

import { StaffTableColumns } from "../components";
import { StaffContext } from "../context";
import { StaffAttributeEnum, StaffAttributeInterface } from "../interface";

function StaffPage() {
  const navigate = useNavigate();
  const {
    optionObjects: {
      informationOptionsObject,
      userLevelOptionsObject,
      usersOptionsObject,
    },
    options: { userLevels },
  } = useContext(OptionContext);
  const { staff_type_id, position_id, search } = usePageQueryHook();
  let CheckIcon = getIconHelper(IconTypeEnum.CHECK);
  let UnCheckIcon = getIconHelper(IconTypeEnum.UN_CHECK);
  const [attributeStatus, setAttributeStatus] =
    useState<StaffAttributeInterface>({
      show_blood_group: false,
      show_citizenship_no: false,
      show_contact: true,
      show_dob: false,
      show_gender: false,
      show_hired_by: false,
      show_name: true,
      show_nationality: false,
      show_permanent_address: false,
      show_position: false,
      show_temporary_location: false,
      show_user_level: true,
      show_staff_type: true,
      show_emergency_contact_no: true,
    });
  const AttributeNameValue = {
    Name: StaffAttributeEnum.NAME,
    "User Level": StaffAttributeEnum.USER_LEVEL,
    "Staff Type": StaffAttributeEnum.STAFF_TYPE,
    Contact: StaffAttributeEnum.CONTACT_NO,
    "Emergency Contact No.": StaffAttributeEnum.EMERGENCY_CONTACT_NO,
    Nationality: StaffAttributeEnum.NATIONALITY,
    DOB: StaffAttributeEnum.DOB,
    "Permanent Address": StaffAttributeEnum.PERMANENT_ADDRESS,
    "Temporary Address": StaffAttributeEnum.TEMPORARY_ADDRESS,
    "Hired By": StaffAttributeEnum.HIRED_BY,
    Position: StaffAttributeEnum.POSITION,
    "Blood Group": StaffAttributeEnum.BLOOD_GROUP,
    Citizenship: StaffAttributeEnum.CITIZENSHIP_NO,
    Gender: StaffAttributeEnum.GENDER,
  };
  const onChangeAttributeHandler = (attribute: StaffAttributeEnum) => {
    let tempAttribute = { ...attributeStatus };
    tempAttribute[attribute] = !tempAttribute?.[attribute];
    setAttributeStatus(tempAttribute);
  };
  const {
    staffs,
    isLoading,
    handlers: { getStaffsHandler },
  } = useContext(StaffContext);
  const pageQuery = {
    staff_type: staff_type_id,
    position: position_id,
  };

  useEffect(() => {
    getStaffsHandler(pageQuery);
  }, [position_id, staff_type_id]);
  const StaffTable = StaffTableColumns({
    attributeStatus,
  });
  let tempData: StaffInterface[] = useMemo(() => {
    return [
      ...staffs?.map((e) => {
        return {
          ...e,
          staff_type_id:
            informationOptionsObject[e?.staff_type_id]?.sub_category,
          user_level_id: userLevelOptionsObject[e?.user_level_id]?.level,
          position_id: informationOptionsObject[e?.position_id]?.sub_category,
          hired_by: usersOptionsObject[e?.hired_by]?.name,
          nationality: informationOptionsObject[e?.nationality]?.sub_category,
        };
      }),
    ];
  }, [staffs, userLevels]);

  if (search) {
    tempData = searchArrayObjectHandler(tempData, search);
  }

  return (
    <PageTemplate title={"Staff"}>
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          configuration={{
            filterRightChildren: (
              <AuthWrapper
                hideChild
                business_permission={BusinessPermissionEnum.STAFF_CREATE}
              >
                <MyButton
                  size={"sm"}
                  colorType={"dark_blue"}
                  name={"Add"}
                  iconType={IconTypeEnum.ADD}
                  onClick={() => navigate(PageLinks.staff.createStaff)}
                />
              </AuthWrapper>
            ),
          }}
          inputFields={{
            haveSearchFilter: true,
            havePositionFilter: true,
            haveStaffTypeFilter: true,
          }}
        />
        <div className={`flex items-center gap-3 flex-wrap`}>
          {Object.keys(AttributeNameValue)?.map((e) => {
            const isActive = attributeStatus?.[AttributeNameValue[e]];
            return (
              <div
                onClick={() => onChangeAttributeHandler(AttributeNameValue[e])}
                key={e}
                className={
                  "flex cursor-pointer items-center gap-1 text-[12px] text-gray-500 select-none"
                }
              >
                {isActive ? (
                  <CheckIcon className={"text-blue-600"} />
                ) : (
                  <UnCheckIcon />
                )}
                <span>{e}</span>
              </div>
            );
          })}
        </div>
        <div className={"overflow-x-scroll"}>
          <TableComponent
            loading={{
              isLoading: isLoading,
            }}
            column={StaffTable}
            dataSource={tempData}
          />
        </div>

        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default StaffPage;
