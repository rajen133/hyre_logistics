import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Modal, Select, Tooltip } from "antd";
import { Formik, FormikProps } from "formik";
import moment, { Moment } from "moment";
import {
  EmptyMessageComponent,
  MyInput,
  MyMoreOption,
  MyTab,
  MyTable,
  PageTemplate,
} from "components";
import { CourierRateContext } from "../context";
import { OptionContext } from "context";
import {
  COURIER_RATE_EXPIRING_SOON_WINDOW_DAYS,
  DEFAULT_TIMEZONE,
  PageLinks,
  PAGE_SIZE_OPTIONS,
} from "constant";
import { ICourierRate, ITableColumns, QueryNames } from "interfaces";
import { usePaginationQuery, useQueryParams } from "hooks";
import { getVendorOptions } from "utils";
import { useLocation, useSearchParams } from "react-router-dom";
import {
  formatCourierRateValidityDateTime,
  getCourierRateValidityState,
  getSupportedTimezones,
  sortVendorsByName,
} from "../components/courierRateFormUtils";

type ValidityAlertTab = "all" | "expiring_soon" | "invalid";

const TAB_META: Array<{
  key: ValidityAlertTab;
  label: string;
  description: string;
}> = [
  {
    key: "all",
    label: "All",
    description: "All validity alerts, including soon expiring and expired rates.",
  },
  {
    key: "expiring_soon",
    label: "Soon Expiring",
    description: `Rates expiring within the next ${COURIER_RATE_EXPIRING_SOON_WINDOW_DAYS} days.`,
  },
  {
    key: "invalid",
    label: "Expired",
    description: "Rates whose Valid Until date has already passed.",
  },
];

const VALIDITY_EXTENSION_SUGGESTIONS: Array<{
  key: string;
  label: string;
  amount: number;
  unit: moment.unitOfTime.DurationConstructor;
}> = [
  { key: "plus-1-day", label: "+1 Day", amount: 1, unit: "day" },
  { key: "plus-3-days", label: "+3 Days", amount: 3, unit: "days" },
  { key: "plus-7-days", label: "+7 Days", amount: 7, unit: "days" },
  { key: "plus-1-month", label: "+1 Month", amount: 1, unit: "month" },
  { key: "plus-3-months", label: "+3 Months", amount: 3, unit: "months" },
];

const VALID_UNTIL_INPUT_FORMAT = "YYYY-MM-DDTHH:mm";
const VALID_UNTIL_DISPLAY_FORMAT = "YYYY-MM-DD HH:mm";

