import React, { useEffect, useState } from "react";
import { MyButton } from "components";
import { FieldArray, useFormikContext } from "formik";
import { AppIconType, IUserPackageOrderPayload } from "interfaces";
import {
  CourierPackageAndBillingDetails,
  PackageForm,
  PackageItemDetails,
  PackageBulkForm,
} from "../components";
import { OrderFormik, StepEnum } from "../helpers";
import { useScreenSize } from "hooks";

interface IProps {
  nextStepHandler?: (index: StepEnum) => any;
}
function PackageDetailsTab({ nextStepHandler }: IProps) {
  const { values } = useFormikContext<IUserPackageOrderPayload>();

  const onSubmit = async () => {
    try {
      // TODO: validate package.
      nextStepHandler(StepEnum.CHECKOUT);
    } catch (err) {
      console.log(err);
    }
  };

  const { isSmScreen } = useScreenSize();
  return (
    <div className={"flex flex-col gap-5"}>
      <CourierPackageAndBillingDetails
        nextStepHandler={nextStepHandler}
        showCourierDetails
      />
      <PackageBulkForm hideOptionalFields fieldName={"itemsCustomer"} />
      <div
        className={
          "flex sm:flex-row  sm:gap-5 gap-2 flex-col-reverse sm:justify-end"
        }
      >
        <MyButton
          name={"Back"}
          variant={isSmScreen ? "text" : "outlined"}
          onClick={() => nextStepHandler(StepEnum.BIDDING)}
        />
        <MyButton
          name={"Proceed to request"}
          disabled={values?.itemsCustomer?.length < 1}
          onClick={onSubmit}
        />
      </div>
    </div>
  );
}

export default PackageDetailsTab;
