import React from "react";
import { MyInput, MyButton } from "components";

import { getCountryOptions, getWeightRangeOptions } from "utils";

interface IProps {
  nextStepHandler: () => any;
}
function BiddingTab({ nextStepHandler }: IProps) {
  const onSubmit = async () => {
    nextStepHandler();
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
