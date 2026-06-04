import React, { useContext } from "react";
import { AppIconType, IOrder, KycStatusEnum, UserType } from "interfaces";
import {
  capitalizeFirstLetter,
  formatWeight,
  getAddressHandler,
  getIconsHandler,
  getPackageStatusColor,
  getPhoneWithCountryCode,
} from "utils";
import { useAuthorization } from "hooks";
import { MyButton, UserProfileCard, ViewFile } from "components";
import moment from "moment/moment";
import { FiTruck } from "react-icons/fi";
import { useAppContext, OptionContext } from "context";
import { PackageEditComponent } from "./index";
import OrderDetailItem from "./OrderDetailItem";
import { getOrderCarrierLogo, getOrderCarrierName, getOrderDeliveryTypeName } from "../helpers";

const SectionHeader = ({ title, action }: { title: string; action?: React.ReactNode }) => {
  return (
    <div className={"mb-3 flex items-center justify-between gap-2"}>
      <span className={"text-base font-semibold text-primary"}>{title}</span>
      {action}
    </div>
  );
};

type DetailCardBreakpoint = "md" | "lg";

const detailGridClassByBreakpoint: Record<DetailCardBreakpoint, string> = {
  md: "grid grid-cols-1 gap-3 md:grid-cols-2",
  lg: "grid grid-cols-1 gap-3 lg:grid-cols-2",
};

const tripGridClassByBreakpoint: Record<DetailCardBreakpoint, string> = {
  md: "grid grid-cols-1 gap-4 pt-5 md:grid-cols-2",
  lg: "grid grid-cols-1 gap-4 pt-5 lg:grid-cols-2",
};

