import React, { useEffect, useState } from "react";
import { Modal } from "antd";
import {
  FITReceiptDetails,
  InvoiceForm,
  ManageConsigneeDetails,
  ManageShipperDetails,
  SourceDestinationCountryForm,
  PackageBulkForm,
  ExtraChargesForm,
  OrderForm,
} from "./Forms";

import { useFormikContext } from "formik";
import { FITTabProps, IOrder } from "interfaces";
import { getEditableFields } from "../helpers";
import { FITTab } from "constant";

function FITEditContainer({
  activeTab,
  setActiveTab,
  registerTabSubmit,
  isEdit,
  registerTabChange,
}: FITTabProps) {
  const { errors, values, submitForm, dirty } = useFormikContext<IOrder>();
  const [nextTab, setNextTab] = useState<FITTab | null>(null);
  const [showUnsavedModal, setShowUnsavedModal] = useState(false);
  const isConsigneeValid = !errors?.consignee;
  const isShipperValid = !errors?.shipper;

  let { isConsigneeEditable, isShipperEditable, canEditPackages } = getEditableFields(
    values?.status
  );
  if (!values?._id) {
    canEditPackages = true;
    isShipperEditable = true;
    isConsigneeEditable = true;
  }

  const handleTabChange = (tab: FITTab) => {
    if (dirty) {
      setNextTab(tab);
      setShowUnsavedModal(true);
    } else {
      setActiveTab(tab);
    }
  };

  const confirmTabChange = () => {
    setShowUnsavedModal(false);
    if (nextTab) setActiveTab(nextTab);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case FITTab.ORDER:
        return <OrderForm />;
      case FITTab.PARCELS:
        return canEditPackages ? (
          <PackageBulkForm fieldName={"itemsVendor"} isEdit={isEdit} />
        ) : null;
      case FITTab.INVOICE:
        return (
          <>
            <InvoiceForm />
            {canEditPackages && <ExtraChargesForm />}
          </>
        );

      case FITTab.SOURCE_COUNTRY:
        return (
          <>
            {isShipperEditable && <SourceDestinationCountryForm />}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {isShipperEditable && <ManageShipperDetails />}
              {isConsigneeEditable && <ManageConsigneeDetails />}
            </div>
          </>
        );

      default:
        return null;
    }
  };

  useEffect(() => {
    if (!registerTabSubmit) return;
    registerTabSubmit(FITTab.ORDER, submitForm);
    registerTabSubmit(FITTab.PARCELS, submitForm);
    registerTabSubmit(FITTab.INVOICE, submitForm);
    registerTabSubmit(FITTab.SOURCE_COUNTRY, submitForm);
  }, [submitForm, registerTabSubmit]);

  useEffect(() => {
    if (!registerTabChange) return;
    registerTabChange(handleTabChange);
  }, [handleTabChange]);

  return (
    <>
      <div className={"grid grid-cols-3 gap-5 h-full w-full overflow-scroll "}>
        <div className={"col-span-2 flex flex-col gap-3 w-full h-full  overflow-scroll"}>
          {renderTabContent()}
        </div>

        <div className="flex flex-col gap-3 h-full overflow-scroll">
          <FITReceiptDetails isEdit={isEdit} />

          <div className="flex flex-col">
            {[!isShipperValid && "Shipper is required", !isConsigneeValid && "Receiver is required"]
              ?.filter((e) => e)
              ?.map((e, key) => (
                <span key={key} className={"text-red-500 text-xs"}>
                  * {e}
                </span>
              ))}
          </div>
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
