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
import { CouponDiscountTypeEnum, ServiceEnum, AppIconType } from "interfaces";
import { CopyOutlined } from "@ant-design/icons";

function EditCouponPage() {
  const { editId } = useQueryParams();
  const navigate = useNavigate();
  const { editHandler, details, getDetailsHandler } = useContext(CouponContext);
  const {
    options: { vendors },
  } = useContext(OptionContext);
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
        {({ values }) => {
          return (
            <Form>
              <div className="flex gap-8 items-start">
                {/* Left Container */}
                <div className="flex flex-col gap-4 w-full bg-white rounded-2xl p-4">
                  <div className={"grid grid-cols-2 gap-5"}>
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
                  </div>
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
                  <div className={"grid grid-cols-2 gap-5"}>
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
                  <div className={"grid grid-cols-4 gap-5"}>
                    <MyInput
                      label={"Total Quantity"}
                      name={"totalQuantity"}
                      isRequired
                      inputType={"number"}
                      placeholder={"Enter total available quantity"}
                    />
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
                  </div>
                  <MyInput
                    label={"Applicable to first order only"}
                    name={"condition.onlyOnFirstOrder"}
                    inputType={"checkbox"}
                  />
                  <div className={"grid grid-cols-2 gap-5"}>
                    <MyInput
                      name={"condition.minimumSpendCondition"}
                      label={"Minimum Spend Condition"}
                      placeholder={"Enter minimum spend condition"}
                      isRequired
                      inputType={"number"}
                    />
                  </div>
                  {!values?.forAllVendorUnderService && (
                    <MyInput
                      label={"Vendor"}
                      name={"vendor"}
                      isRequired
                      options={getVendorOptions(vendors)}
                      inputType={"select"}
                      placeholder={"Select vendor(s)"}
                      allowClear={false}
                    />
                  )}
                  <div>
                    <MyInput
                      name={"handlingCharge"}
                      inputType={"checkbox"}
                      label={"Exclude Handling Charge"}
                    />
                  </div>
                  {!values?.forAllVendorUnderService &&
                    Array.isArray(values?.vendor) &&
                    values?.vendor?.length === 1 && <CouponDestinationSelector />}
                </div>
                {/* Right Container */}
                <div className="w-full max-w-[363px] min-h-[430px] rounded-2xl bg-white py-4 px-8">
                  <span className="flex justify-center text-[16px] font-medium text-gray-600 mb-3">
                    Coupon Summary
                  </span>

                  {/* Coupon Card */}
                  <div className="relative rounded-xl border border-[#41414180] shadow-[0px_4px_4px_0px_#00000040] overflow-hidden">
                    <div className="flex flex-col items-center justify-center gap-1 p-4">
                      <span className="text-2xl font-semibold text-gray-700">Rs. 200 off</span>
                      <span className="text-sm font-medium text-gray-600">Summer Cargo Offer</span>
                      <div className="flex items-center justify-center gap-1 text-sm">
                        <span className="text-sm font-medium text-gray-600"> Code: NVF89SS26X</span>
                        <CopyOutlined className="cursor-pointer" />
                      </div>
                    </div>
                    <div className="relative flex flex-col px-4 pb-4 pt-4 text-sm text-gray-600 border-t border-[#41414180] gap-2">
                      {/* Left notch */}
                      <div className="absolute -left-3 -top-3 w-6 h-6 bg-white rounded-full border border-[#41414180]"></div>
                      {/* Right notch */}
                      <div className="absolute -right-3 -top-3 w-6 h-6 bg-white rounded-full border border-[#41414180]"></div>

                      {[
                        { label: "Min Spend", value: "NPR 1000" },
                        { label: "Total Coupons", value: "100" },
                        { label: "Usage", value: "2 per customer" },
                        { label: "Applies To", value: "Standard • Express" },
                        { label: "Validity", value: "12 Mar - 30 Mar" },
                      ].map(({ label, value }) => (
                        <div key={label} className="grid grid-cols-[45%_60%]">
                          <span className="font-medium tracking-normal">{label}</span>
                          <span className="font-medium tracking-normal">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Buttons */}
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
