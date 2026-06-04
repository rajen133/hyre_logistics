import { IOrder, PackageStatusEnum } from "interfaces";
import { useApiManager, useAuthorization } from "hooks";
import { useContext, useEffect, useMemo, useState } from "react";
import { OrderContext } from "context";
import { MyButton, MyInput, MyModal } from "components";
import { Alert, Skeleton } from "antd";
import { Form, Formik } from "formik";
import { PickupAgentForm } from "../../components/Forms";
import { getEditableFields } from "../../helpers";
import { AssignRiderValidationSchema, AssignRiderValues } from "../../formikValues";

type OrderActionsCardProps = {
  details: IOrder;
  getDetailsHandler?(): Promise<void>;
};

const OrderActionsCard = ({ details, getDetailsHandler }: OrderActionsCardProps) => {
  const { isCTALoading, packageNextCTA, getNextPackageCTAHandler } = useApiManager();
  const { isUser } = useAuthorization();
  const { processOrderAction } = useContext(OrderContext);
  const [selectedAction, setSelectedAction] = useState<PackageStatusEnum | undefined>();
  const { takeLocationAsInputInTimeline } = getEditableFields(details?.status);

  useEffect(() => {
    (async () => {
      if (!details?._id) return;
      await getNextPackageCTAHandler(details?._id);
    })();
  }, [details?._id]);

  const visiblePackageNextCTA = useMemo(() => {
    const nextCTA = [...(packageNextCTA ?? [])];

    return nextCTA.sort((a, b) => (a?.order ?? 0) - (b?.order ?? 0));
  }, [packageNextCTA]);

  const orderedPackageNextCTA = useMemo(() => {
    const getPriority = (label?: string) => {
      const normalizedLabel = label?.toLowerCase() ?? "";

      if (normalizedLabel.includes("accept shipment")) return 0;
      if (
        normalizedLabel.includes("reject shipment") ||
        normalizedLabel.includes("cancel shipment")
      ) {
        return 2;
      }

      return 1;
    };

    return [...visiblePackageNextCTA].sort(
      (a, b) => getPriority(a?.label) - getPriority(b?.label) || (a?.order ?? 0) - (b?.order ?? 0)
    );
  }, [visiblePackageNextCTA]);

  const ctaDetails = useMemo(() => {
    if (!selectedAction) return;
    return visiblePackageNextCTA?.find((item) => item?.status === selectedAction);
  }, [selectedAction, visiblePackageNextCTA]);

  const isTerminalStatus = [
    PackageStatusEnum.SHIPMENT_DELIVERED,
    PackageStatusEnum.CANCELLED,
  ].includes(details?.status as PackageStatusEnum);

  const onConfirm = async (values: any) => {
    await processOrderAction(
      details?._id,
      values?.status,
      {
        ...values,
      },
      {
        onSuccess: async () => {
          await getDetailsHandler?.();
          setSelectedAction(undefined);
        },
      }
    );
  };

  if (isUser) return null;

  if (!orderedPackageNextCTA.length) {
    if (isTerminalStatus) return null;

    return (
      <div className="flex w-full flex-col gap-4 rounded-3xl border border-ash-200 bg-white p-5">
        <div className="text-base font-semibold text-primary">Actions</div>
        <div className="flex w-full flex-wrap gap-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton.Button
              key={index}
              active={isCTALoading}
              size="default"
              shape="round"
              className="!h-[38px] !w-[140px]"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex w-full flex-col gap-4 rounded-3xl border border-ash-200 bg-white p-5">
        <div className="text-base font-semibold text-primary">Actions</div>
        <div className="flex w-full flex-wrap gap-3">
          {orderedPackageNextCTA.map((entry, key) => {
            const isCancelType =
              entry?.label.toLowerCase().includes("cancel") ||
              entry?.label.toLowerCase().includes("reject");

            return (
              <MyButton
                key={key}
                onClick={() => setSelectedAction(entry?.status)}
                className="rounded-full whitespace-nowrap px-5 py-3 text-sm font-semibold"
                size="middle"
                variant={isCancelType ? "filled" : key === 0 ? "solid" : "filled"}
                name={entry?.label}
              />
            );
          })}
        </div>
      </div>

      {selectedAction && (
        <MyModal title={ctaDetails?.label} onCancel={() => setSelectedAction(undefined)}>
          <Formik
            enableReinitialize
            initialValues={{
              status: selectedAction,
              location: "",
              remarks: "",
              ...(selectedAction === PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN
                ? AssignRiderValues(details?.pickupAgent)
                : {}),
            }}
            validationSchema={
              selectedAction === PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN
                ? AssignRiderValidationSchema
                : undefined
            }
            onSubmit={onConfirm}
          >
            <Form className="flex flex-col gap-2">
              <Alert showIcon type="info" description={ctaDetails?.description} />

              {selectedAction === PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN ? (
                <PickupAgentForm />
              ) : (
                <>
                  {takeLocationAsInputInTimeline && (
                    <MyInput placeholder="Enter location" name="location" label="Location" />
                  )}
                  <MyInput
                    placeholder="Enter remarks"
                    name="remarks"
                    label="Remarks"
                    inputType="text-area"
                  />
                </>
              )}

              <MyButton block name="Confirm" htmlType="submit" />
            </Form>
          </Formik>
        </MyModal>
      )}
    </>
  );
};

export default OrderActionsCard;
