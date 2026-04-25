import React, { useContext, useEffect, useState } from "react";
import {
  MyButton,
  MyFile,
  MyInput,
  MyModal,
  MySegmented,
  MyTable,
  PageTemplate,
  ViewFile,
  Wallet,
} from "components";
import {
  GeneralStatusEnum,
  ITableColumns,
  IWithdraw,
  WalletOwnerTypeEnum,
  WithdrawMethodEnum,
} from "interfaces";
import moment from "moment";
import { Outlet } from "react-router-dom";
import { useAuthorization, usePaginationQuery, useQueryParams, useScreenSize } from "hooks";
import { WithdrawContext } from "context";
import { capitalizeFirstLetter, commaSeparator, StatusColor } from "utils";
import { Form, Formik } from "formik";
import * as yup from "yup";
import { ACCESS_REQUIREMENTS } from "constant";

function WithdrawRequestPage() {
  const { isLoading, lists, getListHandler } = useContext(WithdrawContext);
  const [activeTab, setActiveTab] = useState<GeneralStatusEnum>(GeneralStatusEnum.PENDING);
  const { page, pageSize, handlePaginationChange } = usePaginationQuery();
  const { getResponsiveBackLink } = useQueryParams();
  const fetchHandler = async ({
    currentPage: nextPage,
    pageSize: nextPageSize,
  }: {
    currentPage?: number;
    pageSize?: number;
  }) => {
    await getListHandler({
      status: activeTab,
      page: nextPage,
      pageSize: nextPageSize || pageSize,
      havePagination: true,
    });
  };
  const { canAccessRequirement } = useAuthorization();
  const canApproveWithdraw = canAccessRequirement(ACCESS_REQUIREMENTS.approveWithdraw);
  const canRejectWithdraw = canAccessRequirement(ACCESS_REQUIREMENTS.rejectWithdraw);
  const canManageWithdraw = canApproveWithdraw || canRejectWithdraw;
  useEffect(() => {
    (async () => {
      await fetchHandler({ currentPage: page, pageSize });
    })();
  }, [activeTab, page, pageSize]);

  const { isSmScreen } = useScreenSize();
  const AccountDetails = ({ withdraw }: { withdraw: IWithdraw }) => {
    const details = withdraw?.withdrawnTo;
    return (
      <div>
        {details?.method === WithdrawMethodEnum.ESEWA ||
        details?.method === WithdrawMethodEnum.KHALTI ? (
          <div className={"flex flex-col text-sm"}>
            <span>{capitalizeFirstLetter(details?.method)}</span>
            <span>{details?.mobileNumber}</span>
          </div>
        ) : (
          <div className={"flex flex-col "}>
            <span>{details?.bankName}</span>
            <span>Name: {details?.bankAccountName}</span>
            <span>A/C number: {details?.bankAccountNumber}</span>
          </div>
        )}
      </div>
    );
  };

  const TableColumns: ITableColumns<IWithdraw>[] = [
    {
      title: "Date",
      hidden: isSmScreen,
      render: (value, record) => {
        return moment(record?.updatedAt).format("YYYY-MM-DD hh:mm A");
      },
    },
    {
      title: "Details",
      hidden: !isSmScreen,
      render: (value, record) => {
        return (
          <div className={"w-full bg-bgSecondary p-3 rounded-md"}>
            <div className={"flex items-center justify-between"}>
              <span>{moment(record?.updatedAt).format("YYYY-MM-DD hh:mm A")}</span>
              <div
                style={{ background: StatusColor?.[record?.status] }}
                className={`text-white rounded-md px-2 py-1 text-xs`}
              >
                {capitalizeFirstLetter(record?.status)}
              </div>
            </div>
            <div className={"flex flex-col border-t mt-2 pt-2"}>
              <div className={"text-xs text-gray-500"}>Requested By</div>
              {record?.ownerType === WalletOwnerTypeEnum.VENDOR ? (
                <div className={"text-black"}>
                  {record?.owner?.name?.toString() || "N/A"} ({record?.ownerType})
                </div>
              ) : (
                <div className={"text-black"}>
                  {record?.owner?.name?.first || "N/A"} {record?.owner?.name?.last} (
                  {record?.ownerType})
                </div>
              )}
            </div>
            <div className={"flex flex-col  pt-2"}>
              <div className={"text-xs text-gray-500"}>Reasons</div>
              <div className={"text-black"}>{record?.customerReason || "N/A"}</div>
            </div>
            <div className={"grid grid-cols-2 gap-5 border-t mt-2 pt-2"}>
              <div className={"flex flex-col"}>
                <div className={"text-xs text-gray-500"}>Requested Amt.</div>
                <div className={"text-black"}>Rs. {record?.requestedAmount}</div>
              </div>
              <div className={"flex flex-col"}>
                <div className={"text-xs text-gray-500"}>Withdraw Amt.</div>
                <div className={"text-black"}>Rs. {record?.withdrawAmount}</div>
              </div>
            </div>
            <div className={"border-t mt-2 pt-2"}>
              <AccountDetails withdraw={record} />
            </div>
            <div className={"flex flex-col border-t mt-2 pt-2"}>
              <div className={"text-xs text-gray-500"}>Admin Remarks</div>
              <div className={"text-black"}>{record?.adminRemarks || "N/A"}</div>
            </div>{" "}
            <div className={"flex flex-col gap-1 border-t mt-2 pt-2"}>
              <div className={"text-xs text-gray-500"}>Proof of payments</div>
              <div className={"text-black"}>
                {record?.proofOfPayment && record?.proofOfPayment?.length > 0 ? (
                  <ViewFile
                    className={"max-w-[40px] max-h-[40px] rounded-md"}
                    name={record?.proofOfPayment}
                  />
                ) : (
                  <>N/A</>
                )}
              </div>
            </div>
            {record?.status === GeneralStatusEnum.PENDING && canManageWithdraw && (
              <div className={"w-full mt-2"}>
                <WithdrawRequestComponent
                  record={record}
                  canApproveWithdraw={canApproveWithdraw}
                  canRejectWithdraw={canRejectWithdraw}
                />
              </div>
            )}
          </div>
        );
      },
    },
    {
      title: "Requested by",
      hidden: isSmScreen || !canManageWithdraw,
      render: (value, record) => {
        return (
          <div className={"flex flex-col"}>
            <span>
              {record?.ownerType === WalletOwnerTypeEnum.VENDOR
                ? record?.owner?.name?.toString()
                : (record?.owner?.name?.first || "N/A") + " " + record?.owner?.name?.last}
            </span>
            <span className={"text-xs text-gray-500"}>{record?.ownerType}</span>
          </div>
        );
      },
    },
    {
      title: "Status",
      hidden: isSmScreen,
      render: (value, record) => {
        const Color = StatusColor[record?.status];
        return (
          <div className={"flex items-start"}>
            <div
              style={{
                background: Color,
              }}
              className={`text-white rounded-md px-2 py-1 text-xs`}
            >
              {capitalizeFirstLetter(record?.status)}
            </div>
          </div>
        );
      },
    },

    {
      title: "A/C Details",
      hidden: isSmScreen,
      render: (value, record) => {
        return <AccountDetails withdraw={record} />;
      },
    },
    {
      title: "Reason",
      hidden: isSmScreen,
      render: (value, record) => {
        return record?.customerReason;
      },
    },
    {
      title: "Remarks",
      hidden: isSmScreen,
      render: (value, record) => {
        return record?.adminRemarks || "N/A";
      },
    },

    {
      title: "Requested Amount",
      hidden: isSmScreen,
      render: (value, record) => {
        return `Rs. ${commaSeparator(record?.requestedAmount)}`;
      },
    },
    {
      title: "Withdraw Amount",
      hidden: isSmScreen,
      render: (value, record) => {
        return (
          <span
            className={`${canManageWithdraw ? "text-red-500" : "text-green-500"}`}
          >{`Rs. ${commaSeparator(record?.withdrawAmount)}`}</span>
        );
      },
    },
    {
      title: "Proof of Payment",
      hidden: isSmScreen,
      render: (value, record) => {
        return record?.proofOfPayment && record?.proofOfPayment?.length > 0 ? (
          <ViewFile
            className={"max-w-[40px] max-h-[40px] rounded-md"}
            name={record?.proofOfPayment}
          />
        ) : (
          <div>N/A</div>
        );
      },
    },
    {
      title: "",
      hidden: isSmScreen || !canManageWithdraw,
      render: (value, record) => {
        return (
          record?.status === GeneralStatusEnum.PENDING && (
            <WithdrawRequestComponent
              record={record}
              canApproveWithdraw={canApproveWithdraw}
              canRejectWithdraw={canRejectWithdraw}
            />
          )
        );
      },
    },
  ];
  return (
    <PageTemplate backLink={getResponsiveBackLink()} title={"Withdraw Requests"}>
      <div className={"flex flex-col gap-5 h-full min-h-0"}>
        <div className={"flex justify-center"}>
          <MySegmented
            activeTab={activeTab}
            setActiveTab={(val: any) => setActiveTab(val)}
            tabs={[
              {
                label: "Pending",
                key: GeneralStatusEnum.PENDING,
              },

              {
                label: "Done",
                key: GeneralStatusEnum.DONE,
              },
              {
                label: "Cancelled",
                key: GeneralStatusEnum.CANCELLED,
              },
            ]}
          />
        </div>

        <div className="flex-1 min-h-0 flex flex-col">
          <MyTable
            showSerialNumber={!isSmScreen}
            pagination={{
              currentPage: page,
              totalDocs: lists?.totalDocs,
              pageSize,
              onChange: (page, nextPageSize) => {
                handlePaginationChange(page, nextPageSize);
              },
            }}
            hideHeader={isSmScreen}
            isLoading={isLoading}
            columns={TableColumns}
            data={lists?.docs}
          />
        </div>
        <Outlet />
      </div>
    </PageTemplate>
  );
}

