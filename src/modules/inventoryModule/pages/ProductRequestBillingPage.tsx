import React, { useContext, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  DiscountAmountTypeEnum,
  IconTypeEnum,
  ParamsStringEnum,
} from "interfaces";
import { ProductRequestContext } from "../context";
import { AppContext, BillingGeneralContext, OptionContext } from "context";
import { PageTemplate } from "templates";
import { PageLinks } from "routes";
import { Form, Formik, useFormikContext } from "formik";
import {
  FormSubmitButtonsComponent,
  MyCheckInput,
  MySelectField,
  MyTextField,
  TableComponent,
} from "components";
import {
  commaSeparator,
  decodeFeeCategoryOptionsHandler,
  decodeFiscalYearOptionsHandler,
  decodeUserOptionsHandler,
  getFiscalMonthOptionHandler,
} from "utils";
import {
  CalculateBillRequestAmountHandler,
  ProductRequestInstantBillingFormik,
} from "../helpers";
import { ProductRequestFormInterface } from "../interface";
import { ProductNameComponent } from "../components";

function ProductRequestBillingPage({
  addStudentFee,
}: {
  addStudentFee?: boolean;
}) {
  const {
    isDetailsLoading,
    details,
    handlers: { getDetailsHandler },
  } = useContext(ProductRequestContext);
  const {
    state: { fiscalActiveYear },
  } = useContext(AppContext);
  const {
    optionObjects: { inventoryProductOptionsObject },
  } = useContext(OptionContext);
  const params = useParams<ParamsStringEnum>();
  const id = params.id;
  const { instantPaymentHandler, studentFeeReceiveHandler } = useContext(
    BillingGeneralContext,
  );
  const navigate = useNavigate();
  useEffect(() => {
    if (id) {
      getDetailsHandler(id);
    }
  }, [id]);
  const onSubmitHandler = async (values: ProductRequestFormInterface) => {
    const amountDetails = CalculateBillRequestAmountHandler(values);
    // billing
    let payload: any = {
      type: values?.type,
      year_id: values?.year_id,
      student_id: values?.student_id,
      amount: amountDetails?.total,
      month: String(values?.month),
      products: values?.products?.map((e) => {
        return {
          id: e?.id,
          name: e?.name,
          price_per_unit: e?.price_per_unit,
          qty: e?.qty,
          discount: e?.discount,
          discount_type: values?.discount_type,
        };
      }),
      paid_by: {
        name: values?.paid_by?.name,
        contact_number: values?.paid_by?.contact_number,
      },
    };

    // to add on student invoice
    if (addStudentFee) {
      payload = {
        year_id: values?.year_id,
        fee_category_id: values?.fee_category_id,
        amount: amountDetails?.total,
        months: [String(values?.month)],
      };
      await studentFeeReceiveHandler(values?.student_id, payload, () => {
        navigate(PageLinks.inventoryProductRequest.list);
      });
    } else {
      await instantPaymentHandler(payload, () => {
        navigate(PageLinks.inventoryProductRequest.list);
      });
    }
  };

  const InitialValues: Partial<ProductRequestFormInterface> = useMemo(() => {
    return {
      request_id: details?.id,
      student_id: details?.user_id,
      year_id: fiscalActiveYear,
      products: details?.product_request?.map((e) => {
        return {
          id: e?.product_id,
          qty: e?.quantity,
          name: inventoryProductOptionsObject[e?.product_id]?.name,
          discount: 0,
          price_per_unit: e?.price_per_unit,
        };
      }),
    };
  }, [details, id, inventoryProductOptionsObject]);

  return (
    <PageTemplate
      haveBackPath={{
        path: PageLinks.inventoryProductRequest.list,
        name: "Back",
      }}
      breadcrumb={[
        {
          name: "Inventory",
        },
        {
          name: "Product Request",
        },
      ]}
      title={
        addStudentFee
          ? "Product Request Fee Adjustment and Discount"
          : `Product Request Billing`
      }
    >
      {isDetailsLoading ? (
        <span>Loading...</span>
      ) : (
        <div className={"flex flex-col gap-4"}>
          <Formik
            enableReinitialize
            initialValues={ProductRequestInstantBillingFormik.initialValues(
              InitialValues,
            )}
            validationSchema={ProductRequestInstantBillingFormik.validationSchema(
              addStudentFee,
            )}
            onSubmit={onSubmitHandler}
          >
            <Form className={"flex flex-col gap-5"}>
              <BillingForm addStudentFee={addStudentFee} />
              <FormSubmitButtonsComponent />
            </Form>
          </Formik>
        </div>
      )}
    </PageTemplate>
  );
}

