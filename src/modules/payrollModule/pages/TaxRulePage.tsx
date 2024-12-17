import React, { useContext } from "react";

import { useNavigate } from "react-router-dom";

import { FilterComponent, TableComponent } from "components";
import { PageTemplate } from "templates";
import { CountryEnum, YearTypeEnum } from "interfaces";

import { TaxRuleContext } from "../context";
import { TaxRuleTableColumn } from "../components";
import { getMaritalStatusHandler } from "utils";

function TaxRulePage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(TaxRuleContext);

  const TableColumns = TaxRuleTableColumn();

  return (
    <PageTemplate
      title={"Tax Rule"}
      breadcrumb={[
        {
          name: "Payroll",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          submitValidation={{
            isYearRequired: true,
          }}
          inputFields={{
            haveYearFilter: true,
            yearType: YearTypeEnum.FISCAL,
            fiscalYearSelectValue: "name",
            customSelectFields: [
              {
                name: "marital_status",
                isRequired: true,
                errorMessage: "Marital status is required",
                label: "Marital Status",
                options: getMaritalStatusHandler(),
              },
            ],
          }}
          configuration={{
            hideSubmitValuesInQuery: true,
            doSubmitOnChange: true,
            onSubmitHandler(values) {
              getListsHandler({
                country: CountryEnum.NEPAL,
                marital_status: values?.marital_status,
                year: values?.year_id,
              });
            },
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

export default TaxRulePage;
