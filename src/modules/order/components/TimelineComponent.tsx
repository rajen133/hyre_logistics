import { IOrder, PackageStatusEnum } from "interfaces";
import { useApiManager } from "hooks";
import React, { useContext, useEffect, useState } from "react";
import { OrderContext } from "../context";
import { MyButton, MyInput, MyModal } from "components";
import { PackageStatusLabels } from "../helpers";
import { Alert, Timeline } from "antd";
import { capitalizeFirstLetter } from "utils";
import moment from "moment/moment";
import { Form, Formik } from "formik";

const TimelineComponent = ({
  details,
  getDetailsHandler,
}: {
  details: IOrder;
  getDetailsHandler(): Promise<void>;
}) => {
  const timeLine = details?.timeline;
  const { packageNextCTA, getNextPackageCTAHandler, isCTALoading } =
    useApiManager();
  const currentStatus = details?.status;
  const { processOrderAction } = useContext(OrderContext);

  const [selectedAction, setSelectedAction] = useState<PackageStatusEnum>();

  useEffect(() => {
    (async () => {
      if (!currentStatus) return;
      await getNextPackageCTAHandler(currentStatus);
    })();
  }, [currentStatus]);
  console.log(packageNextCTA);
  const onActionClick = async (status: PackageStatusEnum) => {
    setSelectedAction(status);
  };

  // TODO: only assign rider if not self drop
  const onConfirm = async (values: any) => {
    await processOrderAction(
      details?._id,
      values?.status,
      {
        ...values,
      },
      {
        onSuccess: async () => {
          await getDetailsHandler();
          setSelectedAction(null);
        },
      },
    );
  };
  return (
    <div className={"flex flex-col  bg-white w-full"}>
      <div className={"p-2 w-full flex flex-col gap-2"}>
        {packageNextCTA?.map((e: any, key) => {
          return (
            <MyButton
              onClick={() => onActionClick(e)}
              key={key}
              size={"middle"}
              variant={key == 0 ? "solid" : "outlined"}
              name={PackageStatusLabels[e]?.label}
            />
          );
        })}
      </div>
      <div className={" pt-2 px-2 max-h-[400px] overflow-y-scroll"}>
        <Timeline
          reverse
          mode={"left"}
          items={timeLine?.map((e) => {
            return {
              color: "green",
              children: (
                <div className={"flex flex-col gap-1"}>
                  <span className={"text-black"}>
                    {capitalizeFirstLetter(e?.status)}
                  </span>
                  <div className={"text-sm flex flex-col"}>
                    <span>
                      {moment(e?.actionAt).format("YYYY-MM-DD hh:mm A")}
                    </span>
                    <span>{e?.remarks}</span>
                  </div>
                </div>
              ),
            };
            // return {
            //   status: "finish",
            //   title: capitalizeFirstLetter(e?.status),
            //   description: (
            //     <div className={"text-sm flex flex-col"}>
            //       <span>
            //         {moment(e?.actionAt).format("YYYY-MM-DD hh:mm A")}
            //       </span>
            //       <span>{e?.remarks}</span>
            //     </div>
            //   ),
            // };
          })}
        />
      </div>
      {selectedAction && (
        <MyModal
          title={PackageStatusLabels?.[selectedAction]?.label}
          onCancel={() => setSelectedAction(null)}
        >
          <Formik
            initialValues={{
              remarks: "",
              status: selectedAction,
              email: "",
              phone: "",
            }}
            onSubmit={onConfirm}
          >
            <Form className={"flex flex-col gap-2"}>
              <Alert
                showIcon
                type={"info"}
                description={PackageStatusLabels?.[selectedAction]?.description}
                message={
                  PackageStatusLabels?.[selectedAction]?.confirmationMessage
                }
              />
              {selectedAction === PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN && (
                <>
                  <MyInput
                    name={"email"}
                    label={"Email"}
                    placeholder={"Enter email"}
                  />
                  <MyInput
                    name={"phone"}
                    label={"Phone"}
                    placeholder={"Enter phone"}
                  />
                </>
              )}
              <MyInput
                placeholder={"Enter remarks"}
                name={"remarks"}
                label={"Remarks"}
                inputType={"text-area"}
              />
              <MyButton block name={"Confirm"} htmlType={"submit"} />
            </Form>
          </Formik>
        </MyModal>
      )}
    </div>
  );
};
export default TimelineComponent;
