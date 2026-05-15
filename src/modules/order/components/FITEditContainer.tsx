import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
  useMemo,
  useCallback,
  useRef,
} from "react";
import { Modal } from "antd";
import {
  FITReceiptDetails,
  InvoiceForm,
  ManageConsigneeDetails,
  ManageShipperDetails,
  PackageBulkForm,
  ExtraChargesForm,
} from "./Forms";
import { useFormikContext } from "formik";
import {
  FITTabProps,
  IOrder,
  IOrderCourierRateOption,
  PackageStatusEnum,
  VALID_STATUS_TRANSITIONS,
} from "interfaces";
import { getEditableFields, buildTabPayload, calculatePackageWeight } from "../helpers";
import { FITTab } from "constant";
import EditOrderForm from "./EditOrderForm";
import FitPackageViewForm from "./FitPackageViewForm";
import { Api } from "services";
import { ApiUrl } from "constant";
import { useAuthorization, useScreenSize } from "hooks";

export interface FITEditContainerRef {
  requestTabChange: (tab: FITTab) => void;
}

interface FITEditContainerProps extends FITTabProps {}

type TabSnapshot = ReturnType<typeof buildTabPayload>;
type TabSnapshots = Record<FITTab, TabSnapshot | null>;
type TabInteractionState = Record<FITTab, boolean>;

const createInitialTabSnapshots = (): TabSnapshots => ({
  [FITTab.ORDER]: null,
  [FITTab.PARCELS]: null,
  [FITTab.INVOICE]: null,
});

const createInitialTabInteractionState = (): TabInteractionState => ({
  [FITTab.ORDER]: false,
  [FITTab.PARCELS]: false,
  [FITTab.INVOICE]: false,
});

const restoreValuesFromSnapshot = (
  currentValues: IOrder,
  snapshot: TabSnapshot | null,
  tab: FITTab
): IOrder => {
  if (!snapshot) return currentValues;

  if (tab === FITTab.ORDER) {
    const orderSnapshot = snapshot as Partial<IOrder> & {
      consignee?: Partial<IOrder["consignee"]> & {
        address?: Partial<IOrder["consignee"]["address"]>;
      };
      shipper?: Partial<IOrder["shipper"]>;
    };

    return {
      ...currentValues,
      ...orderSnapshot,
      shipper: {
        ...currentValues.shipper,
        ...orderSnapshot.shipper,
      },
      consignee: {
        ...currentValues.consignee,
        ...orderSnapshot.consignee,
        address: {
          ...currentValues.consignee?.address,
          ...orderSnapshot.consignee?.address,
        },
      },
    } as IOrder;
  }

  return {
    ...currentValues,
    ...(snapshot as Partial<IOrder>),
  } as IOrder;
};

