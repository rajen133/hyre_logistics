import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { AccessComponent, MyFormSubmitButton, PageTemplate, MyInput } from "components";
import { PageLinks } from "constant";
import { useAuthorization, useQueryParams } from "hooks";
import { Form, Formik } from "formik";
import { UserFormik, mapAdminUserToForm } from "../helpers";
import { useLocation, useNavigate } from "react-router-dom";
import { RoleContext, UserContext } from "../context";
import { AccessPolicyEnum, ISelectOption, QueryNames, UserType } from "interfaces";

function EditUserForm() {
  const { editId } = useQueryParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { currentRole, currentVendorId, isVendor, canAccessRequirement } = useAuthorization();
  const routeUser = (location.state as { user?: any } | null)?.user;
  const { editHandler, details, getDetailsHandler } = useContext(UserContext);
  const { getListHandler: getRoleListHandler, lists: roleLists } = useContext(RoleContext);
  const [roleOptions, setRoleOptions] = useState<ISelectOption[]>([]);
  const workspaceID =
    new URLSearchParams(location.search).get(QueryNames.WORKSPACE_ID) ||
    routeUser?.workspaceID ||
    routeUser?._id;
  const canReadRoles = canAccessRequirement(AccessPolicyEnum.READ_ROLES);
  const roleFetchKey = [currentRole || UserType.HYRE, isVendor ? currentVendorId || "" : ""].join(
    ":"
  );
  const lastRoleFetchKeyRef = useRef<string | null>(null);
  const lastDetailsFetchKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const detailsFetchKey = [editId || "", workspaceID || ""].join(":");
    if (!editId) {
      lastDetailsFetchKeyRef.current = null;
      return;
    }
    if (lastDetailsFetchKeyRef.current === detailsFetchKey) return;
    lastDetailsFetchKeyRef.current = detailsFetchKey;

    void getDetailsHandler(editId, workspaceID ? { workspaceID } : undefined);
  }, [editId, getDetailsHandler, workspaceID]);

  useEffect(() => {
    (async () => {
      if (!canReadRoles) return;
      if (lastRoleFetchKeyRef.current === roleFetchKey) return;
      lastRoleFetchKeyRef.current = roleFetchKey;
      await getRoleListHandler?.({
        havePagination: true,
        page: 1,
        pageSize: 100,
        userType: currentRole || UserType.HYRE,
        vendorID: isVendor ? currentVendorId : undefined,
        assignableOnly: true,
      } as any);
    })();
  }, [canReadRoles, currentRole, currentVendorId, isVendor, roleFetchKey]);

  useEffect(() => {
    const options =
      roleLists?.docs?.map((role) => ({
        label: role?.name,
        value: role?._id,
      })) || [];
    const currentAssignedRole = routeUser?.role || details?.role;
    if (
      currentAssignedRole?._id &&
      !options.some((option) => option.value === currentAssignedRole._id)
    ) {
      options.push({
        label: `${currentAssignedRole.name || "Assigned Role"} (Unpublished)`,
        value: currentAssignedRole._id,
      });
    }
    setRoleOptions(options);
  }, [details?.role, roleLists?.docs, routeUser?.role]);

  const onSubmit = async (values: any) => {
    await editHandler(
      {
        ...values,
        userType: currentRole || UserType.HYRE,
        vendorID: isVendor ? currentVendorId : undefined,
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
  const isProtectedPrimaryUser = isVendor && Boolean((routeUser || details)?.isPrimaryUser);

  return (
    <PageTemplate
      backLink={PageLinks.setup.users}
      title={editId ? "Edit User" : isVendor ? "Add User" : "Create User"}
    >
      <AccessComponent
        allowed={canReadRoles}
        description="You need role read permission before assigning roles to users."
      >
        {isProtectedPrimaryUser ? (
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-600">
            Primary users cannot be edited from the vendor workspace.
          </div>
        ) : (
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
        )}
      </AccessComponent>
    </PageTemplate>
  );
}

export default EditUserForm;
