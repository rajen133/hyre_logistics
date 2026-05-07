import React, { useContext, useEffect, useMemo, useState, useRef } from "react";
import { PageTemplate, MyButton, MySegmented } from "components";
import { PageLinks, FITTab } from "constant";
import { Form, Formik } from "formik";
import { buildTabPayload, FITFormik, normalizeFitItemsPayload } from "../helpers";
import { FITEditContainer } from "../components";
import {
  IOrder,
  PackageStatusEnum,
  ParamsNames,
  UserType,
  VALID_STATUS_TRANSITIONS,
} from "interfaces";
import { useQueryParams, useAuthorization } from "hooks";
import { useParams } from "react-router-dom";
import { useAppContext, OrderContext } from "context";
import { FITEditContainerRef } from "../components/FITEditContainer";
import FitOrderForm from "../components/FITOrderForm";
import { Progress } from "antd";

function EditFITPage() {
  const LOCK_ALERT_DURATION_MS = 10_000;
  const { createFITOrderHandler, editHandler, getDetailsHandler, details } =
    useContext(OrderContext);

  const { goToActivityDetails, getActivityPageLink } = useQueryParams();
  const { currentRole, isAdmin, isVendor } = useAuthorization();
  const isUser = useMemo(() => currentRole === UserType.USER, [currentRole]);
  const [isLockAlertVisible, setLockAlertVisible] = useState(true);
  const [lockAlertRemainingMs, setLockAlertRemainingMs] = useState(LOCK_ALERT_DURATION_MS);

  const [activeTab, setActiveTab] = useState<FITTab>(FITTab.ORDER);

  const formikRef = useRef<any>(null);
  const handleTabChangeRef = useRef<FITEditContainerRef>(null);

  const params = useParams<ParamsNames>();
  const ID = params?.ID;
  const isEdit = !!ID;

  const [lastSavedTab, setLastSavedTab] = useState<FITTab | null>(() => {
    if (!ID) return null;
    const saved = sessionStorage.getItem(`lastSavedTab_${ID}`);
    return saved as FITTab | null;
  });

  const {
    handler: { withLoading },
  } = useAppContext();

  const onSubmit = async (values: IOrder) => {
    try {
      if (!isEdit) {
        await createFITOrderHandler(
          {
            ...values,
            itemsVendor: normalizeFitItemsPayload(values?.itemsVendor),
          },
          {
            onSuccess: async (res) => {
              goToActivityDetails(res?._id);
            },
          }
        );
      } else {
        await editHandler(buildTabPayload(activeTab, values), {
          onSuccess: async () => {
            await getDetailsHandler(values?._id);
            setLastSavedTab(activeTab);
            sessionStorage.setItem(`lastSavedTab_${values?._id}`, activeTab);
          },
        });
      }
    } catch (err) {}
  };

  const handleConfirm = async () => {
    const currentValues = formikRef.current?.values;
    if (!currentValues) return;

    const mergedPayload = {
      ...buildTabPayload(FITTab.ORDER, currentValues),
      ...buildTabPayload(FITTab.PARCELS, currentValues),
      ...buildTabPayload(FITTab.INVOICE, currentValues),
    };

    try {
      await editHandler(mergedPayload, {
        onSuccess: async () => {
          sessionStorage.removeItem(`lastSavedTab_${currentValues?._id}`);
          goToActivityDetails(currentValues?._id);
        },
      });
    } catch (err) {}
  };

  useEffect(() => {
    (async () => {
      if (!ID) return;
      await withLoading(async () => {
        await getDetailsHandler(ID);
      });
    })();
  }, [ID]);

  const isPriceFieldsLocked = useMemo(
    () =>
      !!details &&
      details?.isFIT === false &&
      (isAdmin || isVendor) &&
      (VALID_STATUS_TRANSITIONS?.[details?.status]?.order || 0) >=
        VALID_STATUS_TRANSITIONS[PackageStatusEnum.SHIPMENT_BOOKED].order,
    [details, isAdmin, isVendor]
  );

  useEffect(() => {
    if (!isPriceFieldsLocked) return;
    setLockAlertVisible(true);
    setLockAlertRemainingMs(LOCK_ALERT_DURATION_MS);
  }, [isPriceFieldsLocked, ID]);

  useEffect(() => {
    if (!isPriceFieldsLocked || !isLockAlertVisible) return;
    const startedAt = performance.now();
    let animationFrame = 0;

    const tick = (now: number) => {
      const elapsed = now - startedAt;
      const nextRemaining = Math.max(LOCK_ALERT_DURATION_MS - elapsed, 0);
      setLockAlertRemainingMs(nextRemaining);

      if (nextRemaining <= 0) {
        setLockAlertVisible(false);
        return;
      }

      animationFrame = window.requestAnimationFrame(tick);
    };

    animationFrame = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(animationFrame);
  }, [LOCK_ALERT_DURATION_MS, isPriceFieldsLocked, isLockAlertVisible]);

  const fitTabs = [
    { key: FITTab.ORDER, label: "Order Details" },
    { key: FITTab.PARCELS, label: "Parcels" },
    { key: FITTab.INVOICE, label: "Invoice" },
  ];

  const onTabChange = (tab: FITTab) => {
    handleTabChangeRef.current?.requestTabChange(tab);
  };

  const actionButtons =
    isEdit && lastSavedTab !== activeTab ? (
      <div className="flex items-center gap-4">
        <MyButton
          name="Cancel"
          variant="outlined"
          onClick={() => {
            formikRef.current?.resetForm();
          }}
        />

        <MyButton
          name="Save"
          onClick={() => {
            formikRef.current?.submitForm();
          }}
        />
      </div>
    ) : undefined;

  const showInlineLockAlert = isEdit && isPriceFieldsLocked && isLockAlertVisible;
  const lockAlertSecondsLeft = Math.max(1, Math.ceil(lockAlertRemainingMs / 1000));
  const lockAlertPercent = (lockAlertRemainingMs / LOCK_ALERT_DURATION_MS) * 100;

  return (
    <PageTemplate
      transparentPage
      backLink={isEdit ? getActivityPageLink(ID) : PageLinks.dashboard.list}
      title={isEdit ? "Edit Order" : "Create FIT"}
      titleInlineChildren={
        showInlineLockAlert ? (
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1 overflow-hidden rounded-[20px] border border-amber-200/70 bg-[linear-gradient(135deg,rgba(255,251,235,0.92)_0%,rgba(255,247,237,0.82)_100%)] px-4 py-2.5 shadow-[0_8px_24px_rgba(15,23,42,0.04)] backdrop-blur-sm">
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-500 shadow-[0_0_0_4px_rgba(245,158,11,0.14)]" />
                  <div className="min-w-0 text-sm text-[#92400e]">
                    <span className="font-semibold">Pricing fields locked.</span>{" "}
                    <span className="text-[#9a3412]/90">
                      Booked shipment: route, courier rate, parcel size, weight, add, and delete are
                      disabled.
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Progress
                    type="circle"
                    size={34}
                    percent={lockAlertPercent}
                    strokeColor="#f59e0b"
                    trailColor="#fbe7c0"
                    format={() => lockAlertSecondsLeft}
                  />
                </div>
              </div>
            </div>
            {actionButtons}
          </div>
        ) : undefined
      }
      titleExtra={
        isEdit &&
        !isUser && (
          <MySegmented
            activeTab={activeTab}
            setActiveTab={(value) => onTabChange(value)}
            tabs={fitTabs}
          />
        )
      }
      titleRightChildren={!showInlineLockAlert ? actionButtons : undefined}
    >
      {(!isEdit || details) && (
        <Formik
          enableReinitialize
          initialValues={FITFormik.initialValues(isEdit && details)}
          validationSchema={FITFormik.validationSchema}
          onSubmit={onSubmit}
          innerRef={formikRef}
        >
          <Form className="flex flex-col gap-5 h-full w-full">
            {isEdit ? (
              <FITEditContainer
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isEdit={isEdit}
                ref={handleTabChangeRef}
                onConfirm={handleConfirm}
                lastSavedTab={lastSavedTab}
              />
            ) : (
              <FitOrderForm />
            )}
          </Form>
        </Formik>
      )}
    </PageTemplate>
  );
}

export default EditFITPage;
