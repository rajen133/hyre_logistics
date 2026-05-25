import React, { useContext, useEffect } from "react";
import { CouponDestinationSelector } from "../components";
import { MyInput, MyButton, PageTemplate } from "components";
import { PageLinks } from "constant";
import { CouponContext } from "../context";
import { useQueryParams } from "hooks";
import { Form, Formik } from "formik";
import { CouponFormik, normalizeCouponPayload } from "../helpers";
import { useNavigate } from "react-router-dom";
import { OptionContext } from "context";
import { getVendorOptions } from "utils";
import { CouponDiscountTypeEnum, CouponPurposeEnum, ServiceEnum } from "interfaces";
import { CopyOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import CourierRateContextProvider from "../../vendor/context/CourierRateContext";
import { useAppContext } from "context/AppContext";
import moment from "moment";
import { Tooltip } from "antd";

const formatCouponDate = (date?: string) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
};

function EditCouponPage() {
  const { editId } = useQueryParams();
  const navigate = useNavigate();
  const { editHandler, details, getDetailsHandler } = useContext(CouponContext);
  const {
    options: { vendors },
  } = useContext(OptionContext);
  const {
    handler: { setSuccess },
  } = useAppContext();

  useEffect(() => {
    (async () => {
      if (editId) {
        await getDetailsHandler(editId);
      }
    })();
  }, [editId]);
  const onSubmit = async (values: any) => {
    await editHandler(normalizeCouponPayload(values), {
      onSuccess: async () => {
        navigate(PageLinks.coupon.list);
      },
    });
  };

  const clearCourierRateIds = async (
    setFieldValue: (field: string, value: any, shouldValidate?: boolean) => Promise<any>
  ) => {
    await setFieldValue("courierOffer.courierRateIds", []);
  };

  const getQuickDateOptions = (type: "from" | "until") => {
    const formatDateValue = (value: moment.Moment) => value.format("YYYY-MM-DDTHH:mm");

    return [
      {
        label: "Today",
        value: formatDateValue(moment().startOf("day")),
      },
      {
        label: "Tomorrow",
        value: formatDateValue(moment().add(1, "day").startOf("day")),
      },
      {
        label: "Next Week",
        value: formatDateValue(moment().add(7, "days").startOf("day")),
      },
      {
        label: "One Month",
        value: formatDateValue(moment().add(1, "month").startOf("day")),
      },
      ...(type === "until"
        ? [
            {
              label: "Three Months",
              value: formatDateValue(moment().add(3, "months").startOf("day")),
            },
          ]
        : []),
    ];
  };

  const renderQuickDateOptions = (
    fieldName: "validFrom" | "validUntil",
    type: "from" | "until",
    setFieldValue: (field: string, value: any, shouldValidate?: boolean) => Promise<any>
  ) => {
    const options = getQuickDateOptions(type);

    return (
      <div className="flex flex-wrap items-center gap-2">
        {options.map((option) => (
          <button
            key={`${fieldName}-${option.label}`}
            type="button"
            className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700 transition hover:border-gray-300 hover:bg-gray-100"
            onClick={() => void setFieldValue(fieldName, option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    );
  };

  const couponPurposeOptions = [
    {
      label: (
        <span className="inline-flex items-center gap-1.5">
          <span>General Purpose</span>
          <Tooltip title="Shown in the eligible coupon list for general coupon selection.">
            <QuestionCircleOutlined className="text-gray-400" />
          </Tooltip>
        </span>
      ),
      value: CouponPurposeEnum.GENERAL_PURPOSE,
    },
    {
      label: (
        <span className="inline-flex items-center gap-1.5">
          <span>Specific Purpose</span>
          <Tooltip title="Used for targeted coupon cases and not shown in the general eligible coupon list.">
            <QuestionCircleOutlined className="text-gray-400" />
          </Tooltip>
        </span>
      ),
      value: CouponPurposeEnum.SPECIFIC_PURPOSE,
    },
  ];

  return (
    <PageTemplate
      backLink={PageLinks.coupon.list}
      title={editId ? "Edit Coupon" : "Create Coupon"}
      transparentPage
    >
      <Formik
        enableReinitialize
        initialValues={CouponFormik.initialValue(editId ? details : {})}
        validationSchema={CouponFormik.validationSchema}
        onSubmit={onSubmit}
      >
        {({ values, setFieldValue }) => {
          return (
            <Form>
              <div className="flex flex-col items-start gap-8 xl:flex-row">
                {/* Left Container */}
                <div className="flex w-full flex-col gap-4 rounded-2xl xl:min-h-0 xl:max-h-[80vh] xl:overflow-y-auto xl:hide-scrollbar xl:overscroll-y-contain">
                  <div className={"grid grid-cols-2 gap-5  bg-white p-4 rounded-2xl"}>
                    <MyInput
                      label={"Title"}
                      name={"title"}
                      isRequired
                      placeholder={"Enter title"}
                    />
                    <MyInput
                      label={"Promo Code"}
                      name={"code"}
                      isRequired
                      placeholder={"Enter promo code"}
                      onInput={(e: any) => {
                        e.target.value = e.target.value.toUpperCase().slice(0, 20);
                      }}
                    />
                    <div className="col-span-2">
                      <MyInput
                        label={"Coupon Purpose"}
                        name={"purpose"}
                        isRequired={!editId}
                        disabled={!!editId}
                        inputType={"radio"}
                        radioOptions={couponPurposeOptions}
                      />
                    </div>
                    <div className="col-span-2 grid grid-cols-1 gap-5">
                      <MyInput
                        label={"Service"}
                        name={"service"}
                        isRequired
                        inputType={"select"}
                        options={[
                          {
                            label: "Hyre-cargo",
                            value: ServiceEnum.HYRE_CARGO,
                          },
                          {
                            label: "Hyre",
                            value: ServiceEnum.HYRE,
                          },
                        ]}
                        placeholder={"Select service"}
                        allowClear={false}
                        className={"w-full"}
                      />
                      <div className={"flex items-center gap-5"}>
                        <MyInput
                          label={"Apply to all vendors under this service"}
                          name={"forAllVendorUnderService"}
                          inputType={"checkbox"}
                          onChange={(checked: boolean) => {
                            void (async () => {
                              await setFieldValue("forAllVendorUnderService", checked);
                              if (checked) {
                                await setFieldValue("vendor", []);
                                await clearCourierRateIds(setFieldValue);
                              }
                            })();
                          }}
                        />{" "}
                        <MyInput
                          label={"Vendor is liable to burn the cash"}
                          name={"discountFromVendor"}
                          inputType={"checkbox"}
                        />
                      </div>
                    </div>
                    <div className={"col-span-2 grid grid-cols-2 gap-5"}>
                      <div className="flex flex-col gap-2">
                        <MyInput
                          label={"Valid From"}
                          name={"validFrom"}
                          isRequired
                          minDate={new Date().toDateString()}
                          inputType={"date"}
                          placeholder={"Select start date"}
                        />
                        {renderQuickDateOptions("validFrom", "from", setFieldValue)}
                      </div>
                      <div className="flex flex-col gap-2">
                        <MyInput
                          label={"Valid Until"}
                          name={"validUntil"}
                          minDate={new Date().toDateString()}
                          isRequired
                          inputType={"date"}
                          placeholder={"Select end date"}
                        />
                        {renderQuickDateOptions("validUntil", "until", setFieldValue)}
                      </div>
                    </div>
                  </div>

                  <div className="col-span-2 grid grid-cols-2 gap-5  bg-white p-4 rounded-2xl">
                    <MyInput
                      label={"Discount Type"}
                      name={"discountType"}
                      radioOptions={[
                        {
                          label: "Flat",
                          value: CouponDiscountTypeEnum.FLAT,
                        },
                        {
                          label: "Percentage",
                          value: CouponDiscountTypeEnum.PERCENTAGE,
                        },
                      ]}
                      inputType={"radio"}
                    />

                    <MyInput
                      label="Discount"
                      name="discount"
                      inputType="number"
                      isRequired
                      placeholder="Enter discount amount"
                      disabled={!values?.discountType}
                      addonAfter={
                        values?.discountType === CouponDiscountTypeEnum.PERCENTAGE
                          ? "%"
                          : values?.discountType === CouponDiscountTypeEnum.FLAT
                            ? "Rs."
                            : ""
                      }
                    />
                    <MyInput
                      label={"Per Customer Usage Limit"}
                      name={"perCustomerUsage"}
                      isRequired
                      inputType={"number"}
                      placeholder={"Enter usage limit per customer"}
                    />
                    <MyInput
                      name={"condition.minimumSpendCondition"}
                      label={"Minimum Spend Condition"}
                      placeholder={"Enter minimum spend condition"}
                      isRequired
                      inputType={"number"}
                    />
                    <MyInput
                      label={"Total Quantity"}
                      name={"totalQuantity"}
                      isRequired
                      inputType={"number"}
                      placeholder={"Enter total available quantity"}
                    />
                    <div className={"mt-12"}>
                      <MyInput
                        label={"Applicable to first order only"}
                        name={"condition.onlyOnFirstOrder"}
                        inputType={"checkbox"}
                      />
                    </div>
                    {!values?.forAllVendorUnderService && (
                      <div className={"col-span-2"}>
                        <MyInput
                          label={"Vendor"}
                          name={"vendor"}
                          isRequired
                          options={getVendorOptions(vendors)}
                          inputType={"select"}
                          placeholder={"Select vendor(s)"}
                          allowClear={false}
                          onChange={(selectedVendors: string[]) => {
                            void (async () => {
                              await setFieldValue("vendor", selectedVendors || []);
                              if (!Array.isArray(selectedVendors) || selectedVendors.length !== 1) {
                                await clearCourierRateIds(setFieldValue);
                              }
                            })();
                          }}
                        />
                      </div>
                    )}
                    <div className={"col-span-2"}>
                      <MyInput
                        name={"courierOffer.excludeHandlingCharge"}
                        inputType={"checkbox"}
                        label={"Exclude Handling Charge"}
                        checked={values.courierOffer?.excludeHandlingCharge || false}
                        onChange={(checked: boolean) =>
                          setFieldValue("courierOffer.excludeHandlingCharge", checked)
                        }
                      />
                    </div>
                  </div>

                  <div className={"col-span-2 rounded-2xl"}>
                    <CourierRateContextProvider>
                      <div className="rounded-2xl bg-white px-4 py-3 text-sm text-gray-500">
                        Leave courier rates unselected to apply this coupon to all courier rates
                        within the selected vendor scope. Select specific courier rates only when
                        you want to restrict the coupon.
                      </div>
                      {!values?.forAllVendorUnderService &&
                        Array.isArray(values?.vendor) &&
                        values?.vendor?.length === 1 && <CouponDestinationSelector />}
                    </CourierRateContextProvider>
                  </div>
                </div>
                {/* Right Container */}
                <div className="w-full max-w-[363px] self-start rounded-3xl bg-white px-4 pb-5 pt-6 shrink-0 sm:px-6">
                  <span className="mb-6 flex justify-center text-center text-[clamp(15px,1.5vw,16px)] font-semibold leading-none tracking-[-0.01em] text-[#4A5568]">
                    Coupon Summary
                  </span>

                  <div className="relative mx-auto aspect-[299/332] w-full max-w-[299px]">
                    <svg
                      className="absolute inset-0 h-full w-full"
                      viewBox="0 0 299 303"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      preserveAspectRatio="none"
                    >
                      <g filter="url(#coupon-ticket-shadow)">
                        <path
                          d="M291 0C295.418 0 299 3.58172 299 8V113.065C293.565 113.694 289.346 118.31 289.346 123.913C289.346 129.516 293.566 134.13 299 134.758V295C299 299.418 295.418 303 291 303H8C3.58172 303 0 299.418 0 295V133.725C5.4775 133.137 9.7429 128.502 9.7432 122.868C9.7432 117.234 5.4777 112.597 0 112.01V8C0 3.58172 3.58172 0 8 0H291Z"
                          fill="white"
                          shapeRendering="crispEdges"
                        />
                        <path
                          d="M291 0V0.5C295.142 0.5 298.5 3.85786 298.5 8H299H299.5C299.5 3.30558 295.694 -0.5 291 -0.5V0ZM299 8H298.5V113.065H299H299.5V8H299ZM299 113.065L298.943 112.569C293.259 113.226 288.846 118.053 288.846 123.913H289.346H289.846C289.846 118.567 293.872 114.162 299.057 113.562L299 113.065ZM289.346 123.913L288.846 123.913C288.846 129.773 293.259 134.597 298.943 135.255L299 134.758L299.057 134.261C293.872 133.662 289.846 129.259 289.846 123.913L289.346 123.913ZM299 134.758H298.5V295H299H299.5V134.758H299ZM299 295H298.5C298.5 299.142 295.142 302.5 291 302.5V303V303.5C295.694 303.5 299.5 299.694 299.5 295H299ZM291 303V302.5H8V303V303.5H291V303ZM8 303V302.5C3.85786 302.5 0.5 299.142 0.5 295H0H-0.5C-0.5 299.694 3.30558 303.5 8 303.5V303ZM0 295H0.5V133.725H0H-0.5V295H0ZM0 133.725L0.0532672 134.222C5.78206 133.607 10.2429 128.76 10.2432 122.868L9.7432 122.868L9.2432 122.868C9.2429 128.243 5.17301 132.667 -0.0532672 133.227L0 133.725ZM9.7432 122.868H10.2432C10.2432 116.976 5.78231 112.127 0.0532672 111.513L0 112.01L-0.0532672 112.507C5.1731 113.068 9.2432 117.493 9.2432 122.868H9.7432ZM0 112.01H0.5V8H0H-0.5V112.01H0ZM0 8H0.5C0.5 3.85786 3.85786 0.5 8 0.5V0V-0.5C3.30558 -0.5 -0.5 3.30558 -0.5 8H0ZM8 0V0.5H291V0V-0.5H8V0Z"
                          fill="#414141"
                          fillOpacity="0.5"
                        />
                      </g>
                      <path d="M24 122.5H275" stroke="#818181" strokeWidth="0.5" />
                      <defs>
                        <filter
                          id="coupon-ticket-shadow"
                          x="-4.5"
                          y="-0.5"
                          width="308"
                          height="312"
                          filterUnits="userSpaceOnUse"
                          colorInterpolationFilters="sRGB"
                        >
                          <feFlood floodOpacity="0" result="BackgroundImageFix" />
                          <feColorMatrix
                            in="SourceAlpha"
                            type="matrix"
                            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                            result="hardAlpha"
                          />
                          <feOffset dy="4" />
                          <feGaussianBlur stdDeviation="2" />
                          <feComposite in2="hardAlpha" operator="out" />
                          <feColorMatrix
                            type="matrix"
                            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                          />
                          <feBlend
                            mode="normal"
                            in2="BackgroundImageFix"
                            result="effect1_dropShadow"
                          />
                          <feBlend
                            mode="normal"
                            in="SourceGraphic"
                            in2="effect1_dropShadow"
                            result="shape"
                          />
                        </filter>
                      </defs>
                    </svg>

                    <div className="absolute inset-x-[10.5%] top-[7.2%] text-center">
                      <div className="mx-auto flex max-w-[220px] flex-col items-center">
                        <span className="text-[clamp(20px,2.6vw,25px)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#4A4A4A]">
                          {!values?.discountType || !values?.discount
                            ? ""
                            : values.discountType === CouponDiscountTypeEnum.PERCENTAGE
                              ? `${values.discount}% off`
                              : `Rs. ${values.discount} off`}
                        </span>
                        <span className="mt-2 text-[clamp(12px,1.7vw,14px)] font-medium leading-[1.28] tracking-[-0.01em] text-[#4A4A4A] break-words line-clamp-2">
                          {values?.title || ""}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-center gap-1.5 text-center">
                        <span className="shrink-0 text-[clamp(13px,1.45vw,14px)] font-medium leading-none tracking-[-0.01em] text-[#4A4A4A]">
                          Code:
                        </span>
                        <span className="max-w-[150px] truncate text-[clamp(13px,1.45vw,14px)] font-medium leading-none tracking-[-0.01em] text-[#4A4A4A] uppercase">
                          {values?.code || ""}
                        </span>
                        <button
                          type="button"
                          className="inline-flex h-5 w-5 shrink-0 items-center justify-center text-[#7B7B7B]"
                          onClick={() => {
                            if (values?.code) {
                              navigator.clipboard.writeText(values.code);
                              setSuccess("Copied");
                            }
                          }}
                        >
                          <CopyOutlined className="text-[clamp(13px,1.2vw,14px)]" />
                        </button>
                      </div>
                    </div>
                    <div className="absolute left-[11.5%] right-[10.5%] top-[51.5%]">
                      {[
                        {
                          label: "Min Spend",
                          value: values?.condition?.minimumSpendCondition
                            ? `NPR ${values.condition.minimumSpendCondition}`
                            : "N/A",
                        },
                        {
                          label: "Total Coupons",
                          value: values?.totalQuantity || "N/A",
                        },
                        {
                          label: "Usage",
                          value: values?.perCustomerUsage
                            ? `${values.perCustomerUsage} per customer`
                            : "N/A",
                        },
                        {
                          label: "Applies To",
                          value: values?.forAllVendorUnderService
                            ? "All Vendors"
                            : Array.isArray(values?.vendor) && values.vendor.length
                              ? getVendorOptions(vendors)
                                  .filter((v) => values.vendor.includes(v.value))
                                  .map((v) => v.label)
                                  .join(" • ")
                              : "N/A",
                        },
                        {
                          label: "Validity",
                          value:
                            values?.validFrom && values?.validUntil
                              ? `${formatCouponDate(values.validFrom)} - ${formatCouponDate(
                                  values.validUntil
                                )}`
                              : "N/A",
                        },
                      ].map(({ label, value }) => (
                        <div
                          key={label}
                          className="grid grid-cols-[minmax(104px,45%)_minmax(0,1fr)] gap-x-[14px] gap-y-0 py-[5px] text-[clamp(12px,1.3vw,14px)] leading-[1.28] sm:grid-cols-[minmax(112px,45%)_minmax(0,1fr)]"
                        >
                          <span className="tracking-[-0.01em] text-[#4A5568]">{label}</span>
                          <span
                            className="font-semibold tracking-[-0.01em] text-[#4A4A4A] truncate"
                            title={label === "Applies To" ? String(value) : undefined}
                          >
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8 flex gap-4 sm:mt-9">
                    {/* <button
                      type="button"
                      className="flex-1 rounded-[10px] border border-[#C9C9C9] bg-[#F8F8F8] px-3 py-[13px] text-[15px] font-medium leading-none tracking-[-0.01em] text-black"
                    >
                      Save as Draft
                    </button> */}
                    <MyButton
                      htmlType="submit"
                      name={editId ? "Update Coupon" : "Create Coupon"}
                      block
                      className="h-[50px] flex-1 rounded-[10px] border-none bg-black text-[15px] font-medium tracking-[-0.01em] text-white shadow-none hover:!bg-black"
                    />
                  </div>
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditCouponPage;
