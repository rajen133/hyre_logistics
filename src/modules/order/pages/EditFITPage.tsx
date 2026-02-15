import React, { useContext, useEffect, useMemo, useState, useRef } from "react";
import { Tabs } from "antd";
import { PageTemplate, MyButton, MySegmented } from "components";
import { PageLinks, FITTab } from "constant";
import { Form, Formik } from "formik";
import { FITFormik } from "../helpers";

import { FITEditContainer, FITOrderPage } from "../components";
import { IOrder, ParamsNames, UserType } from "interfaces";
import { useQueryParams, useAuthorization } from "hooks";
import { useParams } from "react-router-dom";
import { useAppContext, OrderContext } from "context";

export const initialTabState: Record<FITTab, any> = {
  [FITTab.ORDER]: null,
  [FITTab.PARCELS]: null,
  [FITTab.INVOICE]: null,
};

function EditFITPage() {
  const { createFITOrderHandler, getDetailsHandler, details, editHandler } =
    useContext(OrderContext);
  const { goToActivityDetails, getActivityPageLink } = useQueryParams();
  const { currentRole } = useAuthorization();
  const isUser = useMemo(() => currentRole === UserType.USER, [currentRole]);
  const [activeTab, setActiveTab] = React.useState<FITTab>(FITTab.ORDER);
  const formikRef = useRef<any>(null);
  const tabChangeRef = useRef<(tab: FITTab) => void>();
  const tabSnapshotsRef = useRef<Record<FITTab, any>>({ ...initialTabState });

  const formikSnapshotRef = useRef<Record<FITTab, any>>({
    ...initialTabState,
  });

  const params = useParams<ParamsNames>();
  const ID = params?.ID;
  const isEdit = !!ID;

  const {
    handler: { setLoading },
  } = useAppContext();

  // Tabs submit registry
  const tabSubmitRef = useRef<Record<FITTab, (() => void) | null>>({
    ...initialTabState,
  });

  // Register functions passed to tabs
  const registerTabSubmit = (tab: FITTab, fn: () => void) => {
    tabSubmitRef.current[tab] = fn;
  };

  const registerTabChange = (fn: (tab: FITTab) => void) => {
    tabChangeRef.current = fn;
  };

  const saveFormikSnapshot = (tab: FITTab, values: IOrder) => {
    formikSnapshotRef.current[tab] = structuredClone(values);
  };

  const onSubmit = async (values: Partial<IOrder>) => {
    try {
      if (!values?._id) {
        await createFITOrderHandler(values, {
          onSuccess: async (res) => {
            goToActivityDetails(res?._id);
          },
        });
      }
    } catch (err) {}
  };
  useEffect(() => {
    (async () => {
      if (!ID) return;
      setLoading(true);
      await getDetailsHandler(ID);
      setLoading(false);
    })();
  }, [ID]);

  const normalizeOrderForFormik = (order: any): IOrder => ({
    ...order,
    deliveryType:
      typeof order.deliveryType === "string" ? order.deliveryType : order.deliveryType?._id ?? "",

    // itemsVendor commodities → string[]
    itemsVendor:
      order.itemsVendor?.map((item: any) => ({
        ...item,
        commodity: Array.isArray(item.commodity)
          ? item.commodity.map((c: any) => (typeof c === "string" ? c : c?._id))
          : [],
      })) ?? [],

    itemsCustomer:
      order.itemsCustomer?.map((item: any) => ({
        ...item,
        commodity: Array.isArray(item.commodity)
          ? item.commodity.map((c: any) => (typeof c === "string" ? c : c?._id))
          : [],
      })) ?? [],
  });

  useEffect(() => {
    if (!details || !formikRef.current) return;

    const normalized = normalizeOrderForFormik(details);

    Object.values(FITTab).forEach((tab) => {
      formikSnapshotRef.current[tab] = structuredClone(normalized);
      // tabSnapshotsRef.current[tab] = structuredClone(buildTabPayload(tab, normalized));
    });

    formikRef.current.resetForm({ values: normalized });
  }, [details]);

  const fitTabs: { key: FITTab; label: string }[] = [
    { key: FITTab.ORDER, label: "Order Details" },
    { key: FITTab.PARCELS, label: "Parcels" },
    { key: FITTab.INVOICE, label: "Invoice" },
  ];

  return (
    <PageTemplate
      transparentPage
      backLink={isEdit ? getActivityPageLink(ID) : PageLinks.dashboard.list}
      title={isEdit ? "Edit Order" : "Create FIT"}
      titleExtra={
        isEdit &&
        !isUser && (
          <>
            <Tabs
              activeKey={activeTab}
              onChange={(key) => {
                setActiveTab(key as FITTab);
                tabChangeRef.current?.(key as FITTab);
              }}
              items={fitTabs.map((tab) => ({
                key: tab.key,
                label: tab.label,
              }))}
            />
            {/* <MySegmented<FITTab>
              activeTab={activeTab}
              setActiveTab={(value) => {
                tabChangeRef.current?.(value as FITTab);
              }}
              tabs={fitTabs}
            /> */}
          </>
        )
      }
      titleRightChildren={
        isEdit && (
          <div className="flex items-center gap-4 ml-auto pr-8">
            <MyButton
              className="rounded-md  min-w-[90px]font-semibold !border-gray-400"
              name="Cancel"
              htmlType="button"
              variant="outlined"
              onClick={() => {
                const snapshot = formikSnapshotRef.current[activeTab];
                if (snapshot) {
                  formikRef.current?.resetForm({ values: snapshot });
                }
              }}
            />
            <MyButton
              className="rounded-md  min-w-[90px]"
              name="Save"
              onClick={async () => {
                if (!isEdit) return;

                if (isEdit) {
                  tabSubmitRef.current[activeTab]?.();
                }
              }}
            />
          </div>
        )
      }
    >
      {(!isEdit || details) && (
        <Formik
          enableReinitialize
          initialValues={FITFormik.initialValues(isEdit && details)}
          validationSchema={FITFormik.validationSchema}
          onSubmit={onSubmit}
          innerRef={formikRef}
        >
          <Form className={"flex flex-col gap-5 h-full w-full "}>
            {isEdit ? (
              <FITEditContainer
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                registerTabSubmit={registerTabSubmit}
                registerTabChange={registerTabChange}
                saveFormikSnapshot={saveFormikSnapshot}
                tabSnapshotsRef={tabSnapshotsRef}
                isEdit={isEdit}
              />
            ) : (
              <FITOrderPage />
            )}
          </Form>
        </Formik>
      )}
    </PageTemplate>
  );
}

export default EditFITPage;
