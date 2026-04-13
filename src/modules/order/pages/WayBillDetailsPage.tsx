import React, { useContext, useEffect, useMemo, useState } from "react";
import { EmptyMessageComponent, LoadingAnimation, MyButton, MyInput } from "components";
import { OrderContext, useAppContext } from "context";
import { AppIconType, PackageStatusEnum, QueryNames, VALID_STATUS_TRANSITIONS } from "interfaces";
import { Form, Formik } from "formik";
import { TimelineComponent, VendorAndTripDetailsComponent } from "../components";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PageLinks } from "constant";
import { capitalizeFirstLetter, getIconsHandler, getPackageStatusColor } from "utils";

const TRACKING_TITLE = "Track every mile with Hyre";
const TRACKING_SUBTITLE =
  "Enter your Hyre waybill number to follow shipment movement, delivery checkpoints, and receiver-ready updates.";

const formatTrackingStatus = (status?: PackageStatusEnum | string) =>
  capitalizeFirstLetter(String(status || "").replace(/_/g, " "));

const getStatusOrder = (status?: PackageStatusEnum) =>
  status ? VALID_STATUS_TRANSITIONS[status]?.order : undefined;

function WaybillDetailsPage() {
  const { isWaybillDetailsLoading, waybillDetails, getWaybillDetails } = useContext(OrderContext);
  const { isAuthenticated } = useAppContext();
  const navigate = useNavigate();
  const [query, setQuery] = useSearchParams();
  const [hasTrackingError, setHasTrackingError] = useState(false);
  const waybill = query.get(QueryNames.ID);
  const BackIcon = getIconsHandler(AppIconType.BACK);
  const hasWaybill = Boolean(waybill);
  const hasShipment = Boolean(waybillDetails);
  const displayedWaybill = waybillDetails?.wayBillNumber || waybill || "Enter waybill to begin";
  const displayedStatus = waybillDetails?.status
    ? formatTrackingStatus(waybillDetails.status)
    : isWaybillDetailsLoading
      ? "Searching shipment"
      : hasWaybill
        ? "No shipment found"
        : "Waiting for waybill";
  const statusColor = waybillDetails?.status
    ? getPackageStatusColor(waybillDetails.status)
    : hasWaybill
      ? "#f59e0b"
      : "#1a9ad5";
  const displayedParcelCount = hasShipment
    ? waybillDetails?.itemsVendor?.length || waybillDetails?.itemsCustomer?.length || 0
    : "-";
  const displayedWeight =
    hasShipment && waybillDetails?.totalChargeableWeight !== undefined
      ? `${waybillDetails.totalChargeableWeight} Kg`
      : "-";
  const trackingPreviewSteps = useMemo(() => {
    const currentOrder = getStatusOrder(waybillDetails?.status);
    const isAtLeast = (status: PackageStatusEnum) =>
      currentOrder !== undefined &&
      currentOrder >= (getStatusOrder(status) ?? Number.MAX_SAFE_INTEGER);

    return [
      { label: "Booked", active: isAtLeast(PackageStatusEnum.SHIPMENT_ORDERED) },
      {
        label: "On the Way",
        active: isAtLeast(PackageStatusEnum.SHIPMENT_DISPATCHED_TO_FORWARDER),
      },
      { label: "Delivered", active: isAtLeast(PackageStatusEnum.SHIPMENT_DELIVERED) },
    ];
  }, [waybillDetails?.status]);

  const onSubmit = async (values: any) => {
    const nextWaybill = String(values?.waybill || "").trim();
    if (!nextWaybill || nextWaybill === waybill) {
      return;
    }

    setHasTrackingError(false);
    const nextQuery = new URLSearchParams(query);
    nextQuery.set(QueryNames.ID, nextWaybill);
    setQuery(nextQuery);
  };

  useEffect(() => {
    if (!waybill) return;
    setHasTrackingError(false);
    getWaybillDetails(waybill, {
      onError: async () => setHasTrackingError(true),
    });
  }, [waybill]);

  return (
    <div className="relative min-h-full overflow-hidden rounded-lg bg-[#0d2548] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_92%_10%,rgba(26,154,213,0.34),transparent_30%),linear-gradient(135deg,#123a61_0%,#0d2e51_48%,#0b213f_100%)]" />
      <div className="absolute right-0 top-0 h-44 w-1/3 bg-[#1a9ad5]/15 [clip-path:polygon(32%_0,100%_0,100%_100%,0_100%)]" />

      <div className="relative z-10 flex min-h-full flex-col gap-5 p-4 sm:p-5 lg:p-6">
        <button
          type="button"
          onClick={() =>
            navigate(isAuthenticated ? PageLinks.dashboard.list : PageLinks.auth.login)
          }
          className="flex w-fit items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <BackIcon className="text-lg" />
          Back
        </button>

        <div className="grid max-w-6xl items-center gap-6 py-2 sm:py-3 lg:grid-cols-[minmax(0,1fr)_380px]">
          <section className="flex max-w-3xl flex-col gap-5">
            <div className="flex w-fit items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9ed3ff]">
              Hyre tracking
            </div>
            <div className="flex flex-col gap-3">
              <h1 className="text-3xl font-black leading-[1.05] text-white sm:text-5xl">
                {TRACKING_TITLE}
              </h1>
              <p className="max-w-2xl text-sm leading-6 text-[#c7d7ef] sm:text-base">
                {TRACKING_SUBTITLE}
              </p>
            </div>

            <Formik enableReinitialize initialValues={{ waybill: waybill }} onSubmit={onSubmit}>
              <Form className="tracking-search-form grid max-w-xl grid-cols-[minmax(0,1fr)_48px] items-center gap-2 rounded-lg border border-white/15 bg-white/10 p-2 shadow-xl shadow-black/15 backdrop-blur [&_.ant-input]:!bg-white/15 [&_.ant-input]:!text-white [&_.ant-input]:caret-white [&_.ant-input::placeholder]:!text-white/60 [&_.ant-input:hover]:!border-white/30 [&_.ant-input:focus]:!border-[#68c8ff] [&_.ant-input:focus]:!shadow-none">
                <MyInput
                  name={"waybill"}
                  placeholder={"Enter waybill number"}
                  className="h-12 rounded-lg border-white/15"
                />
                <MyButton
                  color={"blue"}
                  htmlType={"submit"}
                  iconType={AppIconType.SEARCH}
                  className="h-12 rounded-lg bg-[#1a9ad5] text-white shadow-none"
                />
              </Form>
            </Formik>
          </section>

          <aside>
            <div className="relative overflow-hidden rounded-lg border border-white/15 bg-white/[0.08] p-5 shadow-2xl shadow-black/20 backdrop-blur">
              <div className="absolute right-0 top-0 h-24 w-28 bg-[#1a9ad5]/20 [clip-path:polygon(35%_0,100%_0,100%_100%,0_100%)]" />
              <div className="relative flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9ed3ff]">
                      Current shipment
                    </span>
                    <h2 className="mt-2 break-all text-2xl font-black leading-tight text-white">
                      {displayedWaybill}
                    </h2>
                  </div>
                </div>

                <div
                  className="rounded-lg border p-4 shadow-lg shadow-black/10"
                  style={{
                    borderColor: `${statusColor}55`,
                    background: `linear-gradient(135deg, ${statusColor}33, rgba(255,255,255,0.07))`,
                  }}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                    Shipment status
                  </span>
                  <div className="mt-2 flex items-center gap-3">
                    <span
                      className="h-3 w-3 rounded-full shadow-[0_0_18px_rgba(255,255,255,0.45)]"
                      style={{ backgroundColor: statusColor }}
                    />
                    <strong className="text-2xl font-black capitalize leading-tight text-white">
                      {displayedStatus}
                    </strong>
                  </div>
                </div>

                <div className="rounded-lg border border-white/10 bg-[#071d38]/35 p-4">
                  <div className="relative flex items-center justify-between">
                    <div className="absolute left-5 right-5 top-1/2 h-px -translate-y-1/2 bg-white/20" />
                    {trackingPreviewSteps.map((step) => (
                      <div
                        key={step.label}
                        className="relative z-10 flex flex-col items-center gap-2"
                      >
                        <span
                          className={`h-4 w-4 rounded-full border-2 ${
                            step.active
                              ? "border-[#7dd3fc] bg-[#1a9ad5]"
                              : "border-white/25 bg-[#102b4d]"
                          }`}
                        />
                        <span className="text-xs font-medium text-white/65">{step.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                    <span className="text-xs text-white/45">Weight</span>
                    <strong className="mt-1 block text-2xl text-white">{displayedWeight}</strong>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                    <span className="text-xs text-white/45">Parcels</span>
                    <strong className="mt-1 block text-2xl text-white">
                      {displayedParcelCount}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {!hasTrackingError && (
          <div className="rounded-lg bg-[#f5f7fb] p-4 text-[#101828] shadow-2xl shadow-black/20 sm:p-5">
            {isWaybillDetailsLoading ? (
              <div className="flex min-h-80 items-center justify-center">
                <LoadingAnimation />
              </div>
            ) : !waybillDetails ? (
              <EmptyMessageComponent
                message={
                  waybill
                    ? "No shipment was found for this waybill number."
                    : "Enter a waybill number to view shipment progress."
                }
              />
            ) : (
              <div className={"grid grid-cols-1 gap-4 xl:grid-cols-2"}>
                <div className={"flex flex-col items-start gap-3"}>
                  <VendorAndTripDetailsComponent details={waybillDetails} />
                  {!isAuthenticated && (
                    <div>
                      <MyButton
                        variant={"outlined"}
                        block={true}
                        className={"rounded-lg"}
                        onClick={() => navigate(PageLinks.auth.login)}
                        iconType={AppIconType.LOGOUT}
                        name={"Login to view more details"}
                      />
                    </div>
                  )}
                </div>
                <div>
                  <TimelineComponent details={waybillDetails} viewableOnly />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default WaybillDetailsPage;
