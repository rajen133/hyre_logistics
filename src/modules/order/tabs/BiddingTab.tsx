import React from "react";
import { MyButton, MyInput } from "components";

import { getCountryOptions, getWeightRangeOptions } from "utils";
import { OrderFormik, StepEnum } from "../helpers";
import { useFormikContext } from "formik";
import { IUserPackageOrderPayload } from "interfaces";

interface IProps {
  nextStepHandler?: (index: StepEnum) => any;
}
function BiddingTab({ nextStepHandler }: IProps) {
  const { values, setFieldError, setFieldTouched } =
    useFormikContext<IUserPackageOrderPayload>();

  const onSubmit = async () => {
    try {
      await OrderFormik.biddingValidationSchema.validate(values, {
        abortEarly: false,
      });
      nextStepHandler(StepEnum.COURIER_SELECTION);
    } catch (err) {
      err.inner.forEach((e: any) => {
        const fieldPathMap = {
          destinationCountry: `destinationCountry`,
          sourceCountry: `sourceCountry`,
          weight: `weight`,
        };

        // Check if the error path is in the map, otherwise handle `rateSlab`
        const fieldPath = fieldPathMap[e?.path];

        if (fieldPath) {
          setFieldError(fieldPath, e?.message);
          setFieldTouched(fieldPath, true);
        } else {
          console.warn("Error on courier rate form", e?.path, e?.message);
        }
      });
    }
  };
  return (
    <div className={"flex flex-col gap-5 bg-white rounded-md p-5"}>
      <MyInput
        name={"sourceCountry"}
        inputType={"select"}
        label={"Source country"}
        isRequired
        placeholder={"Select country"}
        options={getCountryOptions()}
      />{" "}
      <MyInput
        name={"destinationCountry"}
        inputType={"select"}
        label={"Source country"}
        placeholder={"Select country"}
        isRequired
        options={getCountryOptions()}
      />{" "}
      <MyInput
        name={"weight"}
        inputType={"select"}
        label={"Approx. package weight"}
        placeholder={"Select max. weight"}
        isRequired
        options={getWeightRangeOptions()}
      />
      <MyButton name={"Find best couriers"} onClick={onSubmit} />
    </div>
  );
}

export default BiddingTab;
