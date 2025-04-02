import React, { useContext, useEffect, useState } from "react";
import {
  EmptyMessageComponent,
  LoadingAnimation,
  MyButton,
  MyTab,
} from "components";
import { ActivityContext, OrderContext } from "../context";
import {
  AppIconType,
  IOrder,
  ParamsNames,
  QueryNames,
  UserType,
} from "interfaces";
import {
  capitalizeFirstLetter,
  getIconsHandler,
  getPackageStatusColor,
} from "utils";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useAuthorization, useQueryParams, useScreenSize } from "hooks";
import {
  BillingDetailsComponent,
  BoxLabelReport,
  EditBulkPackageModal,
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
          {!isUser && <InvoiceReport order={details} />}
          {!isUser && <WayBillReport order={details} />}
          {!isUser && <BoxLabelReport order={details} />}
          <div
            onClick={() => {
              goToSupportDetails({
                activity: idOf === "activity" ? ID : "",
                order: idOf === "order" ? ID : "",
              });
            }}
            className={
              "flex items-center gap-1 bg-gray-100 p-2 rounded-md cursor-pointer hover:bg-gray-200"
            }
          >
            <SupportIcon />
            <span className={"text-xs"}>Support</span>
          </div>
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
            <PackageDetails details={details} />
            {!isUser && (
              <div className="flex flex-col w-full  bg-gradient-to-r from-blue-500 to-purple-600 text-white  rounded-md p-2">
                <span className="text-lg">Manage Packages & Invoice</span>
                <p className="text-sm opacity-90">
                  Edit packages and create invoices efficiently.
                </p>
                <MyButton
                  onClick={() => navigate(PageLinks.order.editFIT(ID))}
                  iconType={AppIconType.EDIT}
                  name={"Edit"}
                  variant={"outlined"}
                  block
                  size={"middle"}
                  color={"blue"}
                />
              </div>
            )}
            <VendorAndTripDetails details={details} />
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
        {/*TODO: image*/}
        <div
          className={
            "h-[30px] w-[30px] bg-gray-100 flex items-center justify-center overflow-hidden rounded-md text-black"
          }
        >
          <img
            alt={`vendor-icon`}
            className={`w-full h-full`}
            src={`https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/7b/4c/8c/7b4c8cab-694f-deee-cd8d-0d26c3239626/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/460x0w.webp`}
          />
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
const PackageDetails = ({ details }: { details: IOrder }) => {
  const [active, setActive] = useState<"vendor" | "customer">("customer");
  const { currentRole } = useAuthorization();
  const isUser = currentRole === UserType.USER;
  const items =
    active === "vendor" ? details?.itemsVendor : details?.itemsCustomer;
  // TODO: able to edit package on status package receive
  const [editVendorPackage, setVendorPackage] = useState(false);
  const { isPackageEditable, showVendorPackages } = getEditableFields(
    details?.status,
  );

  const canEdit = !isUser && isPackageEditable;
  useEffect(() => {
    if (showVendorPackages) {
      setActive("vendor");
    }
  }, [showVendorPackages]);

  return (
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
        tabBarExtraContent={
          <div>
            {canEdit && (
              <div className={"flex justify-end"}>
                <MyButton
                  size={"small"}
                  variant={"outlined"}
                  color={"green"}
                  name={"Verify packages"}
                  onClick={() => setVendorPackage(true)}
                />
              </div>
            )}
          </div>
        }
      />
      <div className={" text-sm"}>
        {items?.map((e, key) => {
          const isLast = items?.length - 1 == key;
          return (
            <div
              key={key}
              className={`flex flex-col gap-1 px-2 py-1 ${!isLast && "border-b"}`}
            >
              <div className={"flex items-center justify-between"}>
                <span>{e?.description}</span>
              </div>
              <div
                className={
                  "flex items-center justify-between text-gray-400 text-sm"
                }
              >
                <span>
                  {e?.length}" x {e?.breadth}" x {e?.height}"
                </span>
                <span>{e?.weight}kg.</span>
              </div>
            </div>
          );
        })}
        {editVendorPackage && (
          <EditBulkPackageModal
            details={details}
            onClose={() => setVendorPackage(false)}
          />
        )}
      </div>
    </div>
  );
};

export default ActivityDetailsPage;
