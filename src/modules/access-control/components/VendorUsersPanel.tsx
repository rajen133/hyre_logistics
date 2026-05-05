import React, { useContext, useEffect, useMemo, useState } from "react";
import { Input, Tag } from "antd";
import { Form, Formik } from "formik";
import * as yup from "yup";
import moment from "moment";
import {
  AppIconType,
  IAdminUser,
  IRole,
  ISelectOption,
  ITableColumns,
  IUserFormValues,
  UserType,
} from "interfaces";
import {
  MyButton,
  MyConfirm,
  MyInput,
  MyModal,
  MyMoreOption,
  MyTable,
  UserProfileCard,
} from "components";
import { Api } from "services";
import { ApiUrl } from "constant";
import { UserContext } from "modules/setup/context";
import { useAuthorization } from "hooks";
import { AccessPolicyEnum } from "interfaces";

const userValidationSchema = yup.object().shape({
  name: yup.object({
    first: yup.string().trim().required(" "),
    last: yup.string().trim().required(" "),
  }),
  email: yup.string().trim().email("Invalid email").required(" "),
  role: yup.string().required(" "),
});

function VendorUserModal({
  openUser,
  onClose,
  onSubmit,
  roleOptions,
}: {
  openUser?: Partial<IAdminUser> | null;
  onClose(): void;
  onSubmit(values: IUserFormValues): Promise<void>;
  roleOptions: ISelectOption[];
}) {
  const initialValues: IUserFormValues = {
    _id: openUser?.customer?._id || "",
    workspaceID: openUser?._id || "",
    name: {
      first: openUser?.customer?.name?.first || openUser?.name?.first || "",
      last: openUser?.customer?.name?.last || openUser?.name?.last || "",
    },
    email: openUser?.customer?.email || openUser?.email || "",
    role: openUser?.role?._id || "",
  };

  return (
    <MyModal
      width={640}
      onCancel={onClose}
      title={openUser?._id ? "Edit Vendor User" : "Create Vendor User"}
    >
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={userValidationSchema}
        onSubmit={onSubmit}
      >
        <Form className="flex flex-col gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <MyInput name="name.first" label="First Name" placeholder="Eg: Aarya" isRequired />
            <MyInput name="name.last" label="Last Name" placeholder="Eg: Sharma" isRequired />
          </div>
          <MyInput name="email" label="Email" placeholder="Eg: ops@vendor.com" isRequired />
          <MyInput
            name="role"
            label="Role"
            inputType="select"
            options={roleOptions}
            placeholder="Select role"
            isRequired
          />
          <div className="flex justify-end gap-2 border-t pt-4">
            <MyButton variant="outlined" name="Cancel" onClick={onClose} />
            <MyButton htmlType="submit" name={openUser?._id ? "Save Changes" : "Create User"} />
          </div>
        </Form>
      </Formik>
    </MyModal>
  );
}

