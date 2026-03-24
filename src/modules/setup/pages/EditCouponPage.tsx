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
                  <CouponDestinationSelector />
                  <MyFormSubmitButton />
                </div>
                {/* Right Container */}
                <div className="w-full max-w-[363px] min-h-[452px] rounded-2xl bg-white p-4">
                  <h2 className="text-center text-sm font-medium text-gray-600 mb-3">
                    Coupon Summary
                  </h2>

                  {/* Coupon Card */}
                  <div className="relative bg-white rounded-xl p-4 border border-[#41414180] shadow-md">
                    <div className="text-center pb-4 border-b border-dashed border-gray-300">
                      <h3 className="text-xl font-semibold text-gray-800">Rs. 200 off</h3>
                      <p className="text-sm text-gray-500 mt-1">Summer Cargo Offer</p>

                      <div className="flex items-center justify-center gap-1 text-xs text-gray-500 mt-1">
                        Code: NVF89SS26X
                        <span className="cursor-pointer">📋</span>
                      </div>
                    </div>
                    <div className="absolute left-[-8px] top-[45%] w-4 h-4 bg-[#F3F4F6] rounded-full"></div>
                    <div className="absolute right-[-8px] top-[45%] w-4 h-4 bg-[#F3F4F6] rounded-full"></div>

                    <div className="pt-4 text-sm text-gray-600 space-y-2">
                      <div className="flex justify-between">
                        <span>Min Spend</span>
                        <span className="font-medium">NPR 1000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total Coupons</span>
                        <span className="font-medium">100</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Usage</span>
                        <span className="font-medium">2 per customer</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Applies To</span>
                        <span className="font-medium">Standard • Express</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Validity</span>
                        <span className="font-medium">12 Mar - 30 Mar</span>
                      </div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex justify-between gap-3 mt-6">
                    <button className="w-full border border-gray-300 rounded-lg py-2 text-sm font-medium text-gray-700">
                      Save as Draft
                    </button>
                    <button className="w-full bg-black text-white rounded-lg py-2 text-sm font-medium">
                      Create Coupon
                    </button>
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
