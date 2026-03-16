import { AppIconType, IActivityTimeline, IOrder, PackageStatusEnum } from "interfaces";
import { useApiManager, useAuthorization } from "hooks";
import * as yup from "yup";
import React, { useContext, useEffect, useMemo, useState } from "react";
import { ActivityContext } from "../context";
import { OrderContext } from "context";
import {
  AlertIcon,
  MyButton,
  MyFormSubmitButton,
  MyInput,
  MyModal,
  RollbackIcon,
  DiversionArrow,
} from "components";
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

  const [selectedAction, setSelectedAction] = useState<PackageStatusEnum | undefined>();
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
          await getDetailsHandler?.();
          setSelectedAction(undefined);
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
            if (reorderedTimeline.length >= 2) {
              [
                reorderedTimeline[reorderedTimeline.length - 1],
                reorderedTimeline[reorderedTimeline.length - 2],
              ] = [
                reorderedTimeline[reorderedTimeline.length - 2],
                reorderedTimeline[reorderedTimeline.length - 1],
              ];
            }
            return reorderedTimeline;
          })()?.map((e, index, reorderedTimeline) => {
            const isReverted =
              timeLine?.filter((t) => t.status === e?.status).length > 1 &&
              reorderedTimeline.findLastIndex((t) => t.status === e?.status) !== index;
            const nonRollbackStatuses = [
              PackageStatusEnum.CANCELLED,
              PackageStatusEnum.SHIPMENT_DELIVERED,
              PackageStatusEnum.SHIPMENT_ORDERED,
            ];

            const isRevertedEntry = (idx: number) =>
              (timeLine?.filter((t) => t.status === timeLine?.[idx]?.status).length ?? 0) > 1 &&
              timeLine?.findLastIndex((t) => t.status === timeLine?.[idx]?.status) !== idx;

            const firstEligibleIndex = timeLine?.findLastIndex((item, idx) => {
              return (
                !isRevertedEntry(idx) &&
                !nonRollbackStatuses.includes(item?.status as PackageStatusEnum) &&
                !Object.values(PackageStatusEnum)
                  .filter((status) => status.startsWith("REJECTED_"))
                  .includes(item?.status as PackageStatusEnum)
              );
            });

            const getValidRevertStatus = (currentIndex: number) => {
              for (let i = currentIndex - 1; i >= 0; i--) {
                const status = timeLine?.[i]?.status as PackageStatusEnum;
                if (
                  !isRevertedEntry(i) &&
                  !nonRollbackStatuses.includes(status) &&
                  !Object.values(PackageStatusEnum)
                    .filter((s) => s.startsWith("REJECTED_"))
                    .includes(status)
                ) {
                  return status;
                }
              }
              return timeLine?.[currentIndex - 1]?.status as PackageStatusEnum;
            };

            return {
              color: "green",
              ...(isReverted && {
                dot: (
                  <div className="w-2.5 h-2.5 rounded-full border-[3px] border-[#FBBF24] bg-white translate-x-[22px] mt-10" />
                ),
                className: "[&_.ant-timeline-item-tail]:hidden",
                style: { paddingLeft: 0, marginLeft: "-20px" },
              }),
              children: (
                <div
                  className={`flex min-w-0 flex-col gap-2 pb-1 ${
                    isReverted
                      ? "bg-[#FFFBEB80] border border-dashed border-[#FBBF24] min-h-[116px] rounded-xl p-4"
                      : ""
                  }`}
                >
                  <div className={"flex items-center justify-between w-full"}>
                    <div className={"flex items-center gap-2"}>
                      <span className={"text-black"}>{capitalizeFirstLetter(e?.status)}</span>
                      {!isUser && !viewableOnly && (
                        <EditTimeLineModal
                          orderDetails={details}
                          timelineDetails={e}
                          getDetailsHandler={getDetailsHandler}
                          isFirstEligible={index === firstEligibleIndex}
                          currentStatus={e?.status as PackageStatusEnum}
                          revertStatus={getValidRevertStatus(timeLine?.indexOf(e))}
                        />
                      )}
                    </div>
                    {isReverted && (
                      <span className="flex items-center gap-1 text-xs font-semibold text-[#FBBF24] border border-[#FBBF24] px-3 py-1 rounded-full">
                        <RollbackIcon />
                        REVERTED
                      </span>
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
  currentStatus,
  revertStatus,
}: {
  orderDetails?: Partial<IOrder>;
  timelineDetails: IActivityTimeline;
  getDetailsHandler?: any;
  isFirstEligible?: boolean;
  currentStatus: PackageStatusEnum;
  revertStatus: PackageStatusEnum;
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
    await rollbackTimelineHandler(orderDetails?._id, {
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
            <RollbackIcon onClick={() => setIsRollback(true)} />
          </Tooltip>
          {isRollback && (
            <MyModal
              onCancel={() => setIsRollback(false)}
              footer={null}
              width={540}
              title={"Revert Shipment Status?"}
            >
              <div className="flex flex-col gap-[10px] pt-3">
                <div className="w-full max-w-[500px] min-h-[108px] bg-[#FFFBEB] rounded-2xl p-4 flex flex-col border border-orange-200">
                  <div className="flex w-full min-h-[67px] gap-4 pt-1">
                    <div className="flex-shrink-0 flex items-start">
                      <AlertIcon />
                    </div>
                    <div className="flex flex-col gap-1 flex-1">
                      <span className="text-base font-semibold -mt-1">
                        Are you sure want to revert to previous status?
                      </span>
                      <span className="text-[#92400ECC] text-sm leading-5 font-normal">
                        This action will update the shipment tracking information for all
                        stakeholders.
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <span className="text-sm font-medium">Status change preview</span>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="relative bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 w-full pt-5">
                      <span className="absolute text-xs bg-white border border-[#E2E8F0] px-2 py-1 rounded -top-3">
                        Current
                      </span>
                      <div className="flex flex-col items-start gap-1">
                        <span className="text-sm text-black/88 mt-1">Location</span>
                        <span className="text-base font-semibold leading-4">
                          {capitalizeFirstLetter(currentStatus)}
                        </span>
                      </div>
                    </div>
                    <div className="text-xl rotate-90 sm:rotate-0">
                      <DiversionArrow />
                    </div>

                    <div className="relative bg-[#EC5B130D] border border-[#EC5B134D] rounded-lg p-4 w-full pt-6 ">
                      <span className="absolute text-xs bg-white border border-[#EC5B1366] px-2 py-1 rounded -top-3">
                        Revert to
                      </span>
                      <div className="flex flex-col items-start gap-1">
                        <span className="text-sm text-[#EC5B13B2] mt-1">New Status</span>
                        <span className="text-base font-semibold leading-4">
                          {capitalizeFirstLetter(revertStatus)}
                        </span>
                      </div>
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
