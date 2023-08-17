import React, { useContext, useEffect } from "react";

import { PageTemplate } from "templates";
import { MyButton, TableComponent } from "components";

import { YearTableColumns } from "../components";
import { YearContext } from "../context";
import { IconTypeEnum } from "../../../interfaces";
import { PageLinks } from "../../../routes";
import { useNavigate } from "react-router-dom";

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
          name: "Year",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <MyButton
            colorType={"primary"}
            name={"Create"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.year.createYear)}
          />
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
