import React, { useContext, useEffect, useMemo, useState } from "react";
import { useFormikContext } from "formik";

import {
  MyButton,
  MyCheckInput,
  MySelectField,
  MyTextField,
  TableComponent,
} from "components";
import { AppContext, OptionContext } from "context";
import {
  commaSeparator,
  decodeYearOptionsHandler,
  FiscalMonthConstant,
  getDiscountSummaryHandler,
  getFiscalMonthOptionHandler,
  getIconHelper,
} from "utils";
import {
  BillDiscountModeTypeEnum,
  BillDiscountTypeEnum,
  FiscalMonthEnum,
  GradeFeeInterface,
  IconTypeEnum,
  StudentBillDiscountInterface,
  TableColumnInterface,
  YearTypeEnum,
} from "interfaces";

import {
  GradeFeeAlongWithDiscountInterface,
  StudentDiscountFormInterface,
} from "../interfaces";
import { DiscountFeeContext } from "../context";
import { StudentDiscountFormik } from "../helpers";

function DiscountGradeForm() {
  const {
    options: { yearOptions },
  } = useContext(OptionContext);
  const { getStudentFeeAlongWithDiscountHandler } =
    useContext(DiscountFeeContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const { values, setFieldValue, isSubmitting } =
    useFormikContext<StudentDiscountFormInterface>();
  const [studentFees, setStudentFees] = useState<
    GradeFeeAlongWithDiscountInterface[]
  >([]);
  useEffect(() => {
    (async () => {
      if (values?.months?.length < 1 || !values?.year_id) {
        setStudentFees([]);
        return;
      }
      if (values?.year_id && values?.student_id && values?.grade_id) {
        setLoadingState(true);
        const data = await getStudentFeeAlongWithDiscountHandler(
          values?.year_id,
          values?.student_id,
          values?.months,
          {
            level_id: values?.level_id,
            stream_id: values?.stream_id,
            grade_id: values?.grade_id,
          },
        );
        setStudentFees(data);
        setLoadingState(false);
      }
    })();
  }, [
    values?.grade_id,
    values?.year_id,
    values?.student_id,
    values?.months,
    isSubmitting,
  ]);
  const discountable_fees = useMemo(() => {
    return values?.discountable_fees?.filter((e) => {
      return e?.discount > 0 && e?.discount_mode;
    });
  }, [values]);
  const onChangeDiscountTypeHandler = async (mode: BillDiscountTypeEnum) => {
    let tempDisFee = [...values?.discountable_fees];
    tempDisFee = tempDisFee?.map((e) => {
      const { discount_percentage } = getDiscountSummaryHandler({
        sub_total: e?.fee_amount,
        discount: e?.amount,
      });
      return {
        ...e,
        discount: !e?.amount
          ? 0
          : mode == BillDiscountTypeEnum.AMOUNT
            ? e?.amount
            : discount_percentage || 0,
      };
    });
    await setFieldValue("discountable_fees", tempDisFee);
  };
  const onSelectGradeFeeHandler = async (
    payload: GradeFeeInterface,
    month?: FiscalMonthEnum,
  ) => {
    let tempValues = [...values?.discountable_fees];
    const isSelected = tempValues?.some(
      (e) => e?.fee_amount === payload?.amount && e?.month == month,
    );
    if (isSelected) {
      tempValues = tempValues?.filter(
        (e) => !(e?.fee_amount === payload?.amount && e?.month == month),
      );
    } else {
      const { discount_percentage } = getDiscountSummaryHandler({
        sub_total: payload?.amount,
        discount: payload?.discount?.amount,
      });
      tempValues?.push(
        StudentDiscountFormik.discountFee_rows({
          id: payload?.discount?.id,
          month: month,
          amount: payload?.discount?.amount,
          fee_amount: payload?.amount,
          discount_type: payload?.discount?.discount_type,
          fee_category_id: payload?.fee_category_id,
          discount_mode: payload?.discount?.discount_mode,
          discount:
            values?.discount_type === BillDiscountTypeEnum.PERCENTAGE
              ? discount_percentage
              : payload?.discount?.amount,
        }),
      );
    }
    await setFieldValue("discountable_fees", tempValues);
  };

  const onRemoveDiscountHandler = async (
    payload: StudentBillDiscountInterface,
  ) => {
    let tempValues = [...values?.discountable_fees];
    tempValues = tempValues?.filter(
      (e) =>
        !(
          e?.month == payload?.month &&
          e?.fee_category_id == payload?.fee_category_id
        ),
    );
    await setFieldValue("discountable_fees", tempValues);
  };
  return (
    <div
      className={"grid grid-cols-2 gap-4 h-full overflow-y-scroll hideScroll"}
    >
      <div className={"col-span-1 h-full "}>
        <div className={"flex flex-col gap-2"}>
          <div className={"grid grid-cols-3  items-start gap-2"}>
            <MySelectField
              inputSize={"sm"}
              option={{
                selectOptions: decodeYearOptionsHandler(
                  yearOptions,
                  YearTypeEnum.FISCAL,
                ),
              }}
              name={"year_id"}
              label={"Fiscal Year"}
              isRequired
            />{" "}
            <div className={"col-span-2"}>
              <MySelectField
                inputSize={"sm"}
                option={{
                  selectOptions: getFiscalMonthOptionHandler(),
                }}
                name={"months"}
                label={"Fiscal Months"}
                isRequired
              />
            </div>
          </div>
          <div
            className={
              "bg-gray-100 text-[10px] p-1 px-2 rounded-sm text-red-500"
            }
          >
            Select fees to apply discount
          </div>
          <div className={"flex flex-col gap-2"}>
            {studentFees?.map((fee, key) => {
              const totalAmount = (() => {
                let amount = 0;
                fee?.fees?.forEach((e) => {
                  const { total } = getDiscountSummaryHandler({
                    discount: e?.discount?.amount || 0,
                    sub_total: e?.amount,
                  });
                  amount += total;
                });
                return amount;
              })();
              return (
                <div key={key}>
                  <div
                    className={
                      "flex items-center justify-between text-[12px] bg-gray-100 p-2"
                    }
                  >
                    <span>{FiscalMonthConstant?.[fee?.month] || "-"}</span>
                    <span className={"font-displaySemiBold"}>
                      Rs. {commaSeparator(totalAmount)}
                    </span>
                  </div>
                  <TableComponent
                    containerStyle={"text-[10px]"}
                    column={FeeTableColumn({
                      onSelectHandler: onSelectGradeFeeHandler,
                      month: fee?.month,
                    })}
                    dataSource={fee?.fees}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className={"col-span-1 border-l-[1px] border-gray-100 h-full px-4"}>
        <div className={"flex flex-col gap-5"}>
          <span className={"font-displaySemiBold text-[14px]"}>
            Discount applied on
          </span>
          <div className={"flex flex-col gap-2"}>
            <div className={"flex items-center gap-2"}>
              <span className={"text-[12px]"}>Discount Type: </span>
              <MyCheckInput
                iconType={IconTypeEnum.RADIO}
                defaultValue={BillDiscountTypeEnum.AMOUNT}
                label={"Amount"}
                inputSize={"sm"}
                name={"discount_type"}
                onChangeCallbackHandler={async (state) => {
                  await onChangeDiscountTypeHandler(
                    state === BillDiscountTypeEnum.AMOUNT
                      ? BillDiscountTypeEnum.AMOUNT
                      : BillDiscountTypeEnum.PERCENTAGE,
                  );
                }}
              />{" "}
              <MyCheckInput
                iconType={IconTypeEnum.RADIO}
                defaultValue={BillDiscountTypeEnum.PERCENTAGE}
                label={"Percentage"}
                inputSize={"sm"}
                name={"discount_type"}
                onChangeCallbackHandler={async (state) => {
                  await onChangeDiscountTypeHandler(
                    state === BillDiscountTypeEnum.PERCENTAGE
                      ? BillDiscountTypeEnum.PERCENTAGE
                      : BillDiscountTypeEnum.AMOUNT,
                  );
                }}
              />
            </div>
            <TableComponent
              containerStyle={"text-[10px]"}
              column={DiscountFormFeeTableColumn({
                onClickHandler: onRemoveDiscountHandler,
              })}
              dataSource={values?.discountable_fees}
            />
          </div>
          {discountable_fees?.length > 0 && (
            <>
              <div className={"flex flex-col gap-2 p-2  border-t-[1px]"}>
                <span className={"text-[14px] font-displaySemiBold"}>
                  Summary
                </span>
                <TableComponent
                  containerStyle={"text-[10px]"}
                  column={DiscountFeeSummaryTableColumn()}
                  dataSource={discountable_fees}
                />
              </div>

              <MyButton size={"sm"} name={"Submit"} type={"submit"} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const FeeTableColumn = ({
  onSelectHandler,
  month,
}): TableColumnInterface<GradeFeeInterface>[] => {
  const {
    optionObjects: { feeCategoryOptionsObject },
  } = useContext(OptionContext);
  const { values } = useFormikContext<StudentDiscountFormInterface>();
  const SelectedIcon = getIconHelper(IconTypeEnum.SELECTED);
  const UnSelectedIcon = getIconHelper(IconTypeEnum.UN_SELECTED);

  return [
    {
      title: "",
      render(renderData, key) {
        const isSelected = values?.discountable_fees?.some(
          (e) =>
            e?.month == month &&
            e?.fee_category_id == renderData?.fee_category_id,
        );
        return (
          <span
            onClick={() => {
              onSelectHandler(renderData, month);
            }}
          >
            {isSelected ? <SelectedIcon /> : <UnSelectedIcon />}
          </span>
        );
      },
    },
    {
      title: "SN.",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Name",
      render(renderData, key) {
        return (
          <span>
            {feeCategoryOptionsObject?.[renderData?.fee_category_id]?.title}
          </span>
        );
      },
    },
    {
      title: "Sub. Total",
      render(renderData, key) {
        return <span>{commaSeparator(renderData?.amount) || "-"}</span>;
      },
    },
    {
      title: "Dis.(Rs)",
      render(renderData, key) {
        return (
          <span>{commaSeparator(renderData?.discount?.amount) || "0"}</span>
        );
      },
    },
    {
      title: "Total",
      render(renderData, key) {
        const { total } = getDiscountSummaryHandler({
          sub_total: renderData?.amount,
          discount: renderData?.discount?.amount || 0,
        });
        return <span>{commaSeparator(total) || ""}</span>;
      },
    },
  ];
};

const DiscountFormFeeTableColumn = ({
  onClickHandler,
}): TableColumnInterface<StudentBillDiscountInterface>[] => {
  const {
    optionObjects: { feeCategoryOptionsObject },
  } = useContext(OptionContext);
  const { values, setFieldValue } =
    useFormikContext<StudentDiscountFormInterface>();
  const DeleteIcon = getIconHelper(IconTypeEnum.DELETE);
  return [
    {
      title: "",
      render(renderData, key) {
        return (
          <span onClick={() => onClickHandler(renderData)}>
            <DeleteIcon />
          </span>
        );
      },
    },
    {
      title: "SN.",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Name",
      render(renderData, key) {
        return (
          <div className={"flex flex-col"}>
            <span className={"text-[9px] text-red-500"}>
              [{FiscalMonthConstant[renderData?.month] || "-"}]
            </span>
            <span className={"whitespace-nowrap"}>
              {feeCategoryOptionsObject?.[renderData?.fee_category_id]?.title}
            </span>
          </div>
        );
      },
    },
    {
      title: "Mode",
      render(renderData, key) {
        return (
          <div className={"w-[100px]"}>
            <MySelectField
              inputSize={"sm"}
              option={{
                selectOptions: [
                  {
                    label: "One Time",
                    value: BillDiscountModeTypeEnum.ONE_TIME,
                  },
                  {
                    label: "Prorated",
                    value: BillDiscountModeTypeEnum.PRORATED,
                  },
                ],
              }}
              name={`discountable_fees.${key}.discount_mode`}
            />
          </div>
        );
      },
    },
    {
      title:
        values?.discount_type === BillDiscountTypeEnum.PERCENTAGE
          ? "Dis.(%)"
          : "Dis.(Rs.)",
      render(renderData, key) {
        return (
          <div className={"w-[80px]"}>
            <MyTextField
              type={"number"}
              inputSize={"sm"}
              onChangeCallbackHandler={async (_value) => {
                const { discount_amount } = getDiscountSummaryHandler({
                  sub_total: renderData?.fee_amount,
                  discount: _value,
                  mode: values?.discount_type,
                });

                await setFieldValue(
                  `discountable_fees.${key}.amount`,
                  discount_amount,
                );
              }}
              placeholder={"eg: 10"}
              name={`discountable_fees.${key}.discount`}
            />
          </div>
        );
      },
    },
    values?.discount_type === BillDiscountTypeEnum.PERCENTAGE && {
      title: "Dis.(Rs.)",
      render(renderData, key) {
        const { discount_amount } = getDiscountSummaryHandler({
          sub_total: renderData?.fee_amount,
          discount: renderData?.discount,
          mode: BillDiscountTypeEnum.PERCENTAGE,
        });
        return <div>{commaSeparator(discount_amount) || 0}</div>;
      },
    },
  ];
};

const DiscountFeeSummaryTableColumn =
  (): TableColumnInterface<StudentBillDiscountInterface>[] => {
    const {
      optionObjects: { feeCategoryOptionsObject },
    } = useContext(OptionContext);
    return [
      {
        title: "SN.",
        render(renderData, key) {
          return <span>{key + 1}.</span>;
        },
      },
      {
        title: "Name",
        render(renderData, key) {
          return (
            <div className={"flex flex-col"}>
              <span className={"text-[9px] text-red-500"}>
                [{FiscalMonthConstant[renderData?.month] || "-"}]
              </span>
              <span className={"whitespace-nowrap"}>
                {feeCategoryOptionsObject?.[renderData?.fee_category_id]?.title}
              </span>
              <span className={"text-[9px] text-blue-500"}>
                [{renderData?.discount_mode}]
              </span>
            </div>
          );
        },
      },
      {
        title: "Sub-Total(Rs.)",
        render(renderData, key) {
          return <div>{commaSeparator(renderData?.fee_amount)}</div>;
        },
      },
      {
        title: "Dis.(Rs.)",
        render(renderData, key) {
          return <div>{commaSeparator(renderData?.amount) || "-"}</div>;
        },
      },
      {
        title: "Total(Rs.)",
        render(renderData, key) {
          const { total } = getDiscountSummaryHandler({
            discount: renderData?.amount || 0,
            sub_total: renderData?.fee_amount || 0,
          });
          return <div>{commaSeparator(total)}</div>;
        },
      },
    ];
  };
export default DiscountGradeForm;
