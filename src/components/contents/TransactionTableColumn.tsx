import React from "react";
import { CopyOutlined } from "@ant-design/icons";
import { useAuthorization, useScreenSize } from "hooks";
import {
  AppIconType,
  GeneralStatusEnum,
  ISecondParty,
  ITableColumns,
  ITransaction,
  KycStatusEnum,
  TransactionTypeEnum,
  UserType,
} from "interfaces";
import moment from "moment/moment";
import { capitalizeFirstLetter, commaSeparator, getIconsHandler, walletToUserType } from "utils";
import { UserProfileCard } from "components";
import { PageLinks } from "constant";
import { useAppContext } from "context";
import { useQueryParams } from "hooks";

function TransactionTableColumn(hideSecondParty?: boolean): ITableColumns<ITransaction>[] {
  const { isSmScreen } = useScreenSize();
  const CheckIcon = getIconsHandler(AppIconType.CHECK);
  const { currentRole } = useAuthorization();
  const { goToWithReturnUrl } = useQueryParams();
  const {
    handler: { setSuccess },
  } = useAppContext();

  const TableColumns: ITableColumns<ITransaction>[] = [
    {
      title: "Transaction ID",
      hidden: isSmScreen,
      render: (value, record) => (
        <div className="flex items-center gap-2 group">
          <span
            className="text-blue-600 cursor-pointer hover:underline"
            onClick={(e) => {
              e.stopPropagation();
              goToWithReturnUrl(PageLinks.wallet.transactionDetails(record?._id));
            }}
          >
            {record?.transactionID}
          </span>
          <span
            className="text-gray-500 hover:text-gray-600 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              void navigator.clipboard.writeText(record?.transactionID || "");
              setSuccess("Copied");
            }}
          >
            <CopyOutlined />
          </span>
        </div>
      ),
    },
    ...(currentRole === UserType.HYRE && !hideSecondParty
      ? [
          {
            title: "Second Party",
            hidden: isSmScreen,
            render: (value, record: ITransaction) => {
              const partyDetail: ISecondParty | undefined = record?.secondParty;
              const userName = partyDetail ? partyDetail?.name?.first ?? "N/A" : "None";
              const ownerType = walletToUserType(record.secondPartyType);
              const isHyre = ownerType === UserType.HYRE;
              const isUser = ownerType === UserType.USER;
              return partyDetail ? (
                <UserProfileCard
                  profile={partyDetail?.displayPicture}
                  link={
                    isUser
                      ? { userId: partyDetail?._id, type: UserType.USER }
                      : { userId: partyDetail?._id, type: UserType.INTERNATIONAL_CARGO_VENDOR }
                  }
                  name={{
                    first: isHyre ? "HYRE" : userName,
                  }}
                  title={
                    isHyre
                      ? ""
                      : partyDetail?.kycStatus == KycStatusEnum.VERIFIED
                        ? `KYC verified-${ownerType.toUpperCase()}`
                        : `KYC unverified-${ownerType.toUpperCase()}`
                  }
                />
              ) : (
                "---"
              );
            },
          },
        ]
      : []),
    {
      title: "Description",
      hidden: isSmScreen,
      render: (value, record) => <div>{record?.description}</div>,
    },
    {
      title: "Date",
      hidden: isSmScreen,
      render: (value, record) => moment(record?.updatedAt).format("YYYY-MM-DD hh:mm A"),
    },
    {
      title: "Status",
      hidden: isSmScreen,
      render: (value, record) =>
        record?.transactionStatus === GeneralStatusEnum.DONE ? (
          <div className="flex items-center">
            <div className="bg-green-100 text-green-500 p-1 rounded-full text-xs">
              <CheckIcon />
            </div>
          </div>
        ) : (
          <span>{capitalizeFirstLetter(record?.transactionStatus)}</span>
        ),
    },
    {
      title: "DR.",
      hidden: isSmScreen,
      render: (value, record) =>
        record?.transactionType === TransactionTypeEnum.DR ? (
          <span>Rs. {commaSeparator(record?.amount)}</span>
        ) : (
          "-"
        ),
    },
    {
      title: "CR.",
      hidden: isSmScreen,
      render: (value, record) =>
        record?.transactionType === TransactionTypeEnum.CR ? (
          <span>Rs. {commaSeparator(record?.amount)}</span>
        ) : (
          "-"
        ),
    },
    {
      title: "Balance",
      hidden: isSmScreen,
      render: (value, record) => `Rs.${commaSeparator(record?.atm?.mainBalance)}`,
    },
  ];
  return TableColumns;
}

export default TransactionTableColumn;
