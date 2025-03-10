import React, { useState } from "react";
import { MyButton } from "components";
import { FieldArray, useFormikContext } from "formik";
import { AppIconType, IUserPackageOrderPayload } from "interfaces";
import {
  CourierPackageAndBillingDetails,
  EditPackageModal,
} from "../components";
import { OrderFormik, StepEnum } from "../helpers";

interface IProps {
  nextStepHandler?: (index: StepEnum) => any;
}
function PackageDetailsTab({ nextStepHandler }: IProps) {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const [addPackageModal, setAddPackageModal] = useState<number>();

  const onSubmit = async () => {
    nextStepHandler(StepEnum.CHECKOUT);
  };
  return (
    <div className={"flex flex-col gap-5"}>
      <CourierPackageAndBillingDetails
        nextStepHandler={nextStepHandler}
        showCourierDetails
      />
      <FieldArray
        name={"itemsCustomer"}
        render={({ insert, remove }) => (
          <div className={"flex flex-col gap-2"}>
            <span className={" text-gray-500"}>Packages</span>
            <div className={"bg-white rounded-md overflow-hidden"}>
              {values?.itemsCustomer?.map((e, key) => {
                const isLast = values?.itemsCustomer?.length - 1 == key;
                return (
                  <div
                    key={key}
                    className={`flex flex-col gap-1 bg-white p-4 ${!isLast && "border-b"}`}
                  >
                    <div className={"flex items-center justify-between"}>
                      <span className={"text-[1rem]"}>{e?.description}</span>
                      <div className={"flex items-center gap-2 text-sm"}>
                        <span
                          className={"text-blue-500 cursor-pointer"}
                          onClick={() => {
                            setAddPackageModal(key);
                          }}
                        >
                          Edit
                        </span>
                        <span
                          className={"text-red-500 cursor-pointer"}
                          onClick={() => remove(key)}
                        >
                          Remove
                        </span>
                      </div>
                    </div>
                    <div
                      className={
                        "flex items-center justify-between text-gray-400 text-sm"
                      }
                    >
                      <span>
                        {e?.length}" x {e?.breadth}" x {e?.height}"
                      </span>
                      <span>up to {e?.weight}kg.</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div>
              <MyButton
                size={"middle"}
                iconType={AppIconType.ADD}
                variant={"outlined"}
                onClick={async () => {
                  const index =
                    values?.itemsCustomer?.length == 0
                      ? 0
                      : values?.itemsCustomer?.length - 1;

                  await insert(index, OrderFormik.orderItemsValues());
                  setAddPackageModal(index);
                }}
                name={"Add package"}
              />
            </div>
            {typeof addPackageModal === "number" && (
              <EditPackageModal
                selectedIndex={addPackageModal}
                onClose={() => setAddPackageModal(undefined)}
              />
            )}
          </div>
        )}
      />
      <MyButton
        name={"Proceed to request"}
        disabled={values?.itemsCustomer?.length < 1}
        onClick={onSubmit}
      />
    </div>
  );
}

export default PackageDetailsTab;
