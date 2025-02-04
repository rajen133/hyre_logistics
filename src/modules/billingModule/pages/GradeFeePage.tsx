import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TableComponent,
} from "components";
import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { BusinessPermissionEnum, IconTypeEnum, YearTypeEnum } from "interfaces";

import { GradeFeeColumn } from "../components";
import { GradeFeeContext } from "../context";

function GradeFeePage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(GradeFeeContext);

  const TableColumns = GradeFeeColumn({});

  return (
    <PageTemplate
      title={"Grade Fee"}
      breadcrumb={[
        {
          name: "Billing",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveGradeGroupFilter: true,
            haveYearFilter: true,
            yearType: YearTypeEnum.FISCAL,
            hideSectionFilter: true,
          }}
          submitValidation={{
            isYearRequired: true,
          }}
          configuration={{
            onSubmitHandler(query) {
              getListsHandler({
                year_id: query?.year_id,
                grade_id: query?.grade_id,
                section_id: query?.section_id,
              });
            },
            inputNumberColumns: 5,
            doSubmitOnChange: true,
            hideSubmitValuesInQuery: true,
            filterRightChildren: (
              <AuthWrapper
                hideChild
                business_permission={
                  BusinessPermissionEnum.GRADE_WISE_FEE_CREATE
                }
              >
                <MyButton
                  size={"sm"}
                  colorType={"dark_blue"}
                  iconType={IconTypeEnum.SETTING}
                  name={"Manage Fees"}
                  onClick={() => navigate(PageLinks.gradeFee.create)}
                />
              </AuthWrapper>
            ),
          }}
        />
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={TableColumns}
          dataSource={lists}
        />
      </div>
    </PageTemplate>
  );
}

export default GradeFeePage;
