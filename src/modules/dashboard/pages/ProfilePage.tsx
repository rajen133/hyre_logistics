import React, { useContext, useEffect, useRef, useState } from "react";
import {
  MyButton,
  CanAccessPage,
  MySegmented,
  MyTable,
  PageTemplate,
  KYCDetails,
  TransactionTableColumn,
  Wallet,
  VendorDetails,
  UserProfileCard,
  ViewFile,
} from "components";
import { useAuthorization, usePaginationQuery, useQueryParams } from "hooks";
import {
  CustomerContext,
  KycContext,
  OrderContext,
  RatingContext,
  TransactionContext,
  VendorContext,
} from "context";
import { useParams, useSearchParams } from "react-router-dom";
import {
  AppIconType,
  IKyc,
  IOrder,
  IRating,
  ITableColumns,
  IUser,
  IVendor,
  KycStatusEnum,
  PackageStatusEnum,
  ParamsNames,
  UserType,
  WalletOwnerTypeEnum,
} from "interfaces";
import {
  capitalizeFirstLetter,
  commaSeparator,
  getIconsHandler,
  getPackageStatusColor,
} from "utils";
import moment from "moment";
import { Rate, Skeleton } from "antd";
import { KYC_MESSAGE } from "../../kyc/helpers";
import RoleManagementPanel from "modules/access-control/components/RoleManagementPanel";
import VendorUsersPanel from "modules/access-control/components/VendorUsersPanel";
import RoleContextProvider from "modules/setup/context/RoleContext";
import UserContextProvider from "modules/setup/context/UserContext";
import { AccessPolicyEnum } from "interfaces";

