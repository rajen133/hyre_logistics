import React, { useContext, useEffect, useMemo, useState } from "react";
import { MyFormSubmitButton, PageTemplate, MyInput } from "components";
import { PageLinks } from "constant";
import { useQueryParams } from "hooks";
import { Form, Formik } from "formik";
import { UserFormik, mapAdminUserToForm } from "../helpers";
import { useLocation, useNavigate } from "react-router-dom";
import { RoleContext, UserContext } from "../context";
import { ISelectOption, UserType } from "interfaces";

function EditUserForm() {
  const { editId } = useQueryParams();
  const navigate = useNavigate();
  const location = useLocation();
  const routeUser = (location.state as { user?: any } | null)?.user;
  const { editHandler, details, getDetailsHandler } = useContext(UserContext);
  const { getListHandler: getRoleListHandler, lists: roleLists } = useContext(RoleContext);
  const [roleOptions, setRoleOptions] = useState<ISelectOption[]>([]);

  useEffect(() => {
    (async () => {
      if (editId) {
        await getDetailsHandler(editId);
      }
    })();
  }, [editId]);

  useEffect(() => {
    (async () => {
      await getRoleListHandler?.({
        havePagination: true,
        page: 1,
        pageSize: 100,
        userType: UserType.HYRE,
      } as any);
    })();
  }, []);

  useEffect(() => {
    const options =
      roleLists?.docs?.map((role) => ({
        label: role?.name,
        value: role?._id,
      })) || [];
    setRoleOptions(options);
  }, [roleLists?.docs]);

  const onSubmit = async (values: any) => {
    await editHandler(
      {
        ...values,
        userType: UserType.HYRE,
      },
      {
        onSuccess: async () => {
          navigate(PageLinks.setup.users);
        },
      }
    );
  };
  const initialValues = useMemo(() => {
    const mappedValues = editId ? mapAdminUserToForm(routeUser || details) : {};
    const nextValues = UserFormik.initialValue(mappedValues);
    const hasResolvedRole = roleOptions.some((option) => option.value === nextValues.role);

    return {
      ...nextValues,
      role: hasResolvedRole ? nextValues.role : "",
    };
  }, [details, editId, roleOptions, routeUser]);

  return (
    <PageTemplate backLink={PageLinks.setup.users} title={editId ? "Edit User" : "Create User"}>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={UserFormik.validationSchema}
        onSubmit={onSubmit}
      >
        <Form className={"flex flex-col gap-5"}>
          <div className={"flex flex-col gap-10"}>
            <div className={"grid grid-cols-2 gap-5"}>
              <MyInput
                name={"name.first"}
                label={"First Name"}
                placeholder={"Eg: Hyre"}
                isRequired
              />
              <MyInput name={"name.last"} label={"Last Name"} placeholder={"Eg: last"} isRequired />
              <MyInput
                name={"email"}
                label={"Email"}
                placeholder={"Eg: admin@hyre.com.np"}
                isRequired
              />
              <MyInput
                name={"role"}
                label={"Role"}
                inputType={"select"}
                options={roleOptions}
                placeholder={"Select role"}
                isRequired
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
