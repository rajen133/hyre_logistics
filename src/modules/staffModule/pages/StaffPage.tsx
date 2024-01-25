import React, { useContext, useEffect, useMemo } from "react";
import { useNavigate ,Outlet} from "react-router-dom";

import { PageLinks } from "routes";
import { usePageQueryHook } from "hooks";
import { PageTemplate } from "templates";
import { IconTypeEnum, StaffInterface } from "interfaces";
import { FilterComponent, MyButton, TableComponent } from "components";

import { StaffTableColumns } from "../components";
import { StaffContext } from "../context";
import { searchArrayObjectHandler } from "utils";
import { OptionContext } from "../../../context";

function StaffPage() {
  const navigate = useNavigate();
  const {
    optionObjects: { informationOptionsObject },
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
          position_id: informationOptionsObject[e?.position_id]?.sub_category,
        };
      }),
    ];
  }, [staffs]);

  if (search) {
    tempData = searchArrayObjectHandler(tempData, search);
  }

  return (
    <PageTemplate
      title={"Staff"}
      breadcrumb={[
        {
          name: "Staff",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between"}>
          <FilterComponent haveSearch havePosition haveStaffType />
          <MyButton
            colorType={"primary"}
            name={"Add"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.staff.createStaff)}
          />
        </div>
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