const FITEditContainer = forwardRef<FITEditContainerRef, FITEditContainerProps>(
  ({ activeTab, setActiveTab, isEdit }, ref) => {
    const RECEIPT_SIDE_LAYOUT_MIN_WIDTH = 720;
    const { values, setValues, initialValues } = useFormikContext<IOrder>();
    const { isAdmin, isVendor } = useAuthorization();
    const { size } = useScreenSize();
    const currentTab = activeTab || FITTab.ORDER;
    const valuesRef = useRef(values);
    const { getApi } = useMemo(() => Api(), []);

    const [tabSnapshots, setTabSnapshots] = useState<TabSnapshots>(createInitialTabSnapshots);
    const [tabInteractionState, setTabInteractionState] = useState<TabInteractionState>(
      createInitialTabInteractionState
    );

    const [nextTab, setNextTab] = useState<FITTab | null>(null);
    const [showUnsavedModal, setShowUnsavedModal] = useState(false);
    const [eligibleCourierRates, setEligibleCourierRates] = useState<IOrderCourierRateOption[]>([]);
    const [isEligibleCourierRatesLoading, setEligibleCourierRatesLoading] = useState(true);
    const [courierRateErrorMessage, setCourierRateErrorMessage] = useState<string>("");
    const lastEligibleRateQueryRef = useRef("");

    const totalWeight = useMemo(
      () => calculatePackageWeight(values?.itemsVendor || values?.itemsCustomer || []),
      [values?.itemsCustomer, values?.itemsVendor]
    );
    const totalPackages = values?.itemsVendor?.length || values?.itemsCustomer?.length || 1;
    const screenWidth = size?.width || 0;
    const showSideReceipt = screenWidth >= RECEIPT_SIDE_LAYOUT_MIN_WIDTH;
    const showDrawerReceipt = !showSideReceipt;
    const vendorId = useMemo(() => {
      if (!values?.vendor) return "";
      return typeof values.vendor === "string" ? values.vendor : values.vendor?._id || "";
    }, [values?.vendor]);
    const isNonFitOrder = values?.isFIT === false;
    const isPriceFieldsLocked =
      isNonFitOrder &&
      (isAdmin || isVendor) &&
      (VALID_STATUS_TRANSITIONS?.[values?.status]?.order || 0) >=
        VALID_STATUS_TRANSITIONS[PackageStatusEnum.SHIPMENT_BOOKED].order;
    const isCourierRateSelectionReady = Boolean(
      isNonFitOrder &&
        vendorId &&
        values?.sourceCountry &&
        values?.destinationCountry &&
        totalWeight?.chargeableWeight > 0
    );

    useEffect(() => {
      valuesRef.current = values;
    }, [values]);

    useEffect(() => {
      if (!isNonFitOrder) {
        setEligibleCourierRates([]);
        setCourierRateErrorMessage("");
        setEligibleCourierRatesLoading(false);
        lastEligibleRateQueryRef.current = "";
        return;
      }

      if (!vendorId || !values?.sourceCountry || !values?.destinationCountry) {
        setEligibleCourierRates([]);
        setCourierRateErrorMessage(
          "Select source and destination countries to load available courier rates."
        );
        setEligibleCourierRatesLoading(false);
        lastEligibleRateQueryRef.current = "";
        return;
      }

      if (!(totalWeight?.chargeableWeight > 0)) {
        setEligibleCourierRates([]);
        setCourierRateErrorMessage(
          "Add parcel details with a valid total chargeable weight to load courier rates."
        );
        setEligibleCourierRatesLoading(false);
        lastEligibleRateQueryRef.current = "";
        return;
      }

      const queryKey = [
        vendorId,
        values.sourceCountry,
        values.destinationCountry,
        totalWeight.chargeableWeight,
        totalPackages,
      ].join("__");

      if (lastEligibleRateQueryRef.current === queryKey) return;
      lastEligibleRateQueryRef.current = queryKey;

      setEligibleCourierRatesLoading(true);
      setCourierRateErrorMessage("");

      void (async () => {
        try {
          const response: any = await getApi(ApiUrl.package.get_eligibleCourierRates, {
            vendor: vendorId,
            sourceCountry: values.sourceCountry,
            destinationCountry: values.destinationCountry,
            weight: totalWeight.chargeableWeight,
            totalPackages,
          });
          const nextRates = Array.isArray(response?.data) ? response.data : [];
          setEligibleCourierRates(nextRates);
          setCourierRateErrorMessage(
            nextRates.length
              ? ""
              : "No active courier rates match this vendor, route, and total chargeable weight."
          );
        } catch (error: any) {
          setEligibleCourierRates([]);
          setCourierRateErrorMessage(
            error?.message || "Unable to load courier rates for the selected route."
          );
        } finally {
          setEligibleCourierRatesLoading(false);
        }
      })();
    }, [
      getApi,
      isNonFitOrder,
      totalPackages,
      totalWeight?.chargeableWeight,
      values?.destinationCountry,
      values?.sourceCountry,
      vendorId,
    ]);

    useEffect(() => {
      setTabSnapshots({
        [FITTab.ORDER]: buildTabPayload(FITTab.ORDER, initialValues as IOrder),
        [FITTab.PARCELS]: buildTabPayload(FITTab.PARCELS, initialValues as IOrder),
        [FITTab.INVOICE]: buildTabPayload(FITTab.INVOICE, initialValues as IOrder),
      });
      setTabInteractionState(createInitialTabInteractionState());
    }, [initialValues]);

    const activeTabDirty = useMemo(() => {
      const snapshot = tabSnapshots[currentTab];
      if (!snapshot) return false;
      if (!tabInteractionState[currentTab]) return false;
      return JSON.stringify(snapshot) !== JSON.stringify(buildTabPayload(currentTab, values));
    }, [currentTab, tabInteractionState, tabSnapshots, values]);

    const markCurrentTabAsInteracted = useCallback(() => {
      setTabInteractionState((prev) =>
        prev[currentTab]
          ? prev
          : {
              ...prev,
              [currentTab]: true,
            }
      );
    }, [currentTab]);

    const handleTabChange = useCallback(
      (tab: FITTab) => {
        if (tab === currentTab) return;
        if (activeTabDirty) {
          setNextTab(tab);
          setShowUnsavedModal(true);
          return;
        }
        setActiveTab?.(tab);
      },
      [activeTabDirty, currentTab, setActiveTab]
    );

    const closeUnsavedModal = useCallback(() => {
      setShowUnsavedModal(false);
      setNextTab(null);
    }, []);

    const confirmTabChange = useCallback(() => {
      const snapshot = tabSnapshots[currentTab];
      if (snapshot) {
        const restoredValues = restoreValuesFromSnapshot(valuesRef.current, snapshot, currentTab);
        void setValues(restoredValues);
      }
      setTabInteractionState((prev) => ({
        ...prev,
        [currentTab]: false,
      }));
      setShowUnsavedModal(false);
      if (nextTab) {
        setActiveTab?.(nextTab);
      }
      setNextTab(null);
    }, [currentTab, nextTab, setActiveTab, setValues, tabSnapshots]);

    useImperativeHandle(
      ref,
      () => ({
        requestTabChange: handleTabChange,
      }),
      [handleTabChange]
    );

    const { isConsigneeEditable, isShipperEditable, canEditPackages } = useMemo(() => {
      const editableFields = getEditableFields(values?.status);
      if (!values?._id) {
        return {
          ...editableFields,
          canEditPackages: true,
          isShipperEditable: true,
          isConsigneeEditable: true,
        };
      }
      return editableFields;
    }, [values?._id, values?.status]);

    const renderTabContent = () => {
      switch (currentTab) {
        case FITTab.ORDER:
          return (
            <div className="flex flex-col gap-4">
              <EditOrderForm
                isFIT
                eligibleCourierRates={eligibleCourierRates}
                isEligibleCourierRatesLoading={isEligibleCourierRatesLoading}
                courierRateErrorMessage={courierRateErrorMessage}
                isCourierRateSelectionReady={isCourierRateSelectionReady}
                isPriceFieldsLocked={isPriceFieldsLocked}
              />
              {(isShipperEditable || isConsigneeEditable) && (
                <div className="flex flex-col gap-6 rounded-2xl border bg-white p-5 shadow-sm xl:flex-row">
                  {isShipperEditable && (
                    <div className="min-w-0 flex-1">
                      <span className="text-sm font-semibold">Shipper/Sender</span>
                      <ManageShipperDetails />
                    </div>
                  )}
                  {isConsigneeEditable && (
                    <div className="min-w-0 flex-1">
                      <span className="text-sm font-semibold">Consignee/Receiver</span>
                      <ManageConsigneeDetails />
                    </div>
                  )}
                </div>
              )}
            </div>
          );

        case FITTab.PARCELS:
          return canEditPackages ? (
            <PackageBulkForm
              fieldName="itemsVendor"
              isEdit={isEdit}
              isPriceFieldsLocked={isPriceFieldsLocked}
            />
          ) : (
            <FitPackageViewForm />
          );

        case FITTab.INVOICE:
          return (
            <div className="flex h-full min-h-0 flex-col gap-4">
              <InvoiceForm />
              {canEditPackages && <ExtraChargesForm isPriceFieldsLocked={isPriceFieldsLocked} />}
            </div>
          );

        default:
          return null;
      }
    };

    return (
      <>
        <div className="flex h-full min-h-0 w-full flex-col gap-5 overflow-auto">
          {showDrawerReceipt && (
            <FITReceiptDetails
              isEdit={isEdit}
              eligibleCourierRates={eligibleCourierRates}
              isEligibleCourierRatesLoading={isEligibleCourierRatesLoading}
              courierRateErrorMessage={courierRateErrorMessage}
              isCourierRateSelectionReady={isCourierRateSelectionReady}
              isMobileView
            />
          )}
          <div
            className={`grid min-h-0 w-full gap-5 ${
              showSideReceipt ? "grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]" : "grid-cols-1"
            }`}
          >
            <div
              className="min-h-0"
              onChangeCapture={markCurrentTabAsInteracted}
              onInputCapture={markCurrentTabAsInteracted}
              onKeyDownCapture={markCurrentTabAsInteracted}
            >
              {renderTabContent()}
            </div>
            {showSideReceipt ? (
              <div className="flex min-h-0 flex-col gap-6">
                <FITReceiptDetails
                  isEdit={isEdit}
                  eligibleCourierRates={eligibleCourierRates}
                  isEligibleCourierRatesLoading={isEligibleCourierRatesLoading}
                  courierRateErrorMessage={courierRateErrorMessage}
                  isCourierRateSelectionReady={isCourierRateSelectionReady}
                />
              </div>
            ) : !showDrawerReceipt ? (
              <div className="flex min-h-0 flex-col gap-6">
                <FITReceiptDetails
                  isEdit={isEdit}
                  eligibleCourierRates={eligibleCourierRates}
                  isEligibleCourierRatesLoading={isEligibleCourierRatesLoading}
                  courierRateErrorMessage={courierRateErrorMessage}
                  isCourierRateSelectionReady={isCourierRateSelectionReady}
                />
              </div>
            ) : null}
          </div>
        </div>

        <Modal
          open={showUnsavedModal}
          title="Unsaved Changes"
          onOk={confirmTabChange}
          onCancel={closeUnsavedModal}
          okButtonProps={{ className: "!bg-blue-600 !text-white hover:!bg-blue-500" }}
        >
          You have unsaved changes. Navigating away will discard them.
        </Modal>
      </>
    );
  }
);

FITEditContainer.displayName = "FITEditContainer";

export default FITEditContainer;
