import React, { useContext, useEffect } from "react";
import { FilterComponent, MyTable, PageTemplate, TransactionTableColumn } from "components";
import { PageLinks } from "constant";
import { GeneralStatusEnum, ITransaction, TransactionTypeEnum } from "interfaces";
import { TransactionContext } from "context";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { usePaginationQuery, useQueryParams, useScreenSize } from "hooks";
import { capitalizeFirstLetter, commaSeparator } from "utils";

function TransactionPage() {
  const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];
  const { isLoading, lists, getListHandler } = useContext(TransactionContext);
  const navigate = useNavigate();
  const { from, to } = useQueryParams();
  const { page, pageSize, handlePaginationChange } = usePaginationQuery({
    pageSizeOptions: PAGE_SIZE_OPTIONS,
  });

  const fetchHandler = async ({ page, pageSize }: { page: number; pageSize: number }) => {
    await getListHandler({
      havePagination: true,
      page,
      pageSize,
      startDate: from,
      endDate: to,
    });
  };

  useEffect(() => {
    (async () => {
      await fetchHandler({ page, pageSize });
    })();
  }, [from, to, page, pageSize]);

  const { getResponsiveBackLink } = useQueryParams();
  const { isSmScreen } = useScreenSize();
  const TableColumns = TransactionTableColumn();

  const formatDate = (date: string) => {
    const d = moment(date);
    return moment().diff(d, "days") < 1 ? d.fromNow() : d.format("YYYY-MM-DD hh:mm A");
  };

  const renderMobileCard = (record: ITransaction) => {
    const isExpenses = record?.transactionType === TransactionTypeEnum.DR;
    const isDone = record?.transactionStatus === GeneralStatusEnum.DONE;
    const rippleStyles = {
      position: "relative",
      overflow: "hidden",
    };

    return (
      <div
        onClick={() => navigate(PageLinks.wallet.transactionDetails(record?._id))}
        style={rippleStyles as React.CSSProperties}
        className="rounded-xl border p-4 bg-white shadow-sm flex flex-col gap-2 cursor-pointer transition-transform hover:scale-[1.01] active:scale-[0.99]"
      >
        <div className="flex justify-between items-center">
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-100 text-green-600 uppercase">
            {capitalizeFirstLetter(record?.transactionStatus)}
          </span>
          <span className="text-xs text-gray-400">
            {formatDate((record?.updatedAt ?? "").toString())}
          </span>
        </div>
        <div className="font-medium text-base text-gray-800">{record?.description}</div>
        <div className="text-sm text-gray-500">
          Balance: Rs.{commaSeparator(record?.atm?.mainBalance)}
        </div>
        <div className={`text-lg font-semibold ${isExpenses ? "text-red-500" : "text-green-500"}`}>
          Rs. {commaSeparator(record?.amount)}
        </div>
      </div>
    );
  };

  return (
    <PageTemplate backLink={getResponsiveBackLink()} title={"Transactions"}>
      <div className={"flex flex-col gap-2 h-full min-h-0"}>
        <div className={"flex justify-end"}>
          <FilterComponent
            fields={{ dateRange: true, orderStatus: false }}
            required={{ dateRange: true }}
          />
        </div>
        {isSmScreen ? (
          <div className="flex flex-col gap-3">
            {lists?.docs?.map((tx) => renderMobileCard(tx))}
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex flex-col">
            <MyTable
              pagination={{
                currentPage: page,
                totalDocs: lists?.totalDocs,
                pageSize,
                pageSizeOptions: PAGE_SIZE_OPTIONS,
                showSizeChanger: true,
                onChange: (page, nextPageSize) => {
                  handlePaginationChange(page, nextPageSize);
                },
              }}
              isLoading={isLoading}
              columns={TableColumns}
              data={lists?.docs}
            />
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

export default TransactionPage;
