import { IOrder, PackageStatusEnum } from "interfaces";
import { useApiManager } from "hooks";
import React, { useContext, useEffect, useMemo, useState } from "react";
import { OrderContext } from "../context";
import { MyButton, MyInput, MyModal } from "components";
import { Alert, Timeline } from "antd";
import { capitalizeFirstLetter } from "utils";
import moment from "moment/moment";
import { Form, Formik } from "formik";
import { PickupAgentForm } from "./Forms";
import { getEditableFields, OrderFormik } from "../helpers";

const TimelineComponent = ({
  details,
  getDetailsHandler,
  viewableOnly,
}: {
  details: IOrder;
  viewableOnly?: boolean;
  getDetailsHandler?(): Promise<void>;
}) => {
  const timeLine = details?.timeline;
  const { packageNextCTA, getNextPackageCTAHandler, isCTALoading } =
    useApiManager();
  const { processOrderAction } = useContext(OrderContext);

  const [selectedAction, setSelectedAction] = useState<PackageStatusEnum>();
  const { takeLocationAsInputInTimeline } = getEditableFields(details?.status);

  useEffect(() => {
    (async () => {
      if (!details?._id || viewableOnly) return;
      await getNextPackageCTAHandler(details?._id);
    })();
  }, [details?._id, viewableOnly]);
  const onActionClick = async (status: PackageStatusEnum) => {
    setSelectedAction(status);
  };

  const ctaDetails = useMemo(() => {
    if (!selectedAction) return;
    return packageNextCTA?.find((e) => e?.status === selectedAction);
  }, [selectedAction]);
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
    <div className={"flex flex-col gap-2  bg-white w-full rounded-3xl p-4 "}>
      <span className={"text-base font-semibold text-black"}>Timeline</span>
      <div className={"w-full flex gap-3 flex-wrap"}>
        {packageNextCTA?.map((e, key) => {
          const isCancelType =
            e?.label.toLowerCase().includes("cancel") ||
            e?.label.toLowerCase().includes("reject");
          return (
            <MyButton
              onClick={() => onActionClick(e?.status)}
              key={key}
              className={"rounded-full"}
              size={"middle"}
              variant={isCancelType ? "filled" : key == 0 ? "solid" : "filled"}
              name={e?.label}
            />
          );
        })}
      </div>
      <div className={" pt-2 px-2"}>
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
                    <span className={"text-xs"}>
                      {moment(e?.actionAt).format("YYYY-MM-DD hh:mm A")}
                    </span>
                    <span className={"text-sm text-ash-500"}>{e?.remarks}</span>
                  </div>
                </div>
              ),
            };
          })}
        />
      </div>
      {selectedAction && (
        <MyModal
          title={ctaDetails?.label}
          onCancel={() => setSelectedAction(null)}
        >
          <Formik
            enableReinitialize
            initialValues={{
              status: selectedAction,
              location: "",
              remarks: "",
              ...(selectedAction === PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN
                ? OrderFormik.assignRiderValue(details?.pickupAgent)
                : {}),
            }}
            validationSchema={
              selectedAction === PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN
                ? OrderFormik.assignRiderValidationSchema
                : undefined
            }
            onSubmit={onConfirm}
          >
            <Form className={"flex flex-col gap-2"}>
              <Alert
                showIcon
                type={"info"}
                description={ctaDetails?.description}
              />
              {selectedAction === PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN ? (
                <PickupAgentForm />
              ) : (
                <>
                  {takeLocationAsInputInTimeline && (
                    <MyInput
                      placeholder={"Enter location"}
                      name={"location"}
                      label={"Location"}
                    />
                  )}
                  <MyInput
                    placeholder={"Enter remarks"}
                    name={"remarks"}
                    label={"Remarks"}
                    inputType={"text-area"}
                  />
                </>
              )}

              <MyButton block name={"Confirm"} htmlType={"submit"} />
            </Form>
          </Formik>
        </MyModal>
      )}
    </div>
  );
};
export default TimelineComponent;
