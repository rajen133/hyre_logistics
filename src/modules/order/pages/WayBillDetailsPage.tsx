import React, { useContext, useEffect, useMemo, useState } from "react";
import { EmptyMessageComponent, MyButton, MyInput, ViewFile } from "components";
import { OrderContext, useAppContext } from "context";
import {
  AppIconType,
  IActivityTimeline,
  IOrder,
  PackageStatusEnum,
  QueryNames,
  VALID_STATUS_TRANSITIONS,
} from "interfaces";
import { Form, Formik } from "formik";
import { TimelineComponent, VendorAndTripDetailsComponent } from "../components";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PageLinks } from "constant";
import {
  capitalizeFirstLetter,
  getAddressHandler,
  getCountryFlag,
  getIconsHandler,
  getPackageStatusColor,
} from "utils";
import moment from "moment/moment";

const TRACKING_TITLE = "Track every mile with Hyre";
const TRACKING_SUBTITLE =
  "Enter your Hyre waybill number to follow shipment movement, delivery checkpoints, and receiver-ready updates.";

const formatTrackingStatus = (status?: PackageStatusEnum | string) =>
  capitalizeFirstLetter(String(status || "").replace(/_/g, " "));

const formatVendorType = (vendorType?: string) =>
  vendorType ? capitalizeFirstLetter(vendorType.split(":").pop()?.replace(/_/g, " ") || "") : "";

const getStatusOrder = (status?: PackageStatusEnum) =>
  status ? VALID_STATUS_TRANSITIONS[status]?.order : undefined;

const HIDDEN_PUBLIC_TIMELINE_STATUSES = new Set<PackageStatusEnum>([
  PackageStatusEnum.SHIPMENT_ACCEPTED_HYRE,
  PackageStatusEnum.SHIPMENT_ACCEPTED_VENDOR,
]);

const getTimelineTimestamp = (timeline?: Partial<IActivityTimeline>) =>
  moment(timeline?.actionAt || timeline?.timelineDate).valueOf();

