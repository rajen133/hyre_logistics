import React, { useContext, useEffect, useMemo, useState, useRef } from "react";
import { PageTemplate, MyButton, MySegmented } from "components";
import { PageLinks, FITTab } from "constant";
import { Form, Formik } from "formik";
import { buildTabPayload, FITFormik } from "../helpers";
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

  const {
    handler: { setLoading },
  } = useAppContext();

  const onSubmit = async (values: IOrder) => {
    try {
      if (!isEdit) {
        await createFITOrderHandler(values, {
          onSuccess: async (res) => {
            goToActivityDetails(res?._id);
          },
        });
      } else {
        await editHandler(buildTabPayload(activeTab, values), {
          onSuccess: async () => {
            // goToActivityDetails(values?._id);
            await getDetailsHandler(values?._id);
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
            setActiveTab={(value) => onTabChange(value as FITTab)}
            tabs={fitTabs}
          />
        )
      }
      titleRightChildren={
        isEdit && (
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
