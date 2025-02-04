import React, { useContext } from "react";
import { FieldArray, useFormikContext } from "formik";
import { GradeFeeFormInterface } from "../interfaces";
import { MyButton, MySelectField, MyTextField } from "components";
import { IconTypeEnum } from "interfaces";
import { GradeFeeFormikValue } from "../helpers";
import { OptionContext } from "context";
import {
  decodeFeeCategoryOptionsHandler,
  getFiscalMonthOptionHandler,
  getRemainingOptionsHandler,
} from "utils";
import { useConfirmHook } from "hooks";

function EditGradeFeeForm() {
  const { values, setFieldValue } = useFormikContext<GradeFeeFormInterface>();
  const {
    options: { feeCategoryOptions },
    optionObjects: {
      gradeOptionsObject,
      gradeLevelOptionsObject,
      streamOptionsObject,
      fiscalYearOptionsObject,
      feeCategoryOptionsObject,
    },
  } = useContext(OptionContext);
  const { confirm } = useConfirmHook();
  return (
    <div className={"flex flex-col gap-2"}>
      <div className={"flex flex-col gap-1"}>
        <div
          className={
            "flex items-center gap-20 bg-gray-50 text-[14px] px-2 py-1 rounded-sm"
          }
        >
          {values?.grade_id && (
            <div>Grade: {gradeOptionsObject?.[values?.grade_id]?.name}</div>
          )}
          {values?.stream_id && (
            <div>Stream: {streamOptionsObject?.[values?.stream_id]?.name}</div>
          )}
          {values?.level_id && (
            <div>
              Level: {gradeLevelOptionsObject?.[values?.level_id]?.name}
            </div>
          )}{" "}
          {values?.year_id && (
            <div>
              Fiscal Year: {fiscalYearOptionsObject?.[values?.year_id]?.name}
            </div>
          )}
        </div>
      </div>
      <FieldArray name={"fees"}>
        {({ insert, remove }) => {
          return (
            <table className={"table_container"}>
              <thead className={"table_head"}>
                <tr>
                  <th>SN.</th>
                  <th>Fee Category</th>
                  <th>Months</th>
                  <th>Amount (Rs.)</th>
                  <th></th>
                </tr>
              </thead>
              <tbody className={""}>
                {values?.fees?.map((e, key) => {
                  const ownValues = values?.fees?.[key]?.fee_category_id;
                  const selectedValues = values?.fees?.map(
                    (_e) => _e?.fee_category_id,
                  );
                  const remainingOptions = getRemainingOptionsHandler(
                    ownValues,
                    selectedValues,
                    decodeFeeCategoryOptionsHandler(feeCategoryOptions),
                  );
                  return (
                    <tr key={key} className={"table_row"}>
                      <td>{key + 1}.</td>
                      <td>
                        <div className={"w-[250px]"}>
                          <MySelectField
                            option={{
                              selectOptions: remainingOptions,
                              callbackHandler: async (value) => {
                                const details =
                                  feeCategoryOptionsObject?.[value];
                                await setFieldValue(
                                  `fees.${key}.is_recurring`,
                                  details?.is_recurring,
                                );
                                await setFieldValue(
                                  `fees.${key}.is_taxable`,
                                  details?.is_taxable,
                                );
                              },
                            }}
                            inputSize={"sm"}
                            name={`fees.${key}.fee_category_id`}
                          />
                        </div>
                      </td>
                      <td>
                        {!e?.is_recurring ? (
                          <div className={""}>
                            <MySelectField
                              option={{
                                selectOptions: getFiscalMonthOptionHandler(),
                              }}
                              inputSize={"sm"}
                              name={`fees.${key}.months`}
                            />
                          </div>
                        ) : (
                          <></>
                        )}
                      </td>
                      <td>
                        <div className={"w-[150px]"}>
                          <MyTextField
                            placeholder={"eg: 1000"}
                            type={"number"}
                            inputSize={"sm"}
                            name={`fees.${key}.amount`}
                          />
                        </div>
                      </td>{" "}
                      <td>
                        <div className={"flex items-center gap-2"}>
                          <MyButton
                            onClick={() =>
                              insert(
                                key + 1,
                                GradeFeeFormikValue.gradeFeeValues(),
                              )
                            }
                            isOutline
                            size={"sm"}
                            iconType={IconTypeEnum.ADD}
                          />
                          {values?.fees?.length > 1 && (
                            <MyButton
                              isOutline
                              onClick={async () => {
                                const isConfirm =
                                  await confirm("Are you sure?");
                                if (!isConfirm) return;
                                remove(key);
                              }}
                              size={"sm"}
                              colorType={"danger"}
                              iconType={IconTypeEnum.DELETE}
                            />
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          );
        }}
      </FieldArray>
    </div>
  );
}

export default EditGradeFeeForm;
