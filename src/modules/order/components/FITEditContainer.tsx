import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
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

export interface FITEditContainerRef {
  requestTabChange: (tab: FITTab) => void;
}

interface FITEditContainerProps extends FITTabProps {
  onConfirm?: () => void;
  lastSavedTab?: FITTab | null;
}

const FITEditContainer = forwardRef<FITEditContainerRef, FITEditContainerProps>(
  ({ activeTab, setActiveTab, isEdit, onConfirm, lastSavedTab }, ref) => {
    const { values, setValues } = useFormikContext<IOrder>();

    const [tabSnapshots, setTabSnapshots] = useState<Record<FITTab, any>>({
      [FITTab.ORDER]: null,
      [FITTab.PARCELS]: null,
      [FITTab.INVOICE]: null,
    });

    const [nextTab, setNextTab] = useState<FITTab | null>(null);
    const [showUnsavedModal, setShowUnsavedModal] = useState(false);

    // Save clean snapshot when tab opens
    useEffect(() => {
      setTabSnapshots((prev) => ({
        ...prev,
        [activeTab]: buildTabPayload(activeTab, values),
      }));
    }, [activeTab]);

    const isTabDirty = (tab: FITTab) => {
      const snapshot = tabSnapshots[tab];
      if (!snapshot) return false;
      return JSON.stringify(snapshot) !== JSON.stringify(buildTabPayload(tab, values));
    };

    const handleTabChange = (tab: FITTab) => {
      if (isTabDirty(activeTab)) {
        setNextTab(tab);
        setShowUnsavedModal(true);
      } else {
        setActiveTab(tab);
      }
    };

    const confirmTabChange = () => {
      const snapshot = tabSnapshots[activeTab];
      if (snapshot) {
        setValues((prev) => ({
          ...prev,
          ...snapshot,
        }));
      }
      setShowUnsavedModal(false);
      if (nextTab) setActiveTab(nextTab);
    };

    // expose handleTabChange for parent
    useImperativeHandle(ref, () => ({
      requestTabChange: handleTabChange,
    }));

    let { isConsigneeEditable, isShipperEditable, canEditPackages } = getEditableFields(
      values?.status
    );

    if (!values?._id) {
      canEditPackages = true;
      isShipperEditable = true;
      isConsigneeEditable = true;
    }

    const renderTabContent = () => {
      switch (activeTab) {
        case FITTab.ORDER:
          return (
            <div className="flex flex-col gap-4">
              <EditOrderForm />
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
          ) : null;

        case FITTab.INVOICE:
          return (
            <div className="flex flex-col gap-4">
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
        <div className="grid grid-cols-3 gap-5 h-full w-full overflow-scroll">
          <div className="col-span-2">{renderTabContent()}</div>
          <div className="flex flex-col gap-6">
            <FITReceiptDetails isEdit={isEdit} />
            {lastSavedTab === activeTab && onConfirm && (
              <MyButton block className="rounded-full" name="Confirm" onClick={onConfirm} />
            )}
          </div>
        </div>

        <Modal
          open={showUnsavedModal}
          title="Unsaved Changes"
          onOk={confirmTabChange}
          onCancel={() => setShowUnsavedModal(false)}
          okButtonProps={{ className: "!bg-blue-600 !text-white hover:!bg-blue-500" }}
        >
          You have unsaved changes. Navigating away will discard them.
        </Modal>
      </>
    );
  }
);

export default FITEditContainer;
