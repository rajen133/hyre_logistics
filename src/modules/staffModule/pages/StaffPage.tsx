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
import Popup from "reactjs-popup";
import { AssignMultipleUserLevelModal } from "../modal";
import { exportStaffHandler } from "../helpers";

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
  const { staff_type_id, position_id, search, school_id } = usePageQueryHook();
  let CheckIcon = getIconHelper(IconTypeEnum.CHECK);
  let UnCheckIcon = getIconHelper(IconTypeEnum.UN_CHECK);
  let SettingIcon = getIconHelper(IconTypeEnum.SETTING);
  const [selectedStaff, setSelectedStaff] = useState<StaffInterface[]>([]);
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
      show_email: true,
      show_emergency_contact_no: true,
    });
  const AttributeNameValue = {
    Name: StaffAttributeEnum.NAME,
    Email: StaffAttributeEnum.EMAIL,
    "User Role": StaffAttributeEnum.USER_LEVEL,
    "Staff Type": StaffAttributeEnum.STAFF_TYPE,
    Contact: StaffAttributeEnum.CONTACT_NO,
    "Emergency Contact": StaffAttributeEnum.EMERGENCY_CONTACT_NO,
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
    tenant_id: school_id,
  };

  useEffect(() => {
    getStaffsHandler(pageQuery);
  }, [position_id, staff_type_id, school_id]);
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
  const selectedAssignableUserRoleStaff = useMemo(() => {
    return selectedStaff?.filter((e) => !e?.user_level_id)?.map((e) => e?.id);
  }, [selectedStaff]);
  return (
    <PageTemplate title={"Staff"}>
      <div className={"flex flex-col gap-4"}>
        <div className={"flex flex-col gap-5"}>
          {selectedStaff?.length > 0 ? (
            <div
              className={"flex items-center gap-2 text-[12px] text-gray-500"}
            >
              <span>{selectedStaff?.length} staff(s) selected</span>
              <div className={"flex items-center gap-2"}>
                {selectedAssignableUserRoleStaff?.length > 0 && (
                  <AuthWrapper
                    business_permission={BusinessPermissionEnum.STAFF_USER_ROLE}
                  >
                    <AssignMultipleUserLevelModal
                      staff_ids={selectedAssignableUserRoleStaff}
                    />
                  </AuthWrapper>
                )}
              </div>
            </div>
          ) : (
            <FilterComponent
              configuration={{
                doSubmitOnChange: true,
                inputNumberColumns: 4,
                filterRightChildren: (
                  <div className={"flex gap-2 items-center"}>
                    <Popup
                      position="bottom right"
                      closeOnDocumentClick
                      contentStyle={{ width: "200px" }}
                      trigger={
                        <button
                          className="button"
                          data-testid="more-options-button"
                        >
                          <div
                            className={
                              "flex items-center gap-2 text-[14px] text-gray-500 hover:bg-gray-100 bg-gray-50 cursor-pointer px-2 py-1 rounded-sm"
                            }
                          >
                            <SettingIcon fontSize={16} />
                            <span>Manage Attribute</span>
                          </div>
                        </button>
                      }
                    >
                      <div className={"flex flex-col "}>
                        {Object.keys(AttributeNameValue)?.map((e, key) => {
                          const isActive =
                            attributeStatus?.[AttributeNameValue[e]];
                          const isLastItem =
                            key == Object.keys(AttributeNameValue).length - 1;
                          return (
                            <div
                              onClick={() =>
                                onChangeAttributeHandler(AttributeNameValue[e])
                              }
                              key={e}
                              className={`flex cursor-pointer items-center gap-1 text-[14px] ${
                                !isLastItem && "border-b-[1px] "
                              } py-1 text-gray-500 select-none`}
                            >
                              {isActive ? (
                                <CheckIcon className={"text-blue-600"} />
                              ) : (
                                <UnCheckIcon className={"text-gray-500"} />
                              )}
                              <span>{e}</span>
                            </div>
                          );
                        })}
                      </div>
                    </Popup>
                    <MyButton
                      size={"sm"}
                      colorType={"white"}
                      name={"Export"}
                      iconType={IconTypeEnum.EXCEL}
                      onClick={() =>
                        exportStaffHandler(tempData, attributeStatus)
                      }
                    />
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
                  </div>
                ),
              }}
              inputFields={{
                haveSearchFilter: true,
                havePositionFilter: true,
                haveStaffTypeFilter: true,
                haveSchoolFilter: true,
              }}
            />
          )}
        </div>
        <div className={"overflow-x-scroll"}>
          <TableComponent
            loading={{
              isLoading: isLoading,
            }}
            selectable={{
              isSelectable: true,
              onSelectHandler(values) {
                setSelectedStaff(values);
              },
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
