import React from "react";
import { useFormikContext } from "formik";
import { IUserPackageOrderPayload } from "interfaces";
import {
  ManageConsigneeDetails,
  ManageShipperDetails,
  PackageBulkForm,
  PickupDetailsForm,
  ShipperForm,
} from "./Forms";
import { MyButton } from "components";
function FitOrderForm() {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  return (
    <div className={"grid grid-cols-2 gap-10 "}>
      <div className={"flex flex-col gap-5"}>
        <div className={"flex flex-col gap-2"}>
          <span className={"text-sm"}>Packages</span>
          <div className={""}>
            <PackageBulkForm />
          </div>
        </div>
      </div>
      <div className={"flex flex-col gap-5"}>
        <div className={"bg-white rounded-md"}>
          <PickupDetailsForm />
        </div>
        <div className={"flex flex-col gap-2"}>
          <span className={"text-sm"}>Consignee Details</span>
          <ManageConsigneeDetails />
        </div>{" "}
        <div className={"flex flex-col gap-2"}>
          <span className={"text-sm"}>Shipper Details</span>
          <ManageShipperDetails />
        </div>
        <MyButton name={"Next"} htmlType={"submit"} />
      </div>
    </div>
  );
}

export default FitOrderForm;