function WithdrawRequestComponent({
  record,
  canApproveWithdraw,
  canRejectWithdraw,
}: {
  record: IWithdraw;
  canApproveWithdraw: boolean;
  canRejectWithdraw: boolean;
}) {
  const [isOpen, setOpen] = useState(false);
  const { acceptRejectHandler, getListHandler } = useContext(WithdrawContext);

  const onSubmitHandler = async (values: any) => {
    await acceptRejectHandler(
      {
        type: values?.type,
        id: values?.id,
        remarks: values?.remarks,
        amount: values?.amount,
        proofOfPayment: [values?.proofOfPayment],
      },
      {
        onSuccess: async () => {
          await getListHandler();
          setOpen(false);
        },
      }
    );
  };
  return (
    <>
      <MyButton
        block
        variant={"outlined"}
        size={"middle"}
        onClick={() => setOpen(true)}
        name={"Proceed"}
      />
      {isOpen && (
        <MyModal title={"Withdraw Request"} onCancel={() => setOpen(false)}>
          <Formik
            validationSchema={yup.object().shape({
              amount: yup.number().min(1, "").required(" "),
            })}
            initialValues={{
              id: record?._id,
              amount: record?.requestedAmount,
              type: canApproveWithdraw ? "accept" : "reject",
              proofOfPayment: "",
            }}
            onSubmit={onSubmitHandler}
          >
            {({ setFieldValue, handleSubmit }) => {
              return (
                <Form className={"flex flex-col gap-2"}>
                  <Wallet
                    type={"summery"}
                    ownerType={record?.ownerType}
                    ownerId={record?.owner?._id}
                  />
                  <div className={"text-red-500 pb-2 rounded-md"}>
                    <span>Requested amount: Rs. {record?.requestedAmount}</span>
                  </div>

                  <MyInput
                    placeholder={"Enter amount"}
                    name={"amount"}
                    inputType={"number"}
                    label={
                      "Withdrawal Amount (This is the amount that will be credited to the customer’s account)"
                    }
                    isRequired
                  />
                  <MyInput
                    placeholder={"Enter remarks"}
                    name={"remarks"}
                    inputType={"text-area"}
                    label={"Remarks"}
                  />
                  <MyFile name={"proofOfPayment"} label={"Proof of payment"} />
                  {canApproveWithdraw ? <MyButton name={"Approve"} htmlType={"submit"} /> : null}
                  {canRejectWithdraw ? (
                    <MyButton
                      name={"Reject"}
                      color={"red"}
                      variant={canApproveWithdraw ? "text" : "filled"}
                      onClick={async () => {
                        await setFieldValue("type", "reject");
                        handleSubmit();
                      }}
                    />
                  ) : null}
                </Form>
              );
            }}
          </Formik>
        </MyModal>
      )}
    </>
  );
}

export default WithdrawRequestPage;