const sortTimelineLatestFirst = (a: Partial<IActivityTimeline>, b: Partial<IActivityTimeline>) =>
  getTimelineTimestamp(b) - getTimelineTimestamp(a);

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
  const displayedParcelCount = hasShipment ? waybillDetails?.payment?.totalPackages || 0 : "-";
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
              <TrackingDetailsSkeleton />
            ) : !waybillDetails ? (
              <EmptyMessageComponent
                message={
                  waybill
                    ? "No shipment was found for this waybill number."
                    : "Enter a waybill number to view shipment progress."
                }
              />
            ) : !isAuthenticated ? (
              <PublicTrackingDetails details={waybillDetails} />
            ) : (
              <div className={"grid grid-cols-1 gap-4 xl:grid-cols-2"}>
                <div className={"flex flex-col items-start gap-3"}>
                  <VendorAndTripDetailsComponent
                    details={waybillDetails}
                    detailCardBreakpoint="md"
                  />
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

function TrackingDetailsSkeleton() {
  return (
    <div className="overflow-hidden rounded-[28px] bg-white p-5 sm:p-7">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-1 flex-col gap-3">
          <div className="h-3 w-40 animate-pulse rounded-full bg-[#d8e2ec]" />
          <div className="h-9 w-56 animate-pulse rounded-xl bg-[#d8e2ec]" />
          <div className="flex gap-2">
            <div className="h-7 w-32 animate-pulse rounded-full bg-[#d8e2ec]" />
            <div className="h-7 w-40 animate-pulse rounded-full bg-[#e5edf5]" />
          </div>
        </div>
        <div className="grid w-full grid-cols-2 gap-3 lg:w-72">
          <div className="h-20 animate-pulse rounded-2xl bg-[#eef3f8]" />
          <div className="h-20 animate-pulse rounded-2xl bg-[#eef3f8]" />
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="flex flex-col gap-5">
          <div className="h-32 animate-pulse rounded-2xl bg-[#eef3f8]" />
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="h-28 animate-pulse rounded-2xl bg-[#eef3f8]" />
            <div className="h-28 animate-pulse rounded-2xl bg-[#eef3f8]" />
          </div>
        </div>
        <div className="flex flex-col gap-4 rounded-2xl bg-[#f7fafc] p-5">
          <div className="h-8 w-48 animate-pulse rounded-xl bg-[#d8e2ec]" />
          <div className="h-16 animate-pulse rounded-xl bg-[#e5edf5]" />
          <div className="h-16 animate-pulse rounded-xl bg-[#e5edf5]" />
          <div className="h-16 animate-pulse rounded-xl bg-[#e5edf5]" />
        </div>
      </div>
    </div>
  );
}

function PublicTrackingDetails({ details }: { details: IOrder }) {
  const timelineEntries = useMemo(() => {
    return [...(details?.timeline ?? [])]
      .filter(
        (item) =>
          item?.status &&
          item?.isActive !== false &&
          !HIDDEN_PUBLIC_TIMELINE_STATUSES.has(item.status)
      )
      .sort(sortTimelineLatestFirst);
  }, [details?.timeline]);
  const latestTimeline = timelineEntries[0];
  const statusColor = getPackageStatusColor(details?.status);
  const parcelCount = details?.payment?.totalPackages || 0;
  const courierName =
    typeof details?.vendor === "string"
      ? details.vendor
      : details?.vendor?.legalName || details?.vendor?.name;
  const courierLogo = typeof details?.vendor === "string" ? undefined : details?.vendor?.logo;
  const courierType = typeof details?.vendor === "string" ? undefined : details?.vendor?.vendorType;

  return (
    <div className="overflow-hidden rounded-[28px] bg-white">
      <div className="grid gap-0 xl:grid-cols-[minmax(0,1fr)_420px]">
        <section className="flex flex-col gap-7 p-5 sm:p-7">
          <div className="flex flex-col gap-5 border-b border-[#e7edf5] pb-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7b8798]">
                Shipment details
              </span>
              <h2 className="mt-2 break-all text-3xl font-black leading-tight text-[#0c2442]">
                {details?.wayBillNumber}
              </h2>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold text-white"
                  style={{ backgroundColor: statusColor }}
                >
                  {formatTrackingStatus(details?.status)}
                </span>
                {latestTimeline?.timelineDate || latestTimeline?.actionAt ? (
                  <span className="rounded-full bg-[#eef5fb] px-3 py-1 text-xs font-semibold text-[#46617f]">
                    Updated{" "}
                    {moment(latestTimeline.timelineDate || latestTimeline.actionAt).format(
                      "MMM D, YYYY"
                    )}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:min-w-72">
              <PublicMetric label="Parcels" value={parcelCount || "-"} />
              <PublicMetric
                label="Weight"
                value={
                  details?.totalChargeableWeight !== undefined
                    ? `${details.totalChargeableWeight} Kg`
                    : "-"
                }
              />
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl bg-[#f7fafc] p-5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7b8798]">
                Route
              </span>
              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
                <RoutePoint
                  flag={getCountryFlag(details?.sourceCountry)}
                  label="From"
                  value={capitalizeFirstLetter(details?.sourceCountry)}
                />
                <div className="hidden h-px flex-1 bg-gradient-to-r from-[#1a9ad5] to-[#ec5b5b] sm:block" />
                <RoutePoint
                  label="To"
                  flag={getCountryFlag(details?.destinationCountry)}
                  value={capitalizeFirstLetter(details?.destinationCountry)}
                  alignRight
                />
              </div>
            </div>

            {/* <div className="rounded-2xl bg-[#f7fafc] p-5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7b8798]">
                Courier company
              </span>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white text-sm font-black text-[#0c2442] shadow-sm">
                  {courierLogo ? (
                    <ViewFile
                      canPreview={false}
                      name={[courierLogo]}
                      className="max-h-10 max-w-10 object-contain"
                    />
                  ) : (
                    (courierName || "HY").slice(0, 2).toUpperCase()
                  )}
                </span>
                <div className="min-w-0">
                  <strong className="block truncate text-lg text-[#0c2442]">
                    {courierName || "Hyre"}
                  </strong>
                  <span className="mt-1 block truncate text-sm font-semibold text-[#607089]">
                    {formatVendorType(courierType) || "International cargo"}
                  </span>
                </div>
              </div>
            </div> */}

            <div className="rounded-2xl bg-[#f7fafc] p-5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7b8798]">
                Latest shipment
              </span>
              <strong className="mt-3 block text-lg leading-snug text-[#0c2442]">
                {latestTimeline?.status ? formatTrackingStatus(latestTimeline.status) : "-"}
              </strong>
              <p className="mt-2 text-sm leading-6 text-[#607089]">
                {latestTimeline?.timelineDate || latestTimeline?.actionAt
                  ? moment(latestTimeline.timelineDate || latestTimeline.actionAt).format(
                      "MMM D, YYYY"
                    )
                  : "No shipment update yet"}
                {latestTimeline?.location ? ` · ${latestTimeline.location}` : ""}
              </p>
            </div>
          </div>

          <div className="rounded-[24px] bg-[#f7fafc] p-5">
            <div className="mb-5 flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7b8798]">
                Shipment parties
              </span>
              <strong className="text-xl text-[#0c2442]">Sender and receiver</strong>
            </div>
            <div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)]">
              <PublicContactCard
                accentColor="#1a9ad5"
                address={details?.shipper?.address}
                email={details?.shipper?.email}
                name={details?.shipper?.name}
                phone={details?.shipper?.phone}
                title="Sender"
              />
              <div className="hidden items-center justify-center lg:flex">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sm font-black text-[#607089] shadow-sm">
                  TO
                </span>
              </div>
              <PublicContactCard
                accentColor="#ec5b5b"
                address={getAddressHandler(details?.consignee?.address)}
                email={details?.consignee?.email}
                name={details?.consignee?.name}
                phone={details?.consignee?.phone}
                secondaryPhone={details?.consignee?.secondaryPhone}
                title="Receiver"
              />
            </div>
          </div>
        </section>

        <aside className="bg-[#f7fafc] p-5 sm:p-7">
          <div className="sticky top-4">
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7b8798]">
                Latest movement
              </span>
              <h3 className="mt-2 text-2xl font-black text-[#0c2442]">Tracking timeline</h3>
            </div>

            {timelineEntries.length ? (
              <div className="flex flex-col">
                {timelineEntries.map((item, index) => {
                  const isLatest = index === 0;
                  const itemColor = getPackageStatusColor(item?.status);

                  return (
                    <div key={item?._id || `${item.status}-${index}`} className="relative pl-8">
                      {index < timelineEntries.length - 1 && (
                        <span className="absolute left-[9px] top-5 h-full w-px bg-[#d6e1ec]" />
                      )}
                      <span
                        className={`absolute left-0 top-1 h-5 w-5 rounded-full border-4 ${
                          isLatest ? "border-[#dff4ff]" : "border-[#f7fafc]"
                        }`}
                        style={{ backgroundColor: itemColor }}
                      />
                      <div className="pb-6">
                        <div className="flex flex-wrap items-center gap-2">
                          <strong className="text-base leading-tight text-[#0c2442]">
                            {formatTrackingStatus(item?.status)}
                          </strong>
                          {isLatest && (
                            <span className="rounded-full bg-[#dff4ff] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#0c6f9f]">
                              Latest
                            </span>
                          )}
                        </div>
                        <span className="mt-1 block text-sm font-semibold text-[#7b8798]">
                          {moment(item?.timelineDate || item?.actionAt).format("MMM D, YYYY")}
                        </span>
                        {item?.location && (
                          <span className="mt-1 block text-sm text-[#607089]">{item.location}</span>
                        )}
                        {item?.remarks && (
                          <p className="mt-2 text-sm leading-6 text-[#607089]">{item.remarks}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <EmptyMessageComponent message="No timeline updates available yet." />
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function PublicMetric({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-[#f7fafc] px-4 py-3">
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7b8798]">
        {label}
      </span>
      <strong className="mt-1 block text-xl text-[#0c2442]">{value}</strong>
    </div>
  );
}

function RoutePoint({
  alignRight,
  flag,
  label,
  value,
}: {
  alignRight?: boolean;
  flag?: string;
  label: string;
  value?: string;
}) {
  return (
    <div
      className={`flex w-full min-w-0 items-center gap-3 ${
        alignRight ? "sm:flex-row-reverse sm:text-right" : ""
      }`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-2xl shadow-sm">
        {flag || "·"}
      </span>
      <div className="min-w-0">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7b8798]">
          {label}
        </span>
        <strong className="mt-1 block break-words text-lg leading-tight text-[#0c2442]">
          {value || "-"}
        </strong>
      </div>
    </div>
  );
}

function PublicContactCard({
  accentColor,
  address,
  email,
  name,
  phone,
  secondaryPhone,
  title,
}: {
  accentColor: string;
  address?: string;
  email?: string;
  name?: string;
  phone?: string;
  secondaryPhone?: string;
  title: string;
}) {
  const initials = (name || title)
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const contactLines = [phone, secondaryPhone, email].filter(Boolean);

  return (
    <div className="relative overflow-hidden rounded-[22px] bg-white p-5 shadow-sm">
      <span
        className="absolute inset-x-0 top-0 h-1"
        style={{ background: `linear-gradient(90deg, ${accentColor}, transparent)` }}
      />
      <div className="flex items-start gap-4">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-black text-white"
          style={{ backgroundColor: accentColor }}
        >
          {initials || "-"}
        </span>
        <div className="min-w-0 flex-1">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7b8798]">
            {title}
          </span>
          <strong className="mt-1 block break-words text-lg leading-tight text-[#0c2442]">
            {name || "-"}
          </strong>
          <p className="mt-2 text-sm leading-6 text-[#607089]">{address || "-"}</p>
        </div>
      </div>
      {contactLines.length ? (
        <div className="mt-4 flex flex-wrap gap-2 border-t border-[#edf2f7] pt-4">
          {contactLines.map((line) => (
            <span
              key={line}
              className="rounded-full bg-[#f1f6fb] px-3 py-1 text-xs font-semibold text-[#607089]"
            >
              {line}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default WaybillDetailsPage;