enum Tabs {
  "TRANSACTIONS" = "TRANSACTIONS",
  "ORDERS" = "ORDERS",
  "KYC" = "KYC",
  "REVIEW_RECEIVED" = "REVIEW_RECEIVED",
  "REVIEW_GIVEN" = "REVIEW_GIVEN",
  "ROLES" = "ROLES",
  "USERS" = "USERS",
}
function ProfilePage() {
  const params = useParams<ParamsNames>();
  const userType: any = params.TYPE;
  const id = params.ID;
  const { getResponsiveBackLink } = useQueryParams();
  const [isLoading, setLoading] = useState(false);
  const { canAccessRequirement } = useAuthorization();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = (searchParams.get("tab") as Tabs) || Tabs.KYC;
  const setActiveTab = (value: Tabs) =>
    setSearchParams((prev) => {
      prev.set("tab", value);
      return prev;
    });
  const { getMyKycHandler: getKYCDetails, myKyc: kycDetails } = useContext(KycContext);
  const { getListHandler: getOrdersHandler } = useContext(OrderContext);
  const { getDetailsHandler: getVendorDetailsHandler, details: vendorDetails } =
    useContext(VendorContext);
  const { getDetailsHandler: getCustomerDetailsHandler, details: customerDetails } =
    useContext(CustomerContext);
  const {
    getAverageRatingHandler,
    averageRating,
    getListHandler: getReceivedRatingHandler,
    getGivenRatingHandler,
  } = useContext(RatingContext);
  const isUserProfileView = userType == UserType.USER;
  const profileRequirement = isUserProfileView
    ? AccessPolicyEnum.READ_CUSTOMER_DETAIL
    : AccessPolicyEnum.READ_VENDOR_DETAIL;
  const canReadProfile = canAccessRequirement(profileRequirement);
  const canReadTransactions = canAccessRequirement(
    isUserProfileView
      ? AccessPolicyEnum.READ_CUSTOMER_TRANSACTIONS
      : AccessPolicyEnum.READ_VENDOR_TRANSACTIONS
  );
  const canReadOrders = canAccessRequirement(
    isUserProfileView ? AccessPolicyEnum.READ_CUSTOMER_ORDERS : AccessPolicyEnum.READ_VENDOR_ORDERS
  );
  const canReadKycDetail = canAccessRequirement(AccessPolicyEnum.READ_KYC_DETAIL);
  const canReadRoles = canAccessRequirement(AccessPolicyEnum.READ_ROLES);
  const canReadUsers = canAccessRequirement(AccessPolicyEnum.USER_MANAGEMENT);
  const canReadReviews = canAccessRequirement(
    isUserProfileView
      ? AccessPolicyEnum.READ_CUSTOMER_REVIEWS
      : AccessPolicyEnum.READ_VENDOR_REVIEWS
  );
  const tabs = [
    {
      label: isUserProfileView ? "KYC" : "Profile",
      key: Tabs.KYC,
      enabled: !isUserProfileView || canReadKycDetail,
    },
    { label: "Transactions", key: Tabs.TRANSACTIONS, enabled: canReadTransactions },
    { label: "Orders", key: Tabs.ORDERS, enabled: canReadOrders },
    { label: "Roles", key: Tabs.ROLES, enabled: !isUserProfileView && canReadRoles },
    { label: "Users", key: Tabs.USERS, enabled: !isUserProfileView && canReadUsers },
    { label: "Review Received", key: Tabs.REVIEW_RECEIVED, enabled: canReadReviews },
    { label: "Review Provided", key: Tabs.REVIEW_GIVEN, enabled: canReadReviews },
  ].filter((tab) => tab.enabled);

  useEffect(() => {
    if (!tabs.some((tab) => tab.key === activeTab) && tabs[0]) {
      setActiveTab(tabs[0].key);
    }
  }, [activeTab, tabs]);

  useEffect(() => {
    (async () => {
      if (!canReadProfile) return;
      const query = {
        ...(isUserProfileView ? { customerID: id } : { vendorID: id }),
        havePagination: true,
      };
      setLoading(true);
      await Promise.all([
        ...(canReadOrders ? [getOrdersHandler(query)] : []),
        ...(canReadReviews ? [getAverageRatingHandler(query)] : []),
        ...(canReadReviews ? [getGivenRatingHandler(query), getReceivedRatingHandler(query)] : []),
        ...(isUserProfileView
          ? [
              getCustomerDetailsHandler(id),
              ...(canReadKycDetail ? [getKYCDetails({ customerID: id })] : []),
            ]
          : [getVendorDetailsHandler(id)]),
      ]);
      setLoading(false);
    })();
  }, [userType, id, canReadOrders, canReadKycDetail, canReadProfile, canReadReviews]);
  return (
    <CanAccessPage requirement={profileRequirement}>
      <div
        className={
          "grid sm:grid-cols-[400px_auto] grid-cols-1 sm:h-full h-auto overflow-y-scroll gap-5"
        }
      >
        <PageTemplate
          transparentPage
          backLink={getResponsiveBackLink()}
          title={isLoading ? "Profile" : isUserProfileView ? "User Profile" : "Vendor Profile"}
        >
          <div className={"flex flex-col gap-5 sm:h-full h-auto overflow-y-scroll"}>
            <UserDetails
              averageRating={averageRating?.average}
              customerDetails={customerDetails}
              vendorDetails={vendorDetails}
              userType={userType}
              id={id}
              isLoading={isLoading}
            />
          </div>
        </PageTemplate>
        <PageTemplate>
          <div
            className={"flex flex-col gap-5 sm:h-full h-auto sm:overflow-y-scroll overflow-auto"}
          >
            <div className={"flex justify-center "}>
              <MySegmented
                activeTab={activeTab}
                setActiveTab={(value: any) => setActiveTab(value)}
                tabs={tabs}
              />
            </div>

            {activeTab === Tabs.TRANSACTIONS && canReadTransactions ? (
              <TransactionTab isUser={isUserProfileView} id={id} />
            ) : activeTab === Tabs.ORDERS && canReadOrders ? (
              <OrderTab isUser={isUserProfileView} id={id} />
            ) : activeTab === Tabs.ROLES && canReadRoles ? (
              <RoleContextProvider>
                <RoleManagementPanel
                  service={UserType.INTERNATIONAL_CARGO_VENDOR}
                  scope="vendor"
                  vendorId={id}
                  emptyMessage="No vendor roles found for this workspace."
                />
              </RoleContextProvider>
            ) : activeTab === Tabs.USERS && canReadUsers ? (
              <UserContextProvider>
                <VendorUsersPanel vendorId={id || ""} />
              </UserContextProvider>
            ) : activeTab === Tabs.KYC ? (
              <KYCTab
                vendorDetails={vendorDetails}
                isUser={isUserProfileView}
                kycDetails={kycDetails}
              />
            ) : (
              <RatingTab
                showGivenRating={activeTab == Tabs.REVIEW_GIVEN}
                isUser={isUserProfileView}
                id={id}
              />
            )}
          </div>
        </PageTemplate>
      </div>
    </CanAccessPage>
  );
}

