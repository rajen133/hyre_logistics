import React, { useEffect, useRef, useState, useCallback, useContext } from "react";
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
import { OrderContext } from "context";

function FITEditContainer({
  activeTab,
  setActiveTab,
  registerTabSubmit,
  registerTabChange,
  saveFormikSnapshot,
  tabSnapshotsRef,
  isEdit,
}: FITTabProps) {
  const { values, errors, validateForm, setTouched, setValues, submitForm } =
    useFormikContext<IOrder>();

  const { editHandler } = useContext(OrderContext);
  const formikRef = useRef<any>(null);

  const saveSnapshot = (tab: FITTab) => {
    tabSnapshotsRef.current[tab] = buildTabPayload(tab, values);
  };

  const isTabDirty = (tab: FITTab) => {
    const snapshot = tabSnapshotsRef.current[tab];
    if (!snapshot) return false;
    return JSON.stringify(snapshot) !== JSON.stringify(buildTabPayload(tab, values));
  };

  /* UNSAVED TAB CHANGE GUARD */

  const [nextTab, setNextTab] = useState<FITTab | null>(null);
  const [showUnsavedModal, setShowUnsavedModal] = useState(false);

  const handleTabChange = useCallback(
    (tab: FITTab) => {
      if (isTabDirty(activeTab)) {
        setNextTab(tab);
        setShowUnsavedModal(true);
      } else {
        setActiveTab(tab);
      }
    },
    [activeTab, values]
  );

  const confirmTabChange = () => {
    const snapshot = tabSnapshotsRef.current[activeTab];
    if (snapshot) {
      setValues((prev) => ({
        ...prev,
        ...snapshot,
      }));
    }
    setShowUnsavedModal(false);
    if (nextTab) setActiveTab(nextTab);
  };

  useEffect(() => {
    if (!registerTabSubmit || !isEdit) return;

    // ---------- ORDER ----------
    registerTabSubmit(FITTab.ORDER, async () => {
      const errs = await validateForm();

      if (errs?.shipper || errs?.consignee) {
        setTouched({
          shipper: { name: true, phone: true, address: true },
          consignee: { name: true, phone: true, address: { street: true, city: true } },
        });
        return;
      }

      await editHandler(buildTabPayload(FITTab.ORDER, values));
      // saveFormikSnapshot(FITTab.ORDER, values);
      saveSnapshot(FITTab.ORDER);
    });

    // ---------- PARCELS ----------
    registerTabSubmit(FITTab.PARCELS, async () => {
      const errs = await validateForm();
      if (errs?.itemsVendor) {
        setTouched({
          itemsVendor: values.itemsVendor?.map(() => ({
            description: true,
            commodity: [{}],
            weight: true,
          })),
        });
        return;
      }
      await editHandler(buildTabPayload(FITTab.PARCELS, values));
      // saveFormikSnapshot(FITTab.PARCELS, updatedData);
      saveSnapshot(FITTab.PARCELS);
    });

    // ---------- INVOICE ----------
    registerTabSubmit(FITTab.INVOICE, async () => {
      const errs = await validateForm();
      if (errs?.invoice || errs?.charges) {
        setTouched({ invoice: {} });
        return;
      }
      await editHandler(buildTabPayload(FITTab.INVOICE, values));
      // saveFormikSnapshot(FITTab.INVOICE, updatedData);
      saveSnapshot(FITTab.INVOICE);
    });
  }, [values, isEdit, saveFormikSnapshot]);

  /* TAB CHANGE REGISTRATION             */

  useEffect(() => {
    if (!registerTabChange) return;
    registerTabChange(handleTabChange);
  }, [handleTabChange]);

  /* EDITABILITY LOGIC                  */

  let { isConsigneeEditable, isShipperEditable, canEditPackages } = getEditableFields(
    values?.status
  );

  if (!values?._id) {
    canEditPackages = true;
    isShipperEditable = true;
    isConsigneeEditable = true;
  }

  const isConsigneeValid = !errors?.consignee;
  const isShipperValid = !errors?.shipper;

  /* TAB CONTENT */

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

            <div className="px-1">
              {!isShipperValid && (
                <span className="text-red-500 text-xs">* Shipper is required</span>
              )}
              {!isConsigneeValid && (
                <span className="text-red-500 text-xs">* Receiver is required</span>
              )}
            </div>
          </div>
        );

      case FITTab.PARCELS:
        return canEditPackages ? <PackageBulkForm fieldName="itemsVendor" isEdit={isEdit} /> : null;

      case FITTab.INVOICE:
        return (
          <>
            <InvoiceForm />
            {canEditPackages && <ExtraChargesForm />}
          </>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <div className="grid grid-cols-3 gap-5 h-full w-full overflow-scroll">
        <div className="col-span-2 h-full overflow-scroll">{renderTabContent()}</div>

        <div className="flex flex-col gap-3 h-full overflow-scroll">
          <FITReceiptDetails isEdit={isEdit} />
        </div>
      </div>

      <Modal
        open={showUnsavedModal}
        title="Unsaved Changes"
        onOk={confirmTabChange}
        onCancel={() => setShowUnsavedModal(false)}
      >
        You have unsaved changes. Navigating away will discard them. Do you want to continue?
      </Modal>
    </>
  );
}

export default FITEditContainer;