const VendorAndTripDetails = ({
  details,
  detailCardBreakpoint,
}: {
  details: IOrder;
  detailCardBreakpoint: DetailCardBreakpoint;
}) => {
  const ParcelIcon = getIconsHandler(AppIconType.PARCEL);
  const {
    isAuthenticated,
    handler: { setSuccess },
  } = useAppContext();
  const { isUser, isAdmin } = useAuthorization();
  const {
    optionObject: { deliveryTypeObject },
  } = useContext(OptionContext);
  const deliveryTypeName = getOrderDeliveryTypeName(details, deliveryTypeObject);
  const carrierName = getOrderCarrierName(details);
  const carrierLogo = getOrderCarrierLogo(details);

  const showUserDetails = !isUser && !details?.isFIT && isAuthenticated;
  const showParcelInfo = !details?.isFIT && isAuthenticated;
  const showPickupAgentInfo = details?.pickupAgent?.name || details?.pickupAgent?.vendor?.legalName;
  const showOrderDetails = !isUser && isAuthenticated;
  const showInvoiceDetails = !isUser && isAuthenticated;
  const detailGridClass = detailGridClassByBreakpoint[detailCardBreakpoint];
  const tripGridClass = tripGridClassByBreakpoint[detailCardBreakpoint];

  return (
    <div className={"flex w-full flex-col gap-4"}>
      <div className={"rounded-3xl border border-ash-200 bg-white p-5"}>
        <div className={"mb-5 flex items-end justify-between gap-4 border-b border-ash-100 pb-4"}>
          <div className={"flex flex-col gap-1"}>
            <span className={"text-[11px] font-medium uppercase tracking-wide text-ash-500"}>
              Waybill Number
            </span>
            <MyButton
              onClick={() => {
                void navigator.clipboard.writeText(details?.wayBillNumber);
                setSuccess("Copied");
              }}
              color={"red"}
              name={details?.wayBillNumber}
              size={"small"}
              variant={"dashed"}
            />
          </div>
          <div className={"flex items-center gap-2"}>
            {!details?.isFIT && (
              <div
                className={
                  "rounded-xl border border-ash-100 bg-ash-50/40 px-3 py-2 text-xs text-ash-600"
                }
              >
                Parcels:{" "}
                <span className={"font-semibold text-primary"}>{details?.itemsVendor?.length}</span>
              </div>
            )}
            <div
              className={"rounded-full px-3 py-1 text-xs font-semibold text-white"}
              style={{ backgroundColor: getPackageStatusColor(details?.status) }}
            >
              {capitalizeFirstLetter(details?.status)}
            </div>
          </div>
        </div>

        {isAuthenticated && (
          <div className={"pb-5"}>
            <SectionHeader
              title={"Pickup Details"}
              action={<PackageEditComponent editType={"pickupDetails"} details={details} />}
            />
            <div className={detailGridClass}>
              <OrderDetailItem
                label={"Pickup"}
                value={
                  details?.isSelfDrop
                    ? "Self Drop"
                    : moment(details?.pickupTimeSlot).format("YYYY-MM-DD")
                }
              />
              <OrderDetailItem
                label={"Contact"}
                value={
                  getPhoneWithCountryCode(details?.shipper?.phone, details?.sourceCountry) || "N/A"
                }
              />
              <OrderDetailItem label={"Address"} value={details?.shipper?.address || "N/A"} />
              <OrderDetailItem
                label={"Special Instruction"}
                value={details?.specialInstructionByCustomer || "N/A"}
              />
            </div>

            {showParcelInfo && (
              <div
                className={
                  "mt-4 flex items-center gap-3 rounded-2xl border border-ash-100 bg-ash-50/40 p-3"
                }
              >
                <div className={"rounded-full bg-ash-100 p-2 text-primary"}>
                  <ParcelIcon />
                </div>
                <div className={"flex min-w-0 flex-col gap-1"}>
                  <span className={"truncate text-sm font-medium text-primary"}>
                    {details?.itemsCustomer?.map((e) => e?.description).join(", ")}
                  </span>
                  <span className={"text-xs text-ash-500"}>
                    Approx. weight: {formatWeight(details?.itemsCustomer?.[0]?.weight)} K.G.
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {!isAuthenticated && (
          <div className={"pb-5"}>
            <SectionHeader title={"Parcel Details"} />
            <div className={detailGridClass}>
              <OrderDetailItem
                label={"Chargeable Weight"}
                value={`${formatWeight(details?.totalChargeableWeight)} Kg.`}
              />
              <OrderDetailItem label={"Total Parcel(s)"} value={details?.itemsVendor?.length} />
            </div>
          </div>
        )}

        <div className={"pt-5"}>
          {showUserDetails && (
            <div className={"mb-5"}>
              <SectionHeader title={"User Details"} />
              <UserProfileCard
                link={{
                  userId: details?.customer?._id,
                  type: UserType.USER,
                }}
                name={details?.customer?.name}
                title={
                  details?.customer?.kycStatus == KycStatusEnum.VERIFIED
                    ? "KYC verified"
                    : "KYC unverified"
                }
                profile={details?.customer?.displayPicture}
              />
            </div>
          )}

          <div className={"mb-5"}>
            <SectionHeader
              title={"Sender Details"}
              action={<PackageEditComponent editType={"shipper"} details={details} />}
            />
            <UserProfileCard
              name={{ first: details?.shipper?.name }}
              title={`${details?.shipper?.address}, ${[
                details?.shipper?.landmark,
                getPhoneWithCountryCode(details?.shipper?.phone, details?.sourceCountry),
                details?.shipper?.email,
              ]
                .filter((e) => e)
                .join(" , ")}`}
            />
          </div>

          <div>
            <SectionHeader
              title={"Receiver Details"}
              action={<PackageEditComponent editType={"consignee"} details={details} />}
            />
            <UserProfileCard
              name={{ first: details?.consignee?.name }}
              title={`${getAddressHandler(details?.consignee?.address)}, ${[
                getPhoneWithCountryCode(details?.consignee?.phone, details?.destinationCountry),
                getPhoneWithCountryCode(
                  details?.consignee?.secondaryPhone,
                  details?.destinationCountry
                ),
                details?.consignee?.email,
              ]
                .filter((e) => e)
                .join(" , ")}`}
            />
          </div>

          {showPickupAgentInfo && (
            <div className={"mt-5"}>
              <SectionHeader
                title={"Pickup Agent"}
                action={<PackageEditComponent editType={"pickupAgent"} details={details} />}
              />
              <UserProfileCard
                name={{
                  first:
                    details?.pickupAgent?.vendor?.legalName || details?.pickupAgent?.vendor?.name,
                }}
                title={`${[
                  details?.pickupAgent?.name,
                  details?.pickupAgent?.phone,
                  details?.pickupAgent?.email,
                  details?.pickupAgent?.remarks,
                ]
                  .filter((e) => e)
                  .join(" , ")}`}
              />
            </div>
          )}
        </div>
      </div>

      <div className={"rounded-3xl border border-ash-200 bg-white p-5"}>
        {showOrderDetails && (
          <div className={"pb-5"}>
            <SectionHeader title={"Order Details"} />
            <div className={detailGridClass}>
              <OrderDetailItem label={"DOX"} value={details?.isDox ? "DOX" : "Non-DOX"} />
              <OrderDetailItem
                label={"Booked Date"}
                value={
                  details?.bookedDate ? moment(details?.bookedDate).format("YYYY-MM-DD") : "N/A"
                }
              />
              <OrderDetailItem label={"Tracking ID"} value={details?.trackingID || "N/A"} />
              <OrderDetailItem
                label={"Forwarding No."}
                value={
                  details?.forwardingLink ? (
                    <a
                      href={details.forwardingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={"text-blue-600 no-underline hover:text-blue-800 hover:underline"}
                    >
                      {details?.forwardingNumber || "N/A"}
                    </a>
                  ) : (
                    details?.forwardingNumber || "N/A"
                  )
                }
                copyableValue={details?.forwardingNumber || "N/A"}
              />
              <OrderDetailItem
                label={"Service Provider"}
                value={details?.serviceProvider || "N/A"}
              />
              <OrderDetailItem label={"Carrier"} value={carrierName || "N/A"} />
            </div>
          </div>
        )}

        {showInvoiceDetails && (
          <div className={`pb-5 ${showOrderDetails ? "pt-5" : ""}`}>
            <SectionHeader title={"Invoice Details"} />
            <div className={detailGridClass}>
              <OrderDetailItem
                label={"Invoice Date"}
                value={
                  details?.invoice?.invoiceDate
                    ? moment(details?.invoice?.invoiceDate).format("YYYY-MM-DD")
                    : "N/A"
                }
              />
              <OrderDetailItem
                label={"Invoice Number"}
                value={details?.invoice?.invoiceNumber || "N/A"}
              />
              <OrderDetailItem
                label={"Reference Number"}
                value={details?.invoice?.referenceNumber || "N/A"}
              />
              <OrderDetailItem
                label={"Invoice Type"}
                value={details?.invoice?.invoiceType || "N/A"}
              />
              <OrderDetailItem label={"Currency"} value={details?.invoice?.currency || "N/A"} />
              <OrderDetailItem label={"INCO Term"} value={details?.invoice?.INCOTerms || "N/A"} />
            </div>
          </div>
        )}

        <div className={tripGridClass}>
          <div>
            <SectionHeader title={"Trip Details"} />
            <div
              className={
                "flex min-h-[96px] flex-col items-start justify-center gap-2 rounded-xl border border-ash-100 bg-ash-50/40 p-4"
              }
            >
              <div className={"flex items-center gap-2 text-sm text-gray-800"}>
                <span className={"h-2.5 w-2.5 rounded-full border-2 border-blue-500"} />
                <span>{capitalizeFirstLetter(details.sourceCountry)}</span>
              </div>
              <div className={"flex items-center gap-2 text-sm text-gray-800"}>
                <span className={"h-2.5 w-2.5 rounded-full border-2 border-red-500"} />
                <span>{capitalizeFirstLetter(details.destinationCountry)}</span>
              </div>
            </div>
          </div>

          <div>
            <SectionHeader title={"Courier Company"} />
            <div className={"flex items-center gap-4"}>
              <div
                className={"flex h-10 w-10 items-center justify-center overflow-hidden rounded-md"}
              >
                <ViewFile
                  canPreview={false}
                  name={[details?.vendor?.logo]}
                  className={"max-h-10 max-w-10 object-contain"}
                />
              </div>
              <div className={"flex min-w-0 flex-col gap-1"}>
                <span className={"text-xs font-medium text-red-500"}>{deliveryTypeName}</span>
                <UserProfileCard
                  link={
                    isAdmin && {
                      userId: details?.vendor?._id,
                      type: UserType.INTERNATIONAL_CARGO_VENDOR,
                    }
                  }
                  hideProfile
                  name={{ first: details?.vendor?.legalName || details?.vendor?.name }}
                  title={getAddressHandler(details?.vendor?.address)}
                />
                {!!carrierName && (
                  <div className={"mt-1 flex items-center gap-2 text-sm text-gray-500"}>
                    <div
                      className={
                        "flex h-5 w-5 items-center justify-center overflow-hidden rounded-sm"
                      }
                    >
                      {carrierLogo ? (
                        <ViewFile
                          canPreview={false}
                          name={[carrierLogo]}
                          className={"max-h-5 max-w-5 object-contain"}
                          fallback={<FiTruck className={"text-sm text-ash-500"} />}
                        />
                      ) : (
                        <FiTruck className={"text-sm text-ash-500"} />
                      )}
                    </div>
                    <span className={"truncate"}>{carrierName}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorAndTripDetails;