const TransactionTab = ({ isUser, id }: { isUser: boolean; id?: string }) => {
  const {
    getListHandler: getTransactionHandler,
    lists: transactions,
    isLoading,
  } = useContext(TransactionContext);
  const TableColumns = TransactionTableColumn(isUser);
  const { page, pageSize, handlePaginationChange } = usePaginationQuery({
    pageKey: "profileTransactionsPage",
    pageSizeKey: "profileTransactionsPageSize",
  });
  const getTransactionHandlerRef = useRef(getTransactionHandler);

  getTransactionHandlerRef.current = getTransactionHandler;

  useEffect(() => {
    void getTransactionHandlerRef.current({
      havePagination: true,
      page,
      pageSize,
      ...(isUser ? { customerID: id } : { vendorID: id }),
    });
  }, [id, isUser, page, pageSize]);

  return (
    <div className="h-full min-h-0 flex flex-col">
      <MyTable
        pagination={{
          currentPage: page,
          totalDocs: transactions?.totalDocs,
          pageSize,
          onChange: async (nextPage, nextPageSize) => {
            handlePaginationChange(nextPage, nextPageSize);
          },
        }}
        isLoading={isLoading}
        columns={TableColumns}
        data={transactions?.docs}
      />
    </div>
  );
};
const OrderTab = ({ isUser, id }) => {
  const { getListHandler: getOrdersHandler, lists: orders, isLoading } = useContext(OrderContext);
  const { goToActivityDetails } = useQueryParams();
  const { page, pageSize, handlePaginationChange } = usePaginationQuery({
    pageKey: "ordersPage",
    pageSizeKey: "ordersPageSize",
  });
  const getOrdersHandlerRef = useRef(getOrdersHandler);

  getOrdersHandlerRef.current = getOrdersHandler;
  const counterPartyTitle = isUser ? "Vendor Name" : "Customer Name";

  const TableColumns: ITableColumns<IOrder>[] = [
    {
      title: "Date",
      render: (value, record) => moment(record?.bookedDate).format("YYYY-MM-DD"),
    },
    {
      title: "Waybill",
      render: (value, record) => record?.wayBillNumber,
    },
    {
      title: counterPartyTitle,
      render: (value, record) => (
        <UserProfileCard
          profile={isUser ? record?.vendor?.displayPicture : record?.customer?.displayPicture}
          name={
            isUser
              ? { first: record?.vendor?.legalName || "" }
              : record?.customer?.name || { first: "" }
          }
          link={
            isUser
              ? { userId: record?.customer?._id, type: UserType.USER }
              : { userId: record?.vendor?._id, type: UserType.INTERNATIONAL_CARGO_VENDOR }
          }
        />
      ),
    },
    {
      title: "Status",
      render: (value, record) => {
        const statusLabel =
          record?.status === PackageStatusEnum.SHIPMENT_ORDERED
            ? "Order request"
            : capitalizeFirstLetter(record?.status);
        const statusColor = getPackageStatusColor(record?.status);
        return (
          <div
            style={{
              color: statusColor,
            }}
          >
            {statusLabel}
          </div>
        );
      },
    },
    {
      title: "Source",
      render: (value, record) => <div>{capitalizeFirstLetter(record?.sourceCountry)}</div>,
    },
    {
      title: "Destination",
      render: (value, record) => <div>{capitalizeFirstLetter(record?.destinationCountry)}</div>,
    },

    {
      title: "Amount",
      render: (value, record) => `Rs.${commaSeparator(record?.payment?.orderAmount)}`,
    },
    {
      title: "",
      render: (value, record) => {
        return (
          <MyButton
            name={"Details"}
            color={"blue"}
            size={"small"}
            variant={"outlined"}
            iconPosition={"end"}
            iconType={AppIconType.RIGHT_ARROW}
            onClick={() => {
              goToActivityDetails(record?._id);
            }}
          />
        );
      },
    },
  ];

  useEffect(() => {
    void getOrdersHandlerRef.current({
      havePagination: true,
      page,
      pageSize,
      ...(isUser ? { customerID: id } : { vendorID: id }),
    });
  }, [id, isUser, page, pageSize]);

  return (
    <div className="h-full min-h-0 flex flex-col">
      <MyTable
        pagination={{
          currentPage: page,
          totalDocs: orders?.totalDocs,
          pageSize,
          onChange: async (page, nextPageSize) => {
            handlePaginationChange(page, nextPageSize);
          },
        }}
        isLoading={isLoading}
        columns={TableColumns}
        data={orders?.docs}
      />
    </div>
  );
};
const RatingTab = ({ isUser, id, showGivenRating }) => {
  const {
    givenRating,
    getGivenRatingHandler,
    getListHandler: getReceivedRatingHandler,
    lists: receivedRating,
    isGivenRatingLoading,
    isLoading: isReceivedRatingLoading,
  } = useContext(RatingContext);

  const TableColumns: ITableColumns<IRating>[] = [
    {
      title: "Date",
      render: (value, record) => moment(record?.createdAt).format("YYYY-MM-DD"),
    },
    {
      title: "Rating",
      render: (value, record) => <Rate disabled value={record?.rating} />,
    },
    {
      title: "Review",
      render: (value, record) => record?.reviews?.join(", "),
    },
  ];
  const totalDocs = showGivenRating ? givenRating?.totalDocs : receivedRating?.totalDocs;
  const isLoading = showGivenRating ? isGivenRatingLoading : isReceivedRatingLoading;
  const data = showGivenRating ? givenRating?.docs : receivedRating?.docs;
  const fetchHandler = showGivenRating ? getGivenRatingHandler : getReceivedRatingHandler;
  const { page, pageSize, handlePaginationChange } = usePaginationQuery({
    pageKey: showGivenRating ? "givenRatingsPage" : "receivedRatingsPage",
    pageSizeKey: showGivenRating ? "givenRatingsPageSize" : "receivedRatingsPageSize",
  });
  const fetchHandlerRef = useRef(fetchHandler);

  fetchHandlerRef.current = fetchHandler;

  useEffect(() => {
    void fetchHandlerRef.current({
      havePagination: true,
      page,
      pageSize,
      ...(isUser ? { customerID: id } : { vendorID: id }),
    });
  }, [id, isUser, page, pageSize, showGivenRating]);
  return (
    <div className="h-full min-h-0 flex flex-col">
      <MyTable
        pagination={{
          currentPage: page,
          totalDocs,
          pageSize,
          onChange: async (page, nextPageSize) => {
            handlePaginationChange(page, nextPageSize);
          },
        }}
        isLoading={isLoading}
        columns={TableColumns}
        data={data}
      />
    </div>
  );
};
const KYCTab = ({
  kycDetails,
  vendorDetails,
  isUser,
}: {
  kycDetails: IKyc;
  vendorDetails: IVendor;
  isUser: boolean;
}) => {
  const StatusDetails = KYC_MESSAGE?.[kycDetails?.status];
  if (isUser) {
    return (
      <div className={"flex flex-col gap-4"}>
        <div className={"flex justify-start"}>
          <div
            className={"text-white text-sm p-1 px-2 rounded-3xl"}
            style={{
              backgroundColor: StatusDetails?.color,
            }}
          >
            {capitalizeFirstLetter(kycDetails?.status)}
          </div>
        </div>

        <KYCDetails details={kycDetails} />
      </div>
    );
  } else {
    return <VendorDetails details={vendorDetails} />;
  }
};

