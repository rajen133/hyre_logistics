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
import { FITTabProps, IOrder } from "interfaces";
import { getEditableFields, buildTabPayload } from "../helpers";
import { FITTab } from "constant";
import EditOrderForm from "./EditOrderForm";
import { MyButton } from "components";
import FitPackageViewForm from "./FitPackageViewForm";

export interface FITEditContainerRef {
  requestTabChange: (tab: FITTab) => void;
}

interface FITEditContainerProps extends FITTabProps {
  onConfirm?: () => void;
  lastSavedTab?: FITTab | null;
}

type TabSnapshot = ReturnType<typeof buildTabPayload>;
type TabSnapshots = Record<FITTab, TabSnapshot | null>;

const createInitialTabSnapshots = (): TabSnapshots => ({
  [FITTab.ORDER]: null,
  [FITTab.PARCELS]: null,
  [FITTab.INVOICE]: null,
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
  ({ activeTab, setActiveTab, isEdit, onConfirm, lastSavedTab }, ref) => {
    const { values, setValues } = useFormikContext<IOrder>();
    const currentTab = activeTab || FITTab.ORDER;
    const valuesRef = useRef(values);

    const [tabSnapshots, setTabSnapshots] = useState<TabSnapshots>(createInitialTabSnapshots);

    const [nextTab, setNextTab] = useState<FITTab | null>(null);
    const [showUnsavedModal, setShowUnsavedModal] = useState(false);

    useEffect(() => {
      valuesRef.current = values;
    }, [values]);

    useEffect(() => {
      setTabSnapshots((prev) => ({
        ...prev,
        [currentTab]: buildTabPayload(currentTab, valuesRef.current),
      }));
    }, [currentTab]);

    const activeTabDirty = useMemo(() => {
      const snapshot = tabSnapshots[currentTab];
      if (!snapshot) return false;
      return JSON.stringify(snapshot) !== JSON.stringify(buildTabPayload(currentTab, values));
    }, [currentTab, tabSnapshots, values]);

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
              <EditOrderForm isFIT />
              {(isShipperEditable || isConsigneeEditable) && (
                <div className="bg-white p-5 rounded-2xl shadow-sm border flex gap-6">
                  {isShipperEditable && (
                    <div className="flex-1">
                      <span className="text-sm font-semibold">Shipper/Sender</span>
                      <ManageShipperDetails />
                    </div>
                  )}
                  {isConsigneeEditable && (
                    <div className="flex-1">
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
            <PackageBulkForm fieldName="itemsVendor" isEdit={isEdit} />
          ) : (
            <FitPackageViewForm />
          );

        case FITTab.INVOICE:
          return (
            <div className="flex h-full min-h-0 flex-col gap-4">
              <InvoiceForm />
              {canEditPackages && <ExtraChargesForm />}
            </div>
          );

        default:
          return null;
      }
    };

    return (
      <>
        <div className="grid h-full min-h-0 w-full grid-cols-3 gap-5 overflow-auto">
          <div className="col-span-2 min-h-0">{renderTabContent()}</div>
          <div className="flex min-h-0 flex-col gap-6">
            <FITReceiptDetails isEdit={isEdit} />
            {lastSavedTab === currentTab && onConfirm && (
              <MyButton block className="rounded-full" name="Confirm" onClick={onConfirm} />
            )}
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
