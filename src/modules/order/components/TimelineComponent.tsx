import { AppIconType, IActivityTimeline, IOrder, PackageStatusEnum } from "interfaces";
import { useApiManager, useAuthorization } from "hooks";
import * as yup from "yup";
import React, { useContext, useEffect, useMemo, useState } from "react";
import { ActivityContext } from "../context";
import { OrderContext } from "context";
import { MyButton, MyFormSubmitButton, MyInput, MyModal, RollbackIcon } from "components";
import { Alert, Empty, Timeline, Tooltip } from "antd";
import { capitalizeFirstLetter, getIconsHandler } from "utils";
import moment from "moment/moment";
import { Form, Formik } from "formik";
import { PickupAgentForm } from "./Forms";
import { getEditableFields } from "../helpers";
import { AssignRiderValidationSchema, AssignRiderValues } from "../formikValues";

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
  const LocationIcon = getIconsHandler(AppIconType.LOCATION);
  const { packageNextCTA, getNextPackageCTAHandler } = useApiManager();
  const { isUser } = useAuthorization();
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
      }
    );
  };
  return (
    <div
      className={
        "flex w-full flex-col gap-5 rounded-3xl border border-ash-200 bg-white p-5 sm:gap-6 sm:p-6"
      }
    >
      <span className={"text-2xl font-bold leading-none text-primary"}>Timeline</span>
      <div className={"flex w-full gap-3 overflow-x-auto pb-1 hide-scrollbar"}>
        {packageNextCTA?.map((e, key) => {
          const isCancelType =
            e?.label.toLowerCase().includes("cancel") || e?.label.toLowerCase().includes("reject");
          return (
            <MyButton
              onClick={() => onActionClick(e?.status)}
              key={key}
              className={"rounded-full whitespace-nowrap px-5 py-3 text-sm font-semibold"}
              size={"middle"}
              variant={isCancelType ? "filled" : key == 0 ? "solid" : "filled"}
              name={e?.label}
            />
          );
        })}
      </div>
      <div className={"pt-2"}>
        <div className={"pt-2"}>
          {timeLine?.length ? (
            <Timeline
              reverse
              mode={"left"}
              className={"order-timeline"}
              items={timeLine?.map((e) => {
                return {
                  color: "green",
                  children: (
                    <div className={"flex min-w-0 flex-col gap-2 pb-1"}>
                      <div className={"flex min-w-0 items-center gap-2"}>
                        <span className={"min-w-0 break-words text-base font-bold text-primary"}>
                          {capitalizeFirstLetter(e?.status)}
                        </span>
                        {!isUser && !viewableOnly && (
                          <EditTimeLineModal
                            orderDetails={details}
                            timelineDetails={e}
                            getDetailsHandler={getDetailsHandler}
                          />
                        )}
                      </div>

                      <div className={"flex min-w-0 flex-col gap-1 text-sm"}>
                        <span className={"break-all text-sm font-semibold text-ash-600"}>
                          {moment(e?.timelineDate || e?.actionAt).format("YYYY-MM-DD")}
                        </span>
                        {e?.location && (
                          <div className={"flex min-w-0 items-center gap-1.5"}>
                            <LocationIcon className={"shrink-0 text-ash-500"} />
                            <span
                              className={"min-w-0 break-words text-sm font-medium text-primary"}
                            >
                              {e?.location}
                            </span>
                          </div>
                        )}
                        <span className={"break-words text-sm text-ash-500"}>{e?.remarks}</span>
                      </div>
                    </div>
                  ),
                };
              })}
            />
          ) : (
            <div className={"py-6"}>
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={
                  <span className={"text-sm text-ash-500"}>No timeline updates yet</span>
                }
              />
            </div>
          )}
        </div>
      </div>
      {selectedAction && (
        <MyModal title={ctaDetails?.label} onCancel={() => setSelectedAction(null)}>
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
            <Form className={"flex flex-col gap-2"}>
              <Alert showIcon type={"info"} description={ctaDetails?.description} />
              {selectedAction === PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN ? (
                <PickupAgentForm />
              ) : (
                <>
                  {takeLocationAsInputInTimeline && (
                    <MyInput placeholder={"Enter location"} name={"location"} label={"Location"} />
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

const EditTimeLineModal = ({
  timelineDetails,
  orderDetails,
  getDetailsHandler,
}: {
  orderDetails?: Partial<IOrder>;
  timelineDetails: IActivityTimeline;
  getDetailsHandler?: any;
}) => {
  const [isOpen, setOpen] = useState(false);
  const [isRollback, setIsRollback] = useState(false);
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const { editTimelineHandler, rollbackTimelineHandler } = useContext(ActivityContext);

  const nonRollbackStatuses = [
    PackageStatusEnum.CANCELLED,
    PackageStatusEnum.SHIPMENT_DELIVERED,
    PackageStatusEnum.SHIPMENT_ORDERED,
  ];

  const isRollbackEligible =
    !nonRollbackStatuses.includes(timelineDetails?.status as PackageStatusEnum) &&
    !Object.values(PackageStatusEnum)
      .filter((s) => s.startsWith("REJECTED_"))
      .includes(timelineDetails?.status as PackageStatusEnum);

  const onSubmit = async (values: any) => {
    await editTimelineHandler(orderDetails?._id, timelineDetails?._id, values, {
      onSuccess: async () => {
        setOpen(false);
        getDetailsHandler();
      },
    });
  };

  const handleRollback = async () => {
    await rollbackTimelineHandler(orderDetails?._id, timelineDetails?._id, {
      onSuccess: async () => {
        setIsRollback(false);
        getDetailsHandler();
      },
    });
  };
  return (
    <>
      <EditIcon
        className={"cursor-pointer text-ash-500 transition-colors hover:text-primary"}
        onClick={() => setOpen(true)}
      />
      {isOpen && (
        <MyModal title={"Edit Timeline"} onCancel={() => setOpen(false)}>
          <Formik
            initialValues={{
              remarks: timelineDetails?.remarks,
              location: timelineDetails?.location,
              timelineDate:
                timelineDetails?.timelineDate || timelineDetails?.actionAt || new Date(),
            }}
            validationSchema={yup.object().shape({
              timelineDate: yup.string().required(" "),
            })}
            onSubmit={onSubmit}
          >
            <Form className={"flex flex-col gap-2"}>
              <MyInput
                isRequired
                inputType={"date"}
                label={"Timeline Date"}
                name={"timelineDate"}
              />
              <MyInput placeholder={"Enter location"} label={"Location"} name={"location"} />{" "}
              <MyInput placeholder={"Enter remarks"} label={"Remarks"} name={"remarks"} />
              <MyFormSubmitButton />
            </Form>
          </Formik>
        </MyModal>
      )}
      {isRollbackEligible && (
        <>
          <Tooltip title={"Revert status"}>
            <RollbackIcon
              onClick={() => setIsRollback(true)}
              className={"cursor-pointer text-black/88"}
            />
          </Tooltip>
          {isRollback && (
            <MyModal
              onCancel={() => setIsRollback(false)}
              title="Revert Status"
              onOk={handleRollback}
              okButtonProps={{ className: "!bg-blue-600 !text-white hover:!bg-blue-500" }}
            >
              Are you sure you want to revert to previous status?
            </MyModal>
          )}
        </>
      )}
    </>
  );
};
export default TimelineComponent;