const BillingForm = ({ addStudentFee }: { addStudentFee: boolean }) => {
  const {
    options: { fiscalYearOptions, usersOptions, feeCategoryOptions },
  } = useContext(OptionContext);
  const { values } = useFormikContext<ProductRequestFormInterface>();
  const AmountDetails = useMemo(() => {
    return CalculateBillRequestAmountHandler(values);
  }, [values?.products, values?.discount_type]);
  return (
    <>
      {addStudentFee && (
        <div
          className={
            "bg-green-100 text-green-500 border border-green-500 p-2 rounded-md"
          }
        >
          The product request has been approved. Please select the month, fee
          category, and apply any discount if applicable, to finalize and update
          the student's account.
        </div>
      )}
      <div
        className={`grid ${
          addStudentFee ? "grid-cols-4" : "grid-cols-3"
        }  gap-5 items-start`}
      >
        <MySelectField
          disabled
          name={"student_id"}
          label={addStudentFee ? "Student" : "Bill to"}
          isRequired
          option={{
            selectOptions: decodeUserOptionsHandler(usersOptions),
          }}
        />
        <MySelectField
          name={"year_id"}
          label={"Fiscal Year"}
          isRequired
          option={{
            selectOptions: decodeFiscalYearOptionsHandler(fiscalYearOptions),
          }}
        />
        <MySelectField
          name={"month"}
          label={"Fiscal Month"}
          isRequired
          option={{
            selectOptions: getFiscalMonthOptionHandler(),
          }}
        />
        {addStudentFee && (
          <MySelectField
            name={"fee_category_id"}
            label={"Fee Category"}
            isRequired
            option={{
              selectOptions:
                decodeFeeCategoryOptionsHandler(feeCategoryOptions),
            }}
          />
        )}
      </div>
      <div className={"flex items-center gap-2 justify-end"}>
        <span>Discount type: </span>{" "}
        {[
          { label: "Amount", value: DiscountAmountTypeEnum.AMOUNT },
          {
            label: "Percentage",
            value: DiscountAmountTypeEnum.PERCENTAGE,
          },
        ]?.map((e) => {
          return (
            <MyCheckInput
              iconType={IconTypeEnum.RADIO}
              name={"discount_type"}
              defaultValue={e?.value}
              label={e?.label}
            />
          );
        })}
      </div>
      <TableComponent
        column={[
          {
            title: "SN.",
            render(renderData: any, key?: number) {
              return <div>{key + 1}</div>;
            },
          },
          {
            title: "Product",
            render(renderData: any) {
              return <ProductNameComponent id={renderData?.id} />;
            },
          },
          {
            title: "Quantity",
            render(renderData) {
              return <div>{renderData?.qty}</div>;
            },
          },
          {
            title: "Price Per Unit",
            render(renderData) {
              return (
                <div>Rs. {commaSeparator(renderData?.price_per_unit)}</div>
              );
            },
          },
          {
            title: "Sub-Total",
            render(renderData) {
              return (
                <div>
                  Rs.{" "}
                  {commaSeparator(renderData?.price_per_unit * renderData?.qty)}
                </div>
              );
            },
          },
          {
            title: "Discount",
            render(renderData, key) {
              return (
                <div className={"flex items-center gap-1"}>
                  {values?.discount_type == DiscountAmountTypeEnum.AMOUNT &&
                    "Rs. "}
                  <MyTextField
                    type={"number"}
                    name={`products.${key}.discount`}
                    placeholder={"eg: 20"}
                  />
                  {values?.discount_type == DiscountAmountTypeEnum.PERCENTAGE &&
                    "%"}
                </div>
              );
            },
          },
          {
            title: "Amount",
            render(renderData, key) {
              return (
                <div>
                  Rs. {commaSeparator(AmountDetails?.products[key]?.total)}
                </div>
              );
            },
          },
        ]}
        dataSource={values?.products}
      />
      {/*payment summery*/}
      <div className={"flex justify-between border-t-2 border-dotted py-4 "}>
        {/*Paid by*/}
        {!addStudentFee ? (
          <div className={"flex flex-col gap-2 min-w-[500px]"}>
            <span className={"font-displaySemiBold"}>Payer Details</span>
            <MyTextField
              label={"Name"}
              placeholder={"eg: Ram Shrestha"}
              isRequired
              name={"paid_by.name"}
            />
            <MyTextField
              label={"Contact number"}
              placeholder={"eg: 97********"}
              isRequired
              name={"paid_by.contact_number"}
            />
          </div>
        ) : (
          <div></div>
        )}
        {/*Invoice details*/}
        <div>
          <div
            className={
              "flex flex-col gap-2 bg-gray-50 border rounded-md min-w-[300px] p-2"
            }
          >
            <div className={"grid grid-cols-[150px_auto] gap-5"}>
              <span>Sub-Total</span>
              <span>Rs. {commaSeparator(AmountDetails?.subTotal)}</span>
            </div>
            <div className={"grid grid-cols-[150px_auto] gap-5"}>
              <span>Discount</span>
              <span>Rs. {commaSeparator(AmountDetails?.discount)}</span>
            </div>
            <div className={"grid grid-cols-[150px_auto] gap-5 border-t py-2"}>
              <span className={"font-displaySemiBold"}>Total</span>
              <span className={"font-displaySemiBold"}>
                Rs. {commaSeparator(AmountDetails?.total)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductRequestBillingPage;