const formatCountry = (value?: string) => {
  if (!value) return "-";
  return value
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const getNextValidityDate = (
  validUntil: string | null | undefined,
  amount: number,
  unit: moment.unitOfTime.DurationConstructor
) => {
  const baseDate =
    validUntil && moment(validUntil).isValid()
      ? moment.max(moment(), moment(validUntil))
      : moment();

  return baseDate.add(amount, unit).format(VALID_UNTIL_INPUT_FORMAT);
};

const getDueDaysLabel = (validUntil?: string | null) => {
  if (!validUntil) return "No expiry";

  const validUntilMoment = moment(validUntil);
  if (!validUntilMoment.isValid()) return "-";

  const now = moment();
  const startOfToday = now.clone().startOf("day");
  const startOfValidDay = validUntilMoment.clone().startOf("day");
  const dayDiff = startOfValidDay.diff(startOfToday, "days");

  if (validUntilMoment.isBefore(now)) {
    const overdueDays = Math.max(1, now.diff(validUntilMoment, "days"));
    return `Expired ${overdueDays} day${overdueDays === 1 ? "" : "s"} ago`;
  }

  if (dayDiff === 0) return "Today";
  if (dayDiff === 1) return "1 day left";
  return `${dayDiff} days left`;
};

function CourierRateValidityAlertPage() {
  const location = useLocation();
  const { getResponsiveBackLink } = useQueryParams();

  const [searchParams, setSearchParams] = useSearchParams();
  const { isLoading, lists, getListHandler, editHandler, toggleVisibility, deleteHandler } =
    useContext(CourierRateContext);
  const {
    options: { vendors, carriers },
    optionObject: { deliveryTypeObject },
    handlers: { getVendorOptions: fetchVendors, getCarrierOptions, getDeliveryTypeOptions },
  } = useContext(OptionContext);
  const { page, pageSize, handlePaginationChange, setPagination } = usePaginationQuery({
    pageSizeOptions: PAGE_SIZE_OPTIONS,
  });
  const [activeTab, setActiveTab] = useState<ValidityAlertTab>("all");
  const [customRate, setCustomRate] = useState<ICourierRate | null>(null);
  const [customDate, setCustomDate] = useState<Moment | null>(null);
  const [customTimezone, setCustomTimezone] = useState<string>(DEFAULT_TIMEZONE);
  const validityFormRef =
    useRef<FormikProps<{ validUntil: string; validUntilTimezone: string | null }>>(null);

  const selectedVendor = searchParams.get("vendor") || "";
  const sortedVendors = useMemo(() => sortVendorsByName(vendors), [vendors]);
  const timezoneOptions = useMemo(
    () => getSupportedTimezones().map((timezone) => ({ label: timezone, value: timezone })),
    []
  );
  const vendorOptions = useMemo(
    () => [{ label: "All", value: "" }, ...getVendorOptions(sortedVendors)],
    [sortedVendors]
  );
  useEffect(() => {
    if (!vendors?.length) {
      fetchVendors();
    }
    if (!carriers?.length) {
      getCarrierOptions();
    }
    if (!Object.keys(deliveryTypeObject || {}).length) {
      getDeliveryTypeOptions();
    }
  }, [
    carriers?.length,
    deliveryTypeObject,
    fetchVendors,
    getCarrierOptions,
    getDeliveryTypeOptions,
    vendors?.length,
  ]);

  const fetchRates = async (
    vendorId = selectedVendor,
    tab: ValidityAlertTab = activeTab,
    nextPage = page,
    nextPageSize = pageSize,
    forceRefresh = false
  ) => {
    await getListHandler({
      ...(vendorId ? { vendor: vendorId } : {}),
      toggleStatus: "on",
      validityStatus: tab === "all" ? "alert" : tab,
      page: nextPage,
      pageSize: nextPageSize,
      havePagination: true,
      forceRefresh,
    });
  };

  useEffect(() => {
    void fetchRates(selectedVendor, activeTab, page, pageSize);
  }, [activeTab, page, pageSize, selectedVendor]);

  const updateVendor = (vendorId?: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (vendorId) {
        next.set("vendor", vendorId);
      } else {
        next.delete("vendor");
      }
      next.set(QueryNames.PAGE, "1");
      next.set(QueryNames.PAGE_SIZE, `${pageSize}`);
      return next;
    });
  };

  const refreshCurrentList = async () => {
    await fetchRates(selectedVendor, activeTab, page, pageSize, true);
  };

  const extendRate = async (
    rate: ICourierRate,
    amount: number,
    unit: moment.unitOfTime.DurationConstructor
  ) => {
    if (!rate?._id) return;
    await editHandler(
      {
        _id: rate._id,
        validUntil: getNextValidityDate(rate.validUntil, amount, unit),
        validUntilTimezone: rate.validUntilTimezone || DEFAULT_TIMEZONE,
      },
      {
        onSuccess: async () => {
          await refreshCurrentList();
        },
      }
    );
  };

  const handleMarkInactive = async (rate: ICourierRate) => {
    if (!rate?._id) return;
    await toggleVisibility(rate._id, "off", {
      onSuccess: async () => {
        await refreshCurrentList();
      },
    });
  };

  const handleDelete = async (rate: ICourierRate) => {
    if (!rate?._id) return;
    await deleteHandler(rate._id, {
      onSuccess: async () => {
        await refreshCurrentList();
      },
    });
  };

  const submitCustomExtension = async (values: {
    validUntil: string;
    validUntilTimezone: string | null;
  }) => {
    if (!customRate?._id || !values.validUntil) return;
    await editHandler(
      {
        _id: customRate._id,
        validUntil: values.validUntil,
        validUntilTimezone: values.validUntilTimezone || DEFAULT_TIMEZONE,
      },
      {
        onSuccess: async () => {
          setCustomRate(null);
          setCustomDate(null);
          setCustomTimezone(DEFAULT_TIMEZONE);
          await refreshCurrentList();
        },
      }
    );
  };

  const columns: ITableColumns<ICourierRate>[] = [
    ...(!selectedVendor
      ? [
          {
            title: "Vendor",
            render: (_value: unknown, record: ICourierRate) => {
              const vendor = sortedVendors.find((item) => item?._id === record?.vendor);
              const vendorLabel = vendor?.legalName || vendor?.name || "-";
              return <span className="font-medium text-gray-900">{vendorLabel}</span>;
            },
          } as ITableColumns<ICourierRate>,
        ]
      : []),
    {
      title: "Route",
      render: (_value, record) => (
        <div className="flex flex-col">
          <span className="font-medium text-gray-900">
            {formatCountry(record?.destinationCountry)}
          </span>
          <span className="text-xs text-gray-500">from {formatCountry(record?.sourceCountry)}</span>
        </div>
      ),
    },
    {
      title: "Delivery Type",
      render: (_value, record) => deliveryTypeObject?.[record?.deliveryType]?.name || "-",
    },
    {
      title: "Carrier",
      render: (_value, record) => {
        const carrier = carriers?.find((item) => item?._id === record?.carrierId);
        return carrier?.name || "-";
      },
    },
    {
      title: "Handling Charge",
      render: (_value, record) => `Rs. ${record?.baseCharge ?? 0}`,
    },
    {
      title: "Valid Until",
      render: (_value, record) =>
        record?.validUntil ? (
          <div className="flex flex-col">
            <span className="font-medium text-gray-900">
              {formatCourierRateValidityDateTime(record.validUntil, record.validUntilTimezone)}
            </span>
            <span className="text-xs text-gray-500">
              {record?.validUntilTimezone || DEFAULT_TIMEZONE}
            </span>
          </div>
        ) : (
          "No expiry"
        ),
    },
    {
      title: "Due Days",
      render: (_value, record) => getDueDaysLabel(record?.validUntil),
    },
    {
      title: "Status",
      render: (_value, record) => {
        const validityState = getCourierRateValidityState(record);
        if (!validityState.key) {
          return (
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
              Valid
            </span>
          );
        }
        return (
          <Tooltip title={validityState.tooltip}>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${
                validityState.key === "invalid"
                  ? "border-red-200 bg-red-50 text-red-700"
                  : "border-amber-200 bg-amber-50 text-amber-700"
              }`}
            >
              {validityState.label}
            </span>
          </Tooltip>
        );
      },
    },
    {
      title: "Action",
      render: (_value, record) => (
        <MyMoreOption
          items={[
            {
              label: "+1 Day",
              onClick: async () => {
                await extendRate(record, 1, "day");
              },
            },
            {
              label: "+3 Days",
              onClick: async () => {
                await extendRate(record, 3, "days");
              },
            },
            {
              label: "+7 Days",
              onClick: async () => {
                await extendRate(record, 7, "days");
              },
            },
            {
              label: "+1 Month",
              onClick: async () => {
                await extendRate(record, 1, "month");
              },
            },
            {
              label: "+3 Months",
              onClick: async () => {
                await extendRate(record, 3, "months");
              },
            },
            {
              label: "Custom Date & Time",
              onClick: () => {
                setCustomRate(record);
                setCustomDate(record?.validUntil ? moment(record.validUntil) : moment());
                setCustomTimezone(record?.validUntilTimezone || DEFAULT_TIMEZONE);
              },
            },
            {
              label: "Mark Inactive",
              onClick: async () => {
                Modal.confirm({
                  title: "Mark rate as inactive",
                  content:
                    "This rate will move out of validity alerts and follow inactive behavior.",
                  centered: true,
                  okText: "Confirm",
                  onOk: async () => {
                    await handleMarkInactive(record);
                  },
                });
              },
            },
            {
              label: "Delete",
              color: "red",
              onClick: async () => {
                Modal.confirm({
                  title: "Delete courier rate",
                  content: "This action cannot be undone.",
                  centered: true,
                  okText: "Delete",
                  okButtonProps: { danger: true },
                  onOk: async () => {
                    await handleDelete(record);
                  },
                });
              },
            },
          ]}
        />
      ),
    },
  ];

  return (
    <PageTemplate backLink={getResponsiveBackLink()} title="Validity Alert">
      <div className="flex h-full min-h-0 flex-col gap-4">
        <MyTab
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab as ValidityAlertTab);
            if (page !== 1) {
              setPagination(1, pageSize);
            }
          }}
          tabs={TAB_META.map((tab) => ({
            key: tab.key,
            label: tab.label,
          }))}
          tabBarExtraContent={
            <div className="flex min-w-[280px] items-center gap-3">
              <span className="whitespace-nowrap text-sm font-medium text-gray-700">Vendor</span>
              <Select
                value={selectedVendor}
                placeholder="Select vendor"
                className="min-w-[240px] flex-1"
                options={vendorOptions}
                onChange={(value) => updateVendor(String(value || ""))}
              />
            </div>
          }
        />

        <p className="text-sm text-gray-500">
          {TAB_META.find((tab) => tab.key === activeTab)?.description}
        </p>

        <div className="min-h-0 flex-1">
          {isLoading || lists?.docs?.length ? (
            <MyTable
              isLoading={isLoading}
              showSerialNumber
              columns={columns}
              data={lists?.docs || []}
              pagination={{
                currentPage: page,
                pageSize,
                totalDocs: lists?.totalDocs || 0,
                onChange: (nextPage, nextPageSize) => {
                  handlePaginationChange(nextPage, nextPageSize);
                },
              }}
            />
          ) : (
            <EmptyMessageComponent
              message={
                selectedVendor
                  ? "No courier rate validity alerts found for the selected vendor."
                  : "No courier rate validity alerts found."
              }
            />
          )}
        </div>
      </div>

      {customRate && (
        <Modal
          open
          centered
          title="Extend Valid Until"
          okText="Save"
          onOk={() => {
            void validityFormRef.current?.submitForm();
          }}
          onCancel={() => {
            setCustomRate(null);
            setCustomDate(null);
            setCustomTimezone(DEFAULT_TIMEZONE);
          }}
          okButtonProps={{
            disabled: !validityFormRef.current?.values?.validUntil,
          }}
        >
          <Formik
            innerRef={validityFormRef}
            enableReinitialize
            initialValues={{
              validUntil: customRate?.validUntil
                ? moment(customRate.validUntil).format(VALID_UNTIL_INPUT_FORMAT)
                : "",
              validUntilTimezone: customRate?.validUntilTimezone || DEFAULT_TIMEZONE,
            }}
            onSubmit={async (values) => {
              setCustomDate(values.validUntil ? moment(values.validUntil) : null);
              setCustomTimezone(values.validUntilTimezone || DEFAULT_TIMEZONE);
              await submitCustomExtension(values);
            }}
          >
            {({ setFieldValue, values }) => (
              <div className="flex flex-col gap-3 pt-2">
                <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
                  <div className="text-sm font-medium text-gray-900">
                    {deliveryTypeObject?.[customRate.deliveryType]?.name || "Courier Rate"}
                  </div>
                  <div className="text-xs text-gray-500">
                    {formatCountry(customRate.destinationCountry)} from{" "}
                    {formatCountry(customRate.sourceCountry)}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {VALIDITY_EXTENSION_SUGGESTIONS.map((preset) => (
                    <button
                      key={preset.key}
                      type="button"
                      className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600 transition hover:border-gray-300 hover:bg-gray-100 hover:text-gray-900"
                      onClick={() => {
                        void setFieldValue(
                          "validUntil",
                          getNextValidityDate(
                            values.validUntil || customRate.validUntil,
                            preset.amount,
                            preset.unit
                          )
                        );
                        if (!values.validUntilTimezone) {
                          void setFieldValue("validUntilTimezone", DEFAULT_TIMEZONE);
                        }
                      }}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <MyInput
                  inputType="date"
                  name="validUntil"
                  label="Valid Until"
                  minDate={moment().startOf("day").toISOString()}
                  showTime={{ format: "HH:mm" }}
                  placeholder="Select validity date"
                />

                <MyInput
                  inputType="select"
                  name="validUntilTimezone"
                  label="Validity Timezone"
                  placeholder="Select timezone"
                  options={timezoneOptions}
                />
              </div>
            )}
          </Formik>
        </Modal>
      )}
    </PageTemplate>
  );
}

export default CourierRateValidityAlertPage;
