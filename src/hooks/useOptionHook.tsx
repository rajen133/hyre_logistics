import React, { useContext } from "react";
import { OptionContext } from "../context";
import { InformationEnum, InformationInterface } from "../interfaces";

function UseOptionHook() {
  const {
    options: { informationOptions },
  } = useContext(OptionContext);
  const getInformationOptionHandler = (
    type: InformationEnum
  ): InformationInterface[] => {
    return informationOptions?.filter((e) => e?.category === type);
  };
  return {
    getInformationOptionHandler,
  };
}

export default UseOptionHook;
