import React, { createContext, useContext, useRef, useState, useCallback } from "react";
import { FITTab } from "constant";
import { buildTabPayload } from "../helpers";
import { FormikProps } from "formik";
import { IOrder } from "interfaces";

interface IFITTabContext {
  activeTab: FITTab;
  requestTabChange(tab: FITTab): void;
  submitCurrentTab(): void;
  registerSubmit(tab: FITTab, fn: () => void): void;
  showUnsaved: boolean;
  confirmTabChange(): void;
}
interface FITTabProviderProps {
  children: React.ReactNode;
  formik: FormikProps<IOrder>;
}

const FITTabContext = createContext<IFITTabContext | null>(null);

export function FITTabProvider({ children, formik }: FITTabProviderProps) {
  const [activeTab, setActiveTab] = useState<FITTab>(FITTab.ORDER);

  const submitRef = useRef<Record<FITTab, (() => void) | null>>({
    [FITTab.ORDER]: null,
    [FITTab.PARCELS]: null,
    [FITTab.INVOICE]: null,
  });

  const snapshotRef = useRef<Record<FITTab, any>>({
    [FITTab.ORDER]: null,
    [FITTab.PARCELS]: null,
    [FITTab.INVOICE]: null,
  });

  const [nextTab, setNextTab] = useState<FITTab | null>(null);
  const [showUnsaved, setShowUnsaved] = useState(false);

  const saveSnapshot = (tab: FITTab) => {
    snapshotRef.current[tab] = buildTabPayload(tab, formik.values);
  };

  const isDirty = (tab: FITTab) => {
    const snap = snapshotRef.current[tab];
    if (!snap) return false;
    return JSON.stringify(snap) !== JSON.stringify(buildTabPayload(tab, formik.values));
  };

  const requestTabChange = useCallback(
    (tab: FITTab) => {
      if (isDirty(activeTab)) {
        setNextTab(tab);
        setShowUnsaved(true);
      } else {
        setActiveTab(tab);
      }
    },
    [activeTab, formik.values]
  );

  const confirmTabChange = () => {
    const snap = snapshotRef.current[activeTab];
    if (snap) {
      formik.setValues((prev) => ({ ...prev, ...snap }));
    }
    setShowUnsaved(false);
    if (nextTab) setActiveTab(nextTab);
  };

  const registerSubmit = (tab: FITTab, fn: () => void) => {
    submitRef.current[tab] = fn;
  };

  const submitCurrentTab = () => {
    submitRef.current[activeTab]?.();
  };

  return (
    <FITTabContext.Provider
      value={{
        activeTab,
        requestTabChange,
        submitCurrentTab,
        registerSubmit,
        showUnsaved,
        confirmTabChange,
      }}
    >
      {children}
    </FITTabContext.Provider>
  );
}

export const useFITTab = () => {
  const context = useContext(FITTabContext);
  if (!context) throw new Error("useFITTab must be used inside FITTabProvider");
  return context;
};
