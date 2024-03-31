import React, { useContext, useEffect, useMemo } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { usePageQueryHook } from "hooks";
import { PageTemplate } from "templates";
import { OptionContext } from "context";
import { searchArrayObjectHandler } from "utils";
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

function StaffPage() {
  const navigate = useNavigate();
  const {
    optionObjects: { informationOptionsObject, userLevelOptionsObject },
    options: { userLevels },
  } = useContext(OptionContext);
  const { staff_type_id, position_id, search } = usePageQueryHook();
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
  const StaffTable = StaffTableColumns();
  let tempData: StaffInterface[] = useMemo(() => {
    return [
      ...staffs?.map((e) => {
        return {
          ...e,
          staff_type_id:
            informationOptionsObject[e?.staff_type_id]?.sub_category,
          user_level_id: userLevelOptionsObject[e?.user_level_id]?.level,
          position_id: informationOptionsObject[e?.position_id]?.sub_category,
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
                  isOutline
                  size={"sm"}
                  colorType={"primary"}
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

        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={StaffTable}
          dataSource={tempData}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default StaffPage;