const UserDetails = ({
  id,
  userType,
  customerDetails,
  vendorDetails,
  isLoading,
  averageRating,
}: {
  id: string;
  userType: UserType;
  customerDetails: IUser;
  vendorDetails: IVendor;
  isLoading?: boolean;
  averageRating?: number;
}) => {
  const CheckIcon = getIconsHandler(AppIconType.CHECK);
  const { isAdmin } = useAuthorization();
  const isCustomer = userType == UserType.USER;
  const details = (() => {
    return {
      displayPicture: isCustomer
        ? customerDetails?.displayPicture
        : vendorDetails?.logo || vendorDetails?.displayPicture,
      isVerified: isCustomer
        ? customerDetails?.kycStatus == KycStatusEnum.VERIFIED
        : vendorDetails?.kycStatus === KycStatusEnum.VERIFIED,
      name: isCustomer
        ? `${customerDetails?.name?.first || ""} ${customerDetails?.name?.last || ""}`
        : vendorDetails?.legalName,
      email: isCustomer ? customerDetails?.email : vendorDetails?.primaryEmail,
      rating: averageRating,
    };
  })();
  if (isLoading) {
    return <Skeleton active />;
  }
  return (
    <div className={"flex flex-col gap-2"}>
      <div className={"flex flex-col sm:py-2 py-5 items-center justify-center"}>
        <div className={"flex flex-col items-center gap-4"}>
          {details?.displayPicture ? (
            <div className={"relative  h-20 w-20 max-h-20 max-w-20 rounded-full bg-ash-100"}>
              <ViewFile
                canPreview={false}
                name={[details?.displayPicture]}
                className={"sm:max-w-20 sm:max-h-20 max-h-28 max-w-28 rounded-full object-cover"}
              />
              {details?.isVerified && (
                <div
                  className={
                    "absolute sm:bottom-[0px] bottom-1 right-1 bg-green-500 shadow-lg text-white rounded-full p-1 border-2 border-white"
                  }
                >
                  <CheckIcon className={"text-xs"} />
                </div>
              )}
            </div>
          ) : (
            <div className={"h-28 w-28 rounded-full bg-gray-200"}></div>
          )}
          <div className={"flex flex-col items-center"}>
            <span className={"text-xl font-medium"}>{details?.name}</span>
            <span className={"text-sm text-gray-500"}>{details?.email || ""}</span>
            <Rate disabled value={details?.rating} />
          </div>
        </div>
      </div>
      {isAdmin && (
        <Wallet
          ownerId={id}
          ownerType={isCustomer ? WalletOwnerTypeEnum.CUSTOMER : WalletOwnerTypeEnum.VENDOR}
          type={"summery"}
        />
      )}
    </div>
  );
};
export default ProfilePage;
//