export default function VendorUsersPanel({
  vendorId,
  service = UserType.INTERNATIONAL_CARGO_VENDOR,
}: {
  vendorId: string;
  service?: UserType.INTERNATIONAL_CARGO_VENDOR;
}) {
  const { isLoading, lists, getListHandler, editHandler } = useContext(UserContext);
  const { canAccessRequirement } = useAuthorization();
  const { getApi, putApi } = Api();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [openUser, setOpenUser] = useState<IAdminUser | null>(null);
  const [editorVisible, setEditorVisible] = useState(false);
  const [roles, setRoles] = useState<IRole[]>([]);
  const canCreateUser = canAccessRequirement(AccessPolicyEnum.CREATE_USER);
  const canManageUsers = canAccessRequirement(AccessPolicyEnum.MANAGE_USERS);
  const canToggleUserActive = canAccessRequirement(AccessPolicyEnum.TOGGLE_USER_ACTIVE);
  const canReadUsers = canAccessRequirement(AccessPolicyEnum.USER_MANAGEMENT);
  const canReadRoles = canAccessRequirement(AccessPolicyEnum.READ_ROLES);

  const roleOptions = useMemo<ISelectOption[]>(() => {
    const baseOptions = roles.map((role) => ({
      label: role.name,
      value: role._id,
    }));
    const currentRole = openUser?.role;
    if (currentRole?._id && !baseOptions.some((option) => option.value === currentRole._id)) {
      baseOptions.push({
        label: `${currentRole.name || "Assigned Role"} (Unpublished)`,
        value: currentRole._id,
      });
    }
    return baseOptions;
  }, [openUser?.role, roles]);

  const fetchUsers = async (nextPage = page, nextPageSize = pageSize) => {
    if (!canReadUsers) return;
    await getListHandler?.({
      havePagination: true,
      page: nextPage,
      pageSize: nextPageSize,
      userType: service,
      vendorID: vendorId,
      search: search || undefined,
    } as any);
  };

  const fetchRoles = async () => {
    if (!canReadRoles) return;
    const res = await getApi(ApiUrl.role.get_lists, {
      userType: service,
      vendorID: vendorId,
      includeUserCount: false,
      isTemplate: false,
      assignableOnly: true,
      page: 1,
      pageSize: 100,
    });
    setRoles(res?.data?.docs || []);
  };

  useEffect(() => {
    void fetchUsers(page, pageSize);
  }, [canReadUsers, page, pageSize, vendorId, service]);

  useEffect(() => {
    void fetchRoles();
  }, [canReadRoles, vendorId, service]);

  const columns: ITableColumns<IAdminUser>[] = [
    {
      title: "User",
      render: (_, record) => <UserProfileCard name={record?.customer?.name || record?.name} />,
    },
    {
      title: "Email",
      render: (_, record) => record?.customer?.email || record?.email,
    },
    {
      title: "Role",
      render: (_, record) => record?.role?.name || "-",
    },
    {
      title: "Status",
      render: (_, record) =>
        record?.customer?.isActive === false || record?.isActive === false ? (
          <Tag color="red">Inactive</Tag>
        ) : (
          <Tag color="green">Active</Tag>
        ),
    },
    {
      title: "Last Login",
      render: (_, record) =>
        record?.lastLoginAt ? moment(record.lastLoginAt).format("YYYY-MM-DD HH:mm") : "Never",
    },
    {
      title: "More",
      render: (_, record) => (
        <MyMoreOption
          items={
            [
              canManageUsers
                ? {
                    label: "Edit",
                    onClick: () => {
                      setOpenUser(record);
                      setEditorVisible(true);
                    },
                  }
                : null,
              canToggleUserActive
                ? {
                    label:
                      record?.customer?.isActive === false || record?.isActive === false
                        ? "Activate"
                        : "Deactivate",
                    onClick: () => {
                      const shouldActivate =
                        record?.customer?.isActive === false || record?.isActive === false;
                      MyConfirm({
                        title: shouldActivate ? "Activate user?" : "Deactivate user?",
                        content: shouldActivate
                          ? "The user will be able to access this vendor workspace again."
                          : "The user will no longer be able to log into this vendor workspace.",
                        okText: shouldActivate ? "Activate" : "Deactivate",
                        cancelText: "Cancel",
                        onOk: async () => {
                          await putApi(
                            `${ApiUrl.user.put_toggleVisibility(
                              record?.customer?._id,
                              shouldActivate ? "on" : "off"
                            )}?workspaceID=${record?._id}`
                          );
                          await fetchUsers(page, pageSize);
                        },
                      });
                    },
                  }
                : null,
            ].filter(Boolean) as { label: React.ReactNode; onClick: () => any }[]
          }
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <Input.Search
          allowClear
          value={search}
          placeholder="Search vendor users"
          onChange={(event) => setSearch(event.target.value)}
          onSearch={() => {
            setPage(1);
            void fetchUsers(1, pageSize);
          }}
        />
        {canCreateUser ? (
          <MyButton
            iconType={AppIconType.ADD}
            name="Create User"
            onClick={() => {
              setOpenUser(null);
              setEditorVisible(true);
            }}
          />
        ) : null}
      </div>

      <div className="rounded-3xl border border-gray-200 bg-white p-1">
        <MyTable
          isLoading={isLoading}
          showSerialNumber
          columns={columns}
          data={lists?.docs}
          pagination={{
            currentPage: page,
            totalDocs: lists?.totalDocs,
            pageSize,
            onChange: (nextPage, nextPageSize) => {
              setPage(nextPage);
              setPageSize(nextPageSize);
            },
          }}
        />
      </div>

      {editorVisible && (canCreateUser || canManageUsers) ? (
        <VendorUserModal
          openUser={openUser}
          onClose={() => {
            setEditorVisible(false);
            setOpenUser(null);
          }}
          roleOptions={roleOptions}
          onSubmit={async (values) => {
            const payload = {
              ...values,
              vendorID: vendorId,
              userType: service,
            };

            await editHandler?.(payload, {
              onSuccess: async () => {
                setEditorVisible(false);
                setOpenUser(null);
                await fetchUsers(page, pageSize);
              },
            });
          }}
        />
      ) : null}
    </div>
  );
}
