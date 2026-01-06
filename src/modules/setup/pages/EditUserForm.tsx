import React, { useContext, useEffect } from "react";
import { MyFormSubmitButton, PageTemplate, MyInput } from "components";
import { PageLinks } from "constant";
import { useQueryParams } from "hooks";
import { Form, Formik, useFormikContext } from "formik";
import { UserFormik, mapAdminUserToForm } from "../helpers";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context";
import { useAppContext } from "context";
import { IAdminUser, IUserFormValues } from "interfaces";
function EditUserForm() {
  const { editId } = useQueryParams();
  const navigate = useNavigate();
  const { editHandler, details, getDetailsHandler } = useContext(UserContext);
  const { userDetails } = useAppContext();
  const adminRoleId = userDetails?.role?._id;
  console.log(details);
  // console.log(userDetails);
  // console.log(editId);

  useEffect(() => {
    (async () => {
      if (editId) {
        await getDetailsHandler(editId);
      }
    })();
  }, [editId, getDetailsHandler]);

  const onSubmit = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        navigate(PageLinks.setup.users);
      },
    });
  };

  // Set Admin role
  function SetAdminRole({ adminRoleId }: { adminRoleId?: string }) {
    const { values, setFieldValue } = useFormikContext<IUserFormValues>();

    useEffect(() => {
      if (!values.role && adminRoleId) {
        setFieldValue("role", adminRoleId);
      }
    }, [adminRoleId, values.role, setFieldValue]);

    return null;
  }

  return (
    <PageTemplate
      backLink={PageLinks.setup.users}
      title={editId ? "Edit User" : "Create User"}
    >
      <Formik
        enableReinitialize
        initialValues={UserFormik.initialValue(
          editId ? mapAdminUserToForm(details) : {},
        )}
        validationSchema={UserFormik.validationSchema}
        onSubmit={onSubmit}
      >
        <Form className={"flex flex-col gap-5"}>
          <SetAdminRole adminRoleId={adminRoleId} />
          <div className={"flex flex-col gap-10"}>
            <div className={"grid grid-cols-2 gap-5"}>
              <MyInput
                name={"name.first"}
                label={"First Name"}
                placeholder={"Eg: Hyre"}
                isRequired
              />
              <MyInput
                name={"name.last"}
                label={"Last Name"}
                placeholder={"Eg: last"}
                isRequired
              />
              <MyInput
                name={"email"}
                label={"Email"}
                placeholder={"Eg: admin@hyre.com.np"}
                isRequired
              />
              <MyInput
                name={"role"}
                label={"Role"}
                value={details?.role?.name || "Admin"}
                isRequired
                disabled
              />
            </div>
          </div>
          <MyFormSubmitButton />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditUserForm;
