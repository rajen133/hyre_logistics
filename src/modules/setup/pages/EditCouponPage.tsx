import React, { useContext, useEffect } from "react";
import { CouponDestinationSelector } from "../components";
import { MyFormSubmitButton, MyInput, MyButton, PageTemplate } from "components";
import { PageLinks } from "constant";
import { CouponContext } from "../context";
import { useQueryParams } from "hooks";
import { Form, Formik } from "formik";
import { CouponFormik } from "../helpers";
import { useNavigate } from "react-router-dom";
import { OptionContext } from "context";
import { getVendorOptions } from "utils";
import { CouponDiscountTypeEnum, ServiceEnum } from "interfaces";
import { CopyOutlined } from "@ant-design/icons";
import CourierRateContextProvider from "../../vendor/context/CourierRateContext";
import { useAppContext } from "context/AppContext";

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
    await editHandler(values, {
      onSuccess: async () => {
        navigate(PageLinks.coupon.list);
      },
    });
  };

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
              <div className="flex gap-8 items-start">
                {/* Left Container */}
                <div className="flex flex-col gap-4 w-full max-h-[80vh] overflow-y-auto rounded-2xl">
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
                        e.target.value = e.target.value.toUpperCase();
                      }}
                    />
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
                        />{" "}
                        <MyInput
                          label={"Vendor is liable to burn the cash"}
                          name={"discountFromVendor"}
                          inputType={"checkbox"}
                        />
                      </div>
                    </div>
                    <div className={"col-span-2 grid grid-cols-2 gap-5"}>
                      <MyInput
                        label={"Valid From"}
                        name={"validFrom"}
                        isRequired
                        minDate={new Date().toDateString()}
                        inputType={"date"}
                        placeholder={"Select start date"}
                      />{" "}
                      <MyInput
                        label={"Valid Until"}
                        name={"validUntil"}
                        minDate={new Date().toDateString()}
                        isRequired
                        inputType={"date"}
                        placeholder={"Select end date"}
                      />{" "}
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
                      {!values?.forAllVendorUnderService &&
                        Array.isArray(values?.vendor) &&
                        values?.vendor?.length === 1 && <CouponDestinationSelector />}
                    </CourierRateContextProvider>
                  </div>
                </div>
                {/* Right Container */}
                <div className="w-full max-w-[363px] min-w-[363px] min-h-[370px] rounded-2xl bg-white py-4 px-8 shrink-0">
                  <span className="flex justify-center text-[16px] font-medium text-gray-600 mb-3">
                    Coupon Summary
                  </span>

                  {/* Coupon Card */}
                  <div className="relative rounded-xl border border-[#41414180] shadow-[0px_4px_4px_0px_#00000040] ">
                    <div className="flex flex-col items-center justify-center gap-1 p-4">
                      <span className="text-2xl font-semibold text-gray-700">
                        {" "}
                        {!values?.discountType || !values?.discount
                          ? ""
                          : values.discountType === CouponDiscountTypeEnum.PERCENTAGE
                            ? `${values.discount}% off`
                            : `Rs. ${values.discount} off`}
                      </span>
                      <span className="text-sm font-medium text-gray-600">
                        {" "}
                        {values?.title || ""}
                      </span>
                      <div className="flex items-center justify-center gap-1 text-sm">
                        <span className="text-sm font-medium text-gray-600">
                          Code: {values?.code || ""}
                        </span>
                        <CopyOutlined
                          className="cursor-pointer"
                          onClick={() => {
                            if (values?.code) {
                              navigator.clipboard.writeText(values.code);
                              setSuccess("Copied");
                            }
                          }}
                        />
                      </div>
                    </div>
                    <div className="relative flex flex-col px-4 pb-4 pt-4 text-sm text-gray-600 gap-2">
                      <div className="absolute top-0 left-4 right-4 border-t border-[#41414180]"></div>
                      {/* Left notch */}
                      {/* <div className="absolute -left-3 -top-3 w-6 h-6 bg-white rounded-full border border-[#41414180]"></div> */}
                      {/* Right notch */}
                      {/* <div className="absolute -right-3 -top-3 w-6 h-6 bg-white rounded-full border border-[#41414180]"></div> */}
                      <div className="absolute -left-3 top-0 translate-y-[-50%] w-5 h-5 bg-white rounded-full shadow-[3px_0px_5px_0px_#41414180] border-[#41414180]"></div>
                      <div className="absolute -right-3 top-0 translate-y-[-50%] w-5 h-5 bg-white rounded-full shadow-[-3px_0px_5px_0px_#41414180] border-[#41414180]"></div>

                      {[
                        {
                          label: "Min Spend",
                          value: values?.condition?.minimumSpendCondition
                            ? ` ${values.condition.minimumSpendCondition}`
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
                              ? `${new Date(values.validFrom).toLocaleDateString()} - ${new Date(
                                  values.validUntil
                                ).toLocaleDateString()}`
                              : "N/A",
                        },
                      ].map(({ label, value }) => (
                        <div key={label} className="grid grid-cols-[45%_60%]">
                          <span className="font-medium tracking-normal">{label}</span>
                          <span className="font-medium tracking-normal">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex mt-2">
                    <MyFormSubmitButton label={"Create Coupon"} className="w-full" />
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
