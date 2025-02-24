import React, { useContext } from "react";

import { FilterComponent } from "components";
import { PageTemplate } from "templates";
import { StatusColorEnum, YearTypeEnum } from "interfaces";

import { BillingGeneralContext } from "context";
import { Chart as ChartJS, Tooltip, Legend, BarElement } from "chart.js";
import { Bar } from "react-chartjs-2";
import { FiscalMonthConstant } from "utils";
ChartJS.register(Tooltip, Legend, BarElement);

function RevenueAnalysisPage() {
  const {
    predictedIncomes,
    getPredictedIncomeHandler,
    isPredictedIncomeLoading,
  } = useContext(BillingGeneralContext);
  const data = {
    labels:
      Object?.keys(predictedIncomes)?.map((e) => FiscalMonthConstant[e]) || [],
    datasets: [
      {
        label: "Predicted Income",
        data: Object?.values(predictedIncomes)?.map((e) => e?.predicted),
        backgroundColor: [StatusColorEnum.BLUE],
        stack: "Stack 0",
      },
      {
        label: "Actual Income",
        data: Object?.values(predictedIncomes)?.map((e) => e?.actual),
        backgroundColor: [StatusColorEnum.GREEN],
        stack: "Stack 1",
      },
      {
        label: "Discount",
        data: Object?.values(predictedIncomes)?.map((e) => e?.discount),
        backgroundColor: [StatusColorEnum.YELLOW],
        stack: "Stack 1",
      },
    ],
  };
  return (
    <PageTemplate
      title={"Revenue Analysis"}
      breadcrumb={[
        {
          name: "Report",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveYearFilter: true,
            yearType: YearTypeEnum.FISCAL,
          }}
          submitValidation={{
            isYearRequired: true,
          }}
          configuration={{
            async onSubmitHandler(query) {
              if (!query?.year_id) return;
              await getPredictedIncomeHandler(query?.year_id);
            },
            inputNumberColumns: 5,
            doSubmitOnChange: true,
            hideSubmitValuesInQuery: true,
          }}
        />
        {isPredictedIncomeLoading ? (
          <div className={"text-center text-gray-500"}>Loading...</div>
        ) : Object.keys(predictedIncomes)?.length < 1 ? (
          <div className={"text-center text-gray-500"}>No data</div>
        ) : (
          <div>
            <Bar data={{ ...data }} />
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

export default RevenueAnalysisPage;
