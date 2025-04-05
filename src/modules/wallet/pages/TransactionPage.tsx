import React, { useContext, useEffect } from "react";
import { MyTable, PageTemplate } from "components";
import { PageLinks } from "constant";
import {
  AppIconType,
  GeneralStatusEnum,
  ITableColumns,
  ITransaction,
  TransactionTypeEnum,
} from "interfaces";
import { TransactionContext } from "../context";
import moment from "moment";
import { Outlet, useNavigate } from "react-router-dom";
import { useQueryParams, useScreenSize } from "hooks";
import { capitalizeFirstLetter, commaSeparator, getIconsHandler } from "utils";

function TransactionPage() {
  const { isLoading, lists, getListHandler } = useContext(TransactionContext);
  const navigate = useNavigate();
  const fetchHandler = async () => {
    await getListHandler({});
  };
  useEffect(() => {
    (async () => {
      await fetchHandler();
    })();
  }, []);
  const CheckIcon = getIconsHandler(AppIconType.CHECK);
  const { getResponsiveBackLink } = useQueryParams();

  const { isSmScreen } = useScreenSize();
  const TableColumns: ITableColumns<ITransaction>[] = [
    {
      title: "Transaction ID",
      hidden: isSmScreen,

      render: (value, record) => {
        return record?.transactionID;
      },
    },
    {
      title: "Description",
      hidden: isSmScreen,
      render: (value, record) => {
        return (
          <div>
            <div>{record?.description}</div>
          </div>
        );
      },
    },
    {
      title: "Details",
      hidden: !isSmScreen,
      render: (value, record) => {
        const isExpenses = record?.transactionType === TransactionTypeEnum.DR;
        return (
          <div className={"flex items-start justify-between"}>
            <div className={"flex flex-col"}>
              <div className={"font-medium sm:text-lg text-sm"}>
                {record?.description}
              </div>
              <span className={"text-xs text-gray-500"}>
                {moment(record?.updatedAt).format("YYYY-MM-DD hh:mm A")}
              </span>
              <span className={"text-sm mt-2"}>
                Balance:{" "}
                <span className={"font-medium"}>
                  Rs.{record?.atm?.mainBalance}
                </span>
              </span>
            </div>
            <span
              className={`whitespace-nowrap font-medium ${isExpenses ? "text-red-500" : "text-green-500"}`}
            >
              Rs. {record?.amount}
            </span>
          </div>
        );
      },
    },
    {
      title: "Date",
      hidden: isSmScreen,
      render: (value, record) => {
        return moment(record?.updatedAt).format("YYYY-MM-DD hh:mm A");
      },
    },
    {
      title: "Status",
      hidden: isSmScreen,

      render: (value, record) => {
        return record?.transactionStatus === GeneralStatusEnum.DONE ? (
          <div className={"flex items-center"}>
            <div
              className={"bg-green-100 text-green-500 p-1 rounded-full text-xs"}
            >
              <CheckIcon />
            </div>
          </div>
        ) : (
          <span>{capitalizeFirstLetter(record?.transactionStatus)}</span>
        );
      },
    },
    {
      title: "DR.",
      hidden: isSmScreen,
      render: (value, record) => {
        const isDr = record?.transactionType === TransactionTypeEnum.DR;
        return isDr ? <span>Rs. {commaSeparator(record?.amount)}</span> : "-";
      },
    },
    {
      title: "CR.",
      hidden: isSmScreen,
      render: (value, record) => {
        const isCR = record?.transactionType === TransactionTypeEnum.CR;
        return isCR ? <span>Rs. {commaSeparator(record?.amount)}</span> : "-";
      },
    },

    {
      title: "Balance",
      hidden: isSmScreen,
      render: (value, record) => {
        return `Rs.${commaSeparator(record?.atm?.mainBalance)}`;
      },
    },
  ];
  return (
    <PageTemplate backLink={getResponsiveBackLink()} title={"Transactions"}>
      <>
        <MyTable
          hideHeader={isSmScreen}
          onRowClickHandler={(data, index) => {
            navigate(PageLinks.wallet.transactionDetails(data?._id));
          }}
          isLoading={isLoading}
          columns={TableColumns}
          data={lists?.docs}
        />
      </>
    </PageTemplate>
  );
}

export default TransactionPage;
