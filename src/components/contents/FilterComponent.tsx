import React, { useState } from "react";
import { Form, Formik } from "formik";
import moment from "moment";
import { Popover } from "antd";
import { MyButton, MyInput } from "components";
import { AppIconType, QueryNames } from "interfaces";
import { useSearchParams } from "react-router-dom";
import { useQueryParams } from "hooks";
import * as yup from "yup";
import { getOrderStatusOptions } from "utils";

interface IFilterValues {
  from?: string;
  to?: string;
  status?: string;
}
interface IFilterProps {
  onSubmitCB?: (query?: IFilterValues) => void;
  hideDatePills?: boolean;
  hideFilterIcon?: boolean;
  required?: {
    dateRange?: boolean;
    orderStatus?: boolean;
  };
  fields: {
    dateRange?: boolean;
    orderStatus?: boolean;
  };
}
function FilterComponent({
  onSubmitCB,
  hideDatePills,
  hideFilterIcon,
  fields,
  required,
}: IFilterProps) {
  const [query, setQuery] = useSearchParams();
  const { from, to, status } = useQueryParams();
  const onSubmit = (values: IFilterValues) => {
    fields?.dateRange && query.set(QueryNames.FROM, values?.from);
    fields?.dateRange && query.set(QueryNames.TO, values?.to);
    fields?.orderStatus && query.set(QueryNames.STATUS, values?.status);
    setQuery(query);
    typeof onSubmitCB == "function" && onSubmitCB(values);
  };

  const onClear = () => {
    fields?.dateRange && query.set(QueryNames.FROM, "");
    fields?.dateRange && query.set(QueryNames.TO, "");
    fields?.orderStatus && query.set(QueryNames.STATUS, "");
    setQuery(query);
  };

  const getDateRange = (day: number) => {
    return {
      to: moment().format("YYYY-MM-DD"),
      from: moment().subtract(day, "days").format("YYYY-MM-DD"),
    };
  };

  const Dates = [
    {
      name: "7 days",
      value: getDateRange(7),
    },
    {
      name: "14 days",
      value: getDateRange(14),
    },
    {
      name: "30 days",
      value: getDateRange(30),
    },
  ];
  const ValidationSchema = yup.object().shape({
    from: yup.string().when((values, schema) => {
      if (required?.dateRange) {
        return schema.required(" ");
      }
    }),
    to: yup
      .string()
      .test(
        "is-after-from",
        "To date must be after From date",
        function (toValue) {
          const { from } = this.parent;
          if (from && toValue) {
            return new Date(toValue) >= new Date(from);
          }
          return true; // if either is missing, don't block
        },
      )
      .when((values, schema) => {
        if (required?.dateRange) {
          return schema.required(" ");
        }
      }),
  });
  return (
    <Formik
      validationSchema={ValidationSchema}
      enableReinitialize
      onSubmit={onSubmit}
      initialValues={{ from, to, status }}
    >
      {({ values, submitForm, setFieldValue }) => {
        return (
          <Form className={"flex items-center gap-2"}>
            {!hideDatePills && (
              <div className={"flex items-center gap-2"}>
                {Dates?.map((date, key) => {
                  const isSelected =
                    date?.value?.from === values?.from &&
                    date?.value?.to === values?.to;
                  return (
                    <button
                      onClick={async () => {
                        await setFieldValue("from", date?.value?.from);
                        await setFieldValue("to", date?.value?.to);
                        await submitForm();
                      }}
                      key={key}
                      className={`p-2 rounded-md text-xs ${
                        isSelected
                          ? "bg-success text-white"
                          : "bg-ash-100 text-black"
                      }`}
                    >
                      {date?.name}
                    </button>
                  );
                })}
              </div>
            )}
            <Popover
              placement={"bottom"}
              content={
                <div className={"flex flex-col gap-2 min-w-[200px]"}>
                  {fields?.dateRange && (
                    <>
                      <MyInput
                        inputSize={"middle"}
                        name={"status"}
                        options={getOrderStatusOptions()}
                        placeholder={"Select order status"}
                        isRequired={required?.orderStatus}
                        label={"Order Status"}
                        inputType={"select"}
                      />
                      <MyInput
                        inputSize={"middle"}
                        name={"from"}
                        isRequired={required?.dateRange}
                        label={"From"}
                        inputType={"date"}
                      />
                      <MyInput
                        inputSize={"middle"}
                        name={"to"}
                        label={"To"}
                        isRequired={required?.dateRange}
                        inputType={"date"}
                      />
                    </>
                  )}
                  <MyButton
                    size={"middle"}
                    onClick={async (e) => {
                      e?.stopPropagation();
                      await submitForm();
                    }}
                    name={"Filter"}
                  />
                  <MyButton
                    size={"middle"}
                    variant={"outlined"}
                    onClick={(e) => {
                      e?.stopPropagation();
                      onClear();
                    }}
                    name={"Clear"}
                  />
                </div>
              }
            >
              {!hideFilterIcon && (
                <div>
                  <MyButton
                    size={"middle"}
                    variant={"outlined"}
                    iconType={AppIconType.FILTER}
                  />
                </div>
              )}
            </Popover>
          </Form>
        );
      }}
    </Formik>
  );
}

export default FilterComponent;
