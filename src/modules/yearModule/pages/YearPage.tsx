import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { AuthWrapper, MyButton, TableComponent } from "components";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";

import { YearTableColumns } from "../components";
import { YearContext } from "../context";

function YearPage() {
  const navigate = useNavigate();
  const {
    years,
    isLoading,
    handlers: { getYearsHandler },
  } = useContext(YearContext);
  const YearTable = YearTableColumns();

  useEffect(() => {
    getYearsHandler();
  }, []);
  return (
    <PageTemplate
      title={"Year"}
      breadcrumb={[
        {
          name: "Setup",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <AuthWrapper
            hideChild
            business_permission={BusinessPermissionEnum.YEAR_CREATE}
          >
            <MyButton
              isOutline
              size={"sm"}
              colorType={"primary"}
              name={"Add"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.year.createYear)}
            />
          </AuthWrapper>
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={YearTable}
          dataSource={years}
        />
      </div>
    </PageTemplate>
  );
}

export default YearPage;
