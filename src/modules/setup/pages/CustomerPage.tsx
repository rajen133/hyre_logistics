import React, { useContext, useEffect } from "react";
import { MyButton, MyTable, PageTemplate, UserProfileCard } from "components";
import {
  AccessPolicyEnum,
  AppIconType,
  ITableColumns,
  IUser,
  KycStatusEnum,
  QueryNames,
  UserType,
} from "interfaces";
import { CustomerContext } from "context";
import { usePaginationQuery, useQueryParams, useSearchQuery } from "hooks";
import { Input, Tag } from "antd";
import { PageLinks } from "constant";
import { slugToLabel } from "../../kyc/helpers";
import moment from "moment";
import { useAuthorization } from "hooks";

function CustomerPage() {
  const { isLoading, lists, getListHandler } = useContext(CustomerContext);
  const { canAccessRequirement } = useAuthorization();
  const { isActiveList } = useQueryParams();
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery();
  const { searchValue, setSearchValue, updateSearch } = useSearchQuery({
    paramKey: QueryNames.SEARCH,
    onSearchChange: (value) => {
      resetPagination();
      fetchHandler(1, value);
    },
  });

  const fetchHandler = async (page = 1, search = searchValue, nextPageSize: number = pageSize) => {
    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
      page,
      pageSize: nextPageSize,
      search: search || undefined,
      havePagination: true,
    });
  };

  useEffect(() => {
    void fetchHandler(page, searchValue, pageSize);
  }, [isActiveList, page, pageSize]);

  const { getResponsiveBackLink, goToWithReturnUrl } = useQueryParams();
  const canReadCustomerDetail = canAccessRequirement(AccessPolicyEnum.READ_CUSTOMER_DETAIL);
  const TableColumns: ITableColumns<IUser>[] = [
    {
      title: "Name",
      render: (value, record) => {
        return <UserProfileCard profile={record?.displayPicture} name={record?.name} />;
      },
    },
    {
      title: "KYC Status",
      render: (value, record) => {
        return (
          <Tag color={record?.kycStatus === KycStatusEnum.VERIFIED ? "green" : "red"}>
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
        return canReadCustomerDetail ? (
          <div>
            <MyButton
              onClick={() =>
                goToWithReturnUrl(PageLinks.dashboard.userProfile(UserType.USER, record?._id))
              }
              name={"View"}
              size={"small"}
              color={"blue"}
              variant={"outlined"}
              iconPosition={"end"}
              iconType={AppIconType.RIGHT_ARROW}
            />
          </div>
        ) : (
          <span className="text-sm text-gray-400">No access</span>
        );
      },
    },
  ];
  return (
    <PageTemplate
      backLink={getResponsiveBackLink()}
      title={"Customers"}
      titleRightChildren={
        <div className="flex items-center gap-3">
          <Input.Search
            value={searchValue}
            allowClear
            placeholder="Search customer"
            onChange={(e) => {
              const value = e.target.value;
              setSearchValue(value);
              if (!value) {
                updateSearch("");
              }
            }}
            onSearch={async (value) => {
              updateSearch(value);
            }}
          />
        </div>
      }
    >
      <div className="h-full min-h-0 flex flex-col">
        <MyTable
          isLoading={isLoading}
          showSerialNumber
          columns={TableColumns}
          data={lists?.docs}
          pagination={{
            currentPage: page,
            pageSize,
            onChange: (page, nextPageSize) => {
              handlePaginationChange(page, nextPageSize);
            },
            totalDocs: lists?.totalDocs,
          }}
        />
      </div>
    </PageTemplate>
  );
}

export default CustomerPage;
