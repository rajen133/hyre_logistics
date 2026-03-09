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
              items={(() => {
            const reorderedTimeline = [...(timeLine || [])];
            if (Number(reorderedTimeline) >= 2) {
              [
                reorderedTimeline[reorderedTimeline.length - 1],
                reorderedTimeline[reorderedTimeline.length - 2],
              ] = [
                reorderedTimeline[reorderedTimeline.length - 2],
                reorderedTimeline[reorderedTimeline.length - 1],
              ];
            }
            return reorderedTimeline;
          })()?.map((e, index) => {
                const firstEligibleIndex = timeLine?.findLastIndex((item) => {
              const nonRollbackStatuses = [
                PackageStatusEnum.CANCELLED,
                PackageStatusEnum.SHIPMENT_DELIVERED,
                PackageStatusEnum.SHIPMENT_ORDERED,
              ];

              return (
                !nonRollbackStatuses.includes(item?.status as PackageStatusEnum) &&
                !Object.values(PackageStatusEnum)
                  .filter((status) => status.startsWith("REJECTED_"))
                  .includes(item?.status as PackageStatusEnum)
              );
            });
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
                            isFirstEligible={index === firstEligibleIndex}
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
  isFirstEligible,
}: {
  orderDetails?: Partial<IOrder>;
  timelineDetails: IActivityTimeline;
  getDetailsHandler?: any;
  isFirstEligible?: boolean;
}) => {
  const [isOpen, setOpen] = useState(false);
  const [isRollback, setIsRollback] = useState(false);
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const { editTimelineHandler, rollbackTimelineHandler } = useContext(ActivityContext);
  const isRollbackEligible = isFirstEligible;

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
    <div
        className={"flex items-center gap-4 cursor-pointer text-ash-500 transition-colors hover:text-primary"}
       >
      <EditIcon onClick={() => setOpen(true)}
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
              className={"cursor-pointer"}
              width={15}
              height={15}
              fill="currentColor"
            />
          </Tooltip>
          {isRollback && (
            <MyModal
              onCancel={() => setIsRollback(false)}
              footer={null}
              width={540}
              title={
                <div className="flex items-center gap-[10px]">
                  <div className="flex items-center justify-center w-[34px] h-[34px] rounded-lg py-1 px-1.5 bg-[#EC5B131A]">
                    <RollbackIcon width={18} height={18} />
                  </div>
                  <span>Revert Shipment Status</span>
                </div>
              }
            >
              <div className="flex flex-col gap-[10px]">
                {/* Warning Box */}
                <div className="w-[500px] h-[108px] rounded-2xl p-4 flex flex-col bg-orange-100 border border-orange-200">
                  <div className="w-[428px] h-[67px] flex flex-col gap-[5px]">
                    <p className="font-semibold text-orange-800">
                      Are you sure want to revert to previous status?
                    </p>
                    <p className="text-orange-700 text-sm">
                      This action will update the shipment tracking information for all
                      stakeholders.
                    </p>
                  </div>
                </div>
                {/* Status preview */}
                <div>
                  <p className="text-sm font-medium mb-3">Status change preview</p>

                  <div className="flex items-center justify-between gap-4">
                    {/* Current */}
                    <div className="border rounded-lg p-4 w-full">
                      <span className="text-xs bg-gray-100 px-2 py-1 rounded">Current</span>
                      <p className="text-sm text-gray-500 mt-2">Location</p>
                      <p className="font-semibold">Shipment delivered</p>
                    </div>

                    {/* Arrow */}
                    <div className="text-xl">➜</div>

                    {/* Revert */}
                    <div className="border border-orange-300 rounded-lg p-4 w-full">
                      <span className="text-xs bg-orange-100 px-2 py-1 rounded">Revert to</span>
                      <p className="text-sm text-orange-500 mt-2">New Status</p>
                      <p className="font-semibold">Warehouse facility</p>
                    </div>
                  </div>
                </div>
                <MyButton onClick={handleRollback} name="Confirm"></MyButton>
              </div>
            </MyModal>
          )}
        </>
      )}
    </div>
  );
};
export default TimelineComponent;
