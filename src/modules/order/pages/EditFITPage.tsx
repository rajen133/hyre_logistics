import React, { useContext, useEffect, useMemo, useState, useRef } from "react";
import { PageTemplate, MyButton, MySegmented } from "components";
import { PageLinks, FITTab } from "constant";
import { Form, Formik } from "formik";
import { FITFormik } from "../helpers";

import { FITEditContainer, FITOrderPage } from "../components";
import { IOrder, ParamsNames, UserType } from "interfaces";
import { useQueryParams, useAuthorization } from "hooks";
import { useParams } from "react-router-dom";
import { useAppContext, OrderContext } from "context";

function EditFITPage() {
  const { createFITOrderHandler, getDetailsHandler, details, editHandler } =
    useContext(OrderContext);
  const { goToActivityDetails, getActivityPageLink } = useQueryParams();
  const { currentRole } = useAuthorization();
  const isUser = useMemo(() => currentRole === UserType.USER, [currentRole]);
  const [activeTab, setActiveTab] = React.useState<FITTab>(FITTab.ORDER);
  const formikRef = useRef<any>(null);
  const tabChangeRef = useRef<(tab: FITTab) => void>();

  const params = useParams<ParamsNames>();
  const ID = params?.ID;
  const isEdit = !!ID;

  const {
    handler: { setLoading },
  } = useAppContext();

  // Tabs submit registry
  const tabSubmitRef = useRef<Record<FITTab, (() => void) | null>>({
    [FITTab.ORDER]: null,
    [FITTab.PARCELS]: null,
    [FITTab.INVOICE]: null,
    [FITTab.SOURCE_COUNTRY]: null,
  });

  // Register functions passed to tabs
  const registerTabSubmit = (tab: FITTab, fn: () => void) => {
    tabSubmitRef.current[tab] = fn;
  };

  const registerTabChange = (fn: (tab: FITTab) => void) => {
    tabChangeRef.current = fn;
  };

  const onSubmit = async (values: Partial<IOrder>) => {
    try {
      if (values?._id) {
        await editHandler(values, {
          onSuccess: async (res) => {
            goToActivityDetails(res?._id);
          },
        });
      } else {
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

  const fitTabs: { key: FITTab; label: string }[] = [
    { key: FITTab.ORDER, label: "Order Details" },
    { key: FITTab.PARCELS, label: "Parcels" },
    { key: FITTab.INVOICE, label: "Invoice" },
    { key: FITTab.SOURCE_COUNTRY, label: "Source Country" },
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
            <MySegmented<FITTab>
              activeTab={activeTab}
              setActiveTab={(value) => {
                tabChangeRef.current?.(value as FITTab);
              }}
              tabs={fitTabs}
            />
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
                formikRef.current?.resetForm();
              }}
            />
            <MyButton
              className="rounded-md  min-w-[90px]"
              name="Save"
              onClick={() => {
                if (isEdit) {
                  tabSubmitRef.current[activeTab]?.();
                }
              }}
            />
          </div>
        )
      }
    >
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
              isEdit={isEdit}
            />
          ) : (
            <FITOrderPage />
          )}
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditFITPage;
