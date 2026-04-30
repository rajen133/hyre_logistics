import React, { useContext, useEffect, useMemo, useState, useRef } from "react";
import { PageTemplate, MyButton, MySegmented } from "components";
import { PageLinks, FITTab } from "constant";
import { Form, Formik } from "formik";
import { buildTabPayload, FITFormik, normalizeFitItemsPayload } from "../helpers";
import { FITEditContainer } from "../components";
import { IOrder, ParamsNames, UserType } from "interfaces";
import { useQueryParams, useAuthorization } from "hooks";
import { useParams } from "react-router-dom";
import { useAppContext, OrderContext } from "context";
import { FITEditContainerRef } from "../components/FITEditContainer";
import FitOrderForm from "../components/FITOrderForm";

function EditFITPage() {
  const { createFITOrderHandler, editHandler, getDetailsHandler, details } =
    useContext(OrderContext);

  const { goToActivityDetails, getActivityPageLink } = useQueryParams();
  const { currentRole } = useAuthorization();
  const isUser = useMemo(() => currentRole === UserType.USER, [currentRole]);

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

  const fitTabs = [
    { key: FITTab.ORDER, label: "Order Details" },
    { key: FITTab.PARCELS, label: "Parcels" },
    { key: FITTab.INVOICE, label: "Invoice" },
  ];

  const onTabChange = (tab: FITTab) => {
    handleTabChangeRef.current?.requestTabChange(tab);
  };

  return (
    <PageTemplate
      transparentPage
      backLink={isEdit ? getActivityPageLink(ID) : PageLinks.dashboard.list}
      title={isEdit ? "Edit Order" : "Create FIT"}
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
      titleRightChildren={
        isEdit &&
        lastSavedTab !== activeTab && (
          <div className="flex items-center gap-4 ml-auto pr-8">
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
