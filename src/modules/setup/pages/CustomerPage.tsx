import React, { useContext, useEffect } from "react";
import {
  MyButton,
  MyTable,
  PageHelmet,
  PageTemplate,
  UserProfileCard,
} from "components";
import {
  AppIconType,
  ITableColumns,
  IUser,
  KycStatusEnum,
  UserType,
} from "interfaces";
import { CustomerContext } from "context";
import { useQueryParams } from "hooks";
import { Tag } from "antd";
import { getSerialNumber } from "utils";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "constant";
import { slugToLabel } from "../../kyc/helpers";
import moment from "moment";

function CustomerPage() {
  const { isLoading, lists, getListHandler, currentPage } =
    useContext(CustomerContext);
  const { isActiveList } = useQueryParams();

  const fetchHandler = async (page?: number) => {
    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
      page: page,
    });
  };
  useEffect(() => {
    (async () => {
      await fetchHandler(1);
    })();
  }, [isActiveList]);
  const { getResponsiveBackLink, goToWithReturnUrl } = useQueryParams();
  const navigate = useNavigate();
  const TableColumns: ITableColumns<IUser>[] = [
    {
      title: "S.N.",
      render: (value, record, index) => {
        return getSerialNumber(index, currentPage);
      },
    },
    {
      title: "Name",
      render: (value, record) => {
        return (
          <UserProfileCard
            profile={record?.displayPicture}
            name={record?.name}
          />
        );
      },
    },
    {
      title: "KYC Status",
      render: (value, record) => {
        return (
          <Tag
            color={
              record?.kycStatus === KycStatusEnum.VERIFIED ? "green" : "red"
            }
          >
            {record?.kycStatus ? slugToLabel(record?.kycStatus) : "N/A"}
          </Tag>
        );
      },
    },
    {
      title: "OTP Verified",
      render: (value, record) => {
        return (
          <Tag color={record?.isEmailVerified ? "green" : "red"}>
            {record?.isEmailVerified ? "Verified" : "Unverified"}
          </Tag>
        );
      },
    },

    {
      title: "Email",
      render: (value, record) => {
        return record?.email;
      },
    },
    {
      title: "Joined On",
      render: (value, record) => {
        return moment(record?.createdAt).format("YYYY-MM-DD hh:mm A");
      },
    },
    {
      title: "",
      render: (value, record) => {
        return (
          <div>
            <MyButton
              onClick={() =>
                goToWithReturnUrl(
                  PageLinks.dashboard.userProfile(UserType.USER, record?._id),
                )
              }
              name={"View"}
              size={"small"}
              color={"blue"}
              variant={"outlined"}
              iconPosition={"end"}
              iconType={AppIconType.RIGHT_ARROW}
            />
          </div>
        );
      },
    },
  ];
  return (
    <>
      <PageHelmet title="Setup | Customers" />
      <PageTemplate backLink={getResponsiveBackLink()} title={"Customers"}>
        <MyTable
          isLoading={isLoading}
          columns={TableColumns}
          data={lists?.docs}
          pagination={{
            currentPage: currentPage,
            onChange: async (page) => {
              await fetchHandler(page);
            },
            totalDocs: lists?.totalDocs,
          }}
        />
      </PageTemplate>
    </>
  );
}

export default CustomerPage;
