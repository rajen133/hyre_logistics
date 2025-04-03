import React, { useContext, useEffect, useState } from "react";
import {
  EmptyMessageComponent,
  LoadingAnimation,
  MyButton,
  MyTab,
  MyTable,
  ViewFile,
} from "components";
import { ActivityContext, OrderContext } from "../context";
import {
  AppIconType,
  IOrder,
  IOrderItems,
  ITableColumns,
  ParamsNames,
  QueryNames,
  UserType,
} from "interfaces";
import {
  calcVolumetricWeight,
  capitalizeFirstLetter,
  getIconsHandler,
  getPackageStatusColor,
} from "utils";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useAuthorization, useQueryParams, useScreenSize } from "hooks";
import {
  ApplyCouponForm,
  BillingDetailsComponent,
  BoxLabelReport,
  EntityDetailsComponent,
  InvoiceReport,
  TimelineComponent,
  WayBillReport,
} from "../components";
import { getEditableFields } from "../helpers";
import { PageLinks } from "constant";

function ActivityDetailsPage() {
  const params = useParams<ParamsNames>();
  const [query] = useSearchParams();
  const ID = params?.ID || query?.get(QueryNames.ID);
  const { currentRole } = useAuthorization();
  const isUser = currentRole === UserType.USER;
  const navigate = useNavigate();

  const canEditPackages = false;

  const BackIcon = getIconsHandler(AppIconType.BACK);
  const SupportIcon = getIconsHandler(AppIconType.SUPPORT);

  const {
    getDetailsHandler: getActivityDetailsHandler,
    isDetailsLoading: isActivityDetailsLoading,
    details: activityDetails,
  } = useContext(ActivityContext);
  const {
    getDetailsHandler: getOrderDetailsHandler,
    isDetailsLoading: isOrderDetailsLoading,
    details: orderDetails,
  } = useContext(OrderContext);
  const idOf = currentRole === UserType.USER ? "activity" : "order";

  const details = (() => {
    if (currentRole === UserType.USER) {
      return activityDetails?.courier?.order;
    } else {
      return orderDetails;
    }
  })();
  const { isSmScreen } = useScreenSize();
  const getDetailsHandler = (id: string) => {
    if (currentRole === UserType.USER) {
      return getActivityDetailsHandler(id);
    } else {
      return getOrderDetailsHandler(id);
    }
  };
  const { goToSupportDetails } = useQueryParams();

  useEffect(() => {
    (async () => {
      if (!ID) return;
      await getDetailsHandler(ID);
    })();
  }, [ID]);
  const isDetailsLoading = isOrderDetailsLoading || isActivityDetailsLoading;
  return (
    <div
      className={"border rounded-md flex  h-full  flex-col overflow-y-scroll"}
    >
      <div
        className={
          "bg-white  flex  justify-between items-center  p-5 border-b font-medium text-gray-800"
        }
      >
        <div className={"flex items-center gap-2"}>
          {isSmScreen && (
            <BackIcon
              onClick={() => navigate(PageLinks.activity.list)}
              className={"text-[24px]"}
            />
          )}
          <span>Shipping Order Info</span>
        </div>
        <div className={"flex items-center gap-2"}>
          {!isUser && (
            <>
              <InvoiceReport order={details} />
              <WayBillReport order={details} />
              <BoxLabelReport order={details} />
            </>
          )}
          <MyButton
            iconType={AppIconType.SUPPORT}
            size={"middle"}
            variant={"outlined"}
            onClick={() => {
              goToSupportDetails({
                activity: idOf === "activity" ? ID : "",
                order: idOf === "order" ? ID : "",
              });
            }}
            name={"Support"}
          />
        </div>
      </div>
      {isDetailsLoading ? (
        <div className={"flex  w-full items-center justify-center h-full"}>
          <LoadingAnimation />
        </div>
      ) : !details ? (
        <EmptyMessageComponent message={"Something went wrong"} />
      ) : (
        <div
          className={
            "grid sm:grid-cols-2 grid-cols-1 sm:gap-5 gap-2 sm:p-5 p-3 bg-bgSecondary h-full overflow-y-scroll"
          }
        >
          <div className={"flex flex-col gap-2"}>
            <EntityDetailsComponent details={details} />
            <TimelineComponent
              details={details}
              getDetailsHandler={() => getDetailsHandler(ID)}
            />
          </div>
          <div className={"flex flex-col gap-2"}>
            <PackageDetails details={details} id={ID} />
            <VendorAndTripDetails details={details} />
            <ApplyCouponForm activityId={ID} details={details} />
            <BillingDetailsComponent id={ID} details={details} />
          </div>
        </div>
      )}
    </div>
  );
}

