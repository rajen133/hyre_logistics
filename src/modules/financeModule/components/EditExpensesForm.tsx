import React, { useContext, useEffect } from "react";
import { FieldArray, useFormikContext } from "formik";
import {
  ExpensesInterface,
  ExpensesItemInterface,
  IconTypeEnum,
} from "interfaces";
import {
  MyButton,
  MySelectField,
  MyTextField,
  TableComponent,
} from "components";
import {
  decodeFiscalYearOptionsHandler,
  getFiscalMonthOptionHandler,
} from "utils";
import { OptionContext } from "context";
import { ExpensesFormik } from "../helpers";
import { ExpensesContext } from "../context";

function EditExpensesForm() {
  const { values, errors, setFieldValue } =
    useFormikContext<ExpensesInterface>();
  console.log(errors);
  const {
    options: { fiscalYearOptions },
  } = useContext(OptionContext);
  const {
    isLoading,
    lists,
    handlers: { getListsHandler },
  } = useContext(ExpensesContext);
  useEffect(() => {
    if (values?.year_id && values?.month) {
      getListsHandler({
        year_id: values?.year_id,
        month: values?.month,
      });
    }
  }, [values?.year_id, values?.month]);
  useEffect(() => {
    (async () => {
      await setFieldValue("expense", [ExpensesFormik.itemsValues()]);
      if (!(values?.year_id && values?.month && lists?.length > 0)) return;
      const details = lists?.find(
        (e) => e?.month == values?.month && e?.year_id == values?.year_id,
      );
      if (!details) return;
      await setFieldValue("expense", details?.expense);
      await setFieldValue("id", details?.id);
    })();
  }, [lists, values?.year_id, values?.month]);

  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-3 gap-5 items-start"}>
        <MySelectField
          isRequired
          label={"Fiscal Year"}
          option={{
            selectOptions: decodeFiscalYearOptionsHandler(fiscalYearOptions),
          }}
          name={"year_id"}
        />
        <MySelectField
          isRequired
          label={"Month"}
          option={{
            selectOptions: getFiscalMonthOptionHandler(),
          }}
          name={"month"}
        />
      </div>
      {isLoading ? (
        <div className={"text-center text-gray-500"}>Loading...</div>
      ) : (
        <div className={"flex flex-col gap-2"}>
          <span className={"font-displaySemiBold"}>Expenses</span>
          <div>
            <FieldArray
              name={"expense"}
              render={({ insert, remove }) => {
                return (
                  <TableComponent
                    column={[
                      {
                        title: "S.N.",
                        render(
                          renderData: ExpensesItemInterface,
                          key?: number,
                        ) {
                          return <span>{key + 1}.</span>;
                        },
                      },
                      {
                        title: "Topic",
                        render(renderData, key?: number) {
                          return (
                            <MyTextField
                              name={`expense.${key}.topic`}
                              placeholder={"eg: Administration cost"}
                            />
                          );
                        },
                      },
                      {
                        title: "Amount",
                        render(renderData, key?: number) {
                          return (
                            <MyTextField
                              type={"number"}
                              name={`expense.${key}.amount`}
                              placeholder={"eg: Rs. 5000"}
                            />
                          );
                        },
                      },
                      {
                        title: "",
                        render(renderData, key?: number) {
                          return (
                            <div className={"flex items-center gap-2"}>
                              <MyButton
                                onClick={() =>
                                  insert(key + 1, ExpensesFormik.itemsValues())
                                }
                                iconType={IconTypeEnum.ADD}
                                isOutline
                              />
                              {key !== 0 && (
                                <MyButton
                                  iconType={IconTypeEnum.DELETE}
                                  isOutline
                                  onClick={() => remove(key)}
                                  colorType={"danger"}
                                />
                              )}
                            </div>
                          );
                        },
                      },
                    ]}
                    dataSource={values?.expense}
                  />
                );
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default EditExpensesForm;
