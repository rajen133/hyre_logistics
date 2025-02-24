import React, { useContext, useEffect } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { OptionContext } from "context";
import { ExpensesItemInterface, ParamsStringEnum } from "interfaces";
import { BoxModal, TableComponent } from "components";

import { ExpensesContext } from "../context";
import {
  capitalizeAfterSpace,
  commaSeparator,
  DecodeFiscalMonthValue,
} from "utils";

function ExpensesDetailsPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();

  const isEdit = params.id;
  const {
    optionObjects: { fiscalYearOptionsObject },
  } = useContext(OptionContext);
  const {
    details,
    isDetailsLoading,
    handlers: { getDetailsHandler },
  } = useContext(ExpensesContext);

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);
  const Details = {
    "Fiscal Year": fiscalYearOptionsObject?.[details?.year_id]?.name,
    "Fiscal Month": capitalizeAfterSpace(
      DecodeFiscalMonthValue?.[details?.month],
    ),
  };

  return (
    <BoxModal
      title={"Expenses Details"}
      closeHandler={() => navigate(PageLinks.expenses.list)}
    >
      {isDetailsLoading ? (
        <div className={"text-center text-gray-500 mt-5"}>Loading...</div>
      ) : (
        <div className={"flex flex-col gap-5"}>
          <div className={"flex flex-col gap-2"}>
            {Object.keys(Details).map((key) => {
              return (
                <div
                  className={
                    "grid grid-cols-[200px_auto] text-[14px] items-center gap-2"
                  }
                >
                  <span className={"text-gray-500"}>{key}</span>
                  {Details[key]}
                </div>
              );
            })}
          </div>

          <div className={"flex flex-col gap-2"}>
            <span className={"font-displaySemiBold"}>Expenses</span>
            <TableComponent
              column={[
                {
                  title: "S.N.",
                  render(renderData, key) {
                    return <span>{key + 1}</span>;
                  },
                },
                {
                  title: "Title",
                  render(renderData: ExpensesItemInterface) {
                    return <span>{renderData?.topic}</span>;
                  },
                },
                {
                  title: "Amount",
                  render(renderData: ExpensesItemInterface) {
                    return (
                      <span>Rs. {commaSeparator(renderData?.amount)}</span>
                    );
                  },
                },
              ]}
              dataSource={details?.expense}
            />
          </div>
        </div>
      )}
    </BoxModal>
  );
}

export default ExpensesDetailsPage;