const VendorAndTripDetails = ({ details }: { details: IOrder }) => {
  const TransferIcon = getIconsHandler(AppIconType.TRANSFER);

  return (
    <div className={"bg-white text-sm rounded-md"}>
      <div className={"flex items-center justify-between border-b p-2"}>
        <div className={"flex items-center gap-2"}>
          <span className={""}>#{details?.wayBillNumber}</span>
        </div>
        <div
          style={{
            backgroundColor: getPackageStatusColor(details?.status),
          }}
          className={`text-white p-1 px-2  text-[0.8rem] rounded-sm`}
        >
          {capitalizeFirstLetter(details?.status)}
        </div>
      </div>
      {/*src-dest country*/}
      <div className={"flex items-center justify-between p-2"}>
        <div className={"flex flex-col"}>
          <span className={"font-bold"}>{details?.sourceCountry}</span>
        </div>{" "}
        <div>
          <TransferIcon className={"text-[1.5rem]"} />
        </div>
        <div className={"flex flex-col"}>
          <span className={"font-bold"}>{details?.destinationCountry}</span>
        </div>
      </div>

      {/*vendor details*/}
      <div className={"flex items-center gap-2 p-2 border-t"}>
        <div
          className={
            "h-[30px] w-[30px] bg-gray-100 flex items-center justify-center overflow-hidden rounded-md text-black"
          }
        >
          <ViewFile name={[details?.vendor?.logo]} />
        </div>
        <div className={"flex flex-col"}>
          <span className={"text-green-500 text-[0.8rem]"}>
            {details?.deliveryType?.name}
          </span>
          <span className={" font-medium"}>{details?.vendor?.name}</span>
        </div>
      </div>
    </div>
  );
};
const PackageDetails = ({ details, id }: { details: IOrder; id: string }) => {
  const [active, setActive] = useState<"vendor" | "customer">("customer");
  const navigate = useNavigate();
  const { currentRole } = useAuthorization();
  const isUser = currentRole === UserType.USER;
  const items =
    active === "vendor" ? details?.itemsVendor : details?.itemsCustomer;
  const { isPackageEditable, showVendorPackages } = getEditableFields(
    details?.status,
  );

  const canEdit = !isUser && isPackageEditable;
  useEffect(() => {
    if (showVendorPackages) {
      setActive("vendor");
    }
  }, [showVendorPackages]);

  const ProductColumn: ITableColumns<IOrderItems>[] = [
    {
      title: "Description",
      render: (value, record, index) => {
        return (
          <div className={"flex flex-col "}>
            <span>{record?.description}</span>
            <span className={"text-xs text-gray-500"}>
              {record?.commodity?.map((e) => e?.name).join(", ")}
            </span>
          </div>
        );
      },
    },

    {
      title: "WT.",
      width: 100,
      render: (value, record, index) => {
        return `${record?.weight} KG.`;
      },
    },
    {
      title: "Volumetric WT.",
      width: 100,
      render: (value, record, index) => {
        return `${calcVolumetricWeight(
          record?.length,
          record?.breadth,
          record?.height,
        )} KG.`;
      },
    },
    {
      title: "Chargeable WT.",
      width: 100,
      render: (value, record, index) => {
        return <div className={""}>{record?.chargeableWeight} KG.</div>;
      },
    },
  ];

  return (
    <>
      <div className={"bg-white px-2 rounded-md"}>
        <MyTab
          activeTab={active}
          setActiveTab={(val: any) => setActive(val)}
          tabs={[
            showVendorPackages && {
              key: "vendor",
              label: "Verified Packages",
            },
            {
              key: "customer",
              label: "Customer Requests",
            },
          ]}
        />
        <MyTable columns={ProductColumn} data={items} />
      </div>
      {canEdit && (
        <div className="flex flex-col w-full  bg-gradient-to-r from-blue-500 to-purple-600 text-white  rounded-md p-2">
          <span className="text-lg">Manage Packages & Invoice</span>
          <p className="text-sm opacity-90">
            Edit packages and create invoices efficiently.
          </p>
          <MyButton
            onClick={() => navigate(PageLinks.order.editFIT(id))}
            iconType={AppIconType.EDIT}
            name={"Edit"}
            variant={"outlined"}
            block
            size={"middle"}
            color={"blue"}
          />
        </div>
      )}
    </>
  );
};

export default ActivityDetailsPage;
