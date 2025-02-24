import React, { useContext, useEffect } from "react";

import { Form, Formik, FormikBag } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { ParamsStringEnum, RoleTypeEnum } from "interfaces";
import { FormSubmitButtonsComponent } from "components";

import { ProductRequestContext } from "../context";
import { EditProductRequestForm } from "../components";
import { ProductRequestFormik } from "../helpers";
import { useAuthorizationHook } from "hooks";
import { AppContext } from "context";

function EditProductRequestPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const { checkRoleType } = useAuthorizationHook();
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const isAdmin = checkRoleType(RoleTypeEnum.ADMIN);

  const isEdit = params.id;

  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(ProductRequestContext);

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);

  const submitHandler = async (values: any, actions?: FormikBag<any, any>) => {
    editDetailsHandler(values, actions, {
      onSuccess(payload) {
        navigate(PageLinks.inventoryProductRequest.list);
      },
    });
  };

  return (
    <PageTemplate
      title={isEdit ? "Edit Product Request" : "Create Product Request"}
      breadcrumb={[
        {
          name: "Inventory",
        },
      ]}
      haveBackPath={{
        path: PageLinks.inventoryProductRequest.list,
        name: "Back",
      }}
    >
      <div className={"flex flex-col gap-5"}>
        <Formik
          enableReinitialize
          initialValues={ProductRequestFormik.initialValues(
            isEdit
              ? details
              : {
                  user_id: !isAdmin ? profileDetails?.id : "",
                },
          )}
          validationSchema={ProductRequestFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 w-full"}>
            <EditProductRequestForm />
            <FormSubmitButtonsComponent />
          </Form>
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default EditProductRequestPage;
