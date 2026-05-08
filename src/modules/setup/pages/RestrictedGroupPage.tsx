import React, { useContext, useEffect, useMemo, useState } from "react";
import { Drawer, Input } from "antd";
import { Form, Formik } from "formik";
import * as yup from "yup";
import {
  EmptyMessageComponent,
  MyButton,
  MyConfirm,
  MyFile,
  MyFormSubmitButton,
  MyInput,
  MyModal,
  TableActionMenu,
  MyTable,
  PageTemplate,
  ViewFile,
} from "components";
import {
  AppIconType,
  IRestrictedGroup,
  IRestrictedItem,
  ITableColumns,
  QueryNames,
} from "interfaces";
import { RestrictedGroupContext } from "../context";
import { useAuthorization, usePaginationQuery, useQueryParams, useSearchQuery } from "hooks";
import { getIconsHandler } from "utils";
import { AccessPolicyEnum } from "interfaces";

function RestrictedGroupPage() {
  const {
    isLoading,
    lists,
    getListHandler,
    editHandler,
    deleteHandler,
    getItemsHandler,
    items,
    isItemsLoading,
    itemsMeta,
    createItemHandler,
    editItemHandler,
  } = useContext(RestrictedGroupContext);
  const { getResponsiveBackLink, isActiveList } = useQueryParams();
  const { canAccessRequirement } = useAuthorization();
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery({
    pageKey: "groupsPage",
    pageSizeKey: "groupsPageSize",
  });
  const {
    page: itemPage,
    pageSize: itemPageSize,
    handlePaginationChange: handleItemPaginationChange,
    resetPagination: resetItemPagination,
  } = usePaginationQuery({
    pageKey: "restrictedItemPage",
    pageSizeKey: "restrictedItemPageSize",
  });
  const { searchValue, setSearchValue, updateSearch } = useSearchQuery({
    paramKey: QueryNames.SEARCH,
    onSearchChange: (value) => {
      resetPagination();
      fetchHandler(1, value);
    },
  });
  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<IRestrictedGroup | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<IRestrictedGroup | null>(null);
  const [itemModalOpen, setItemModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<IRestrictedItem | null>(null);
  const [itemSearchValue, setItemSearchValue] = useState("");
  const [itemStatusFilter, setItemStatusFilter] = useState<"active" | "inactive">("active");
  const ManageIcon = getIconsHandler(AppIconType.CONFIGURE);
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const DeleteIcon = getIconsHandler(AppIconType.DELETE);
  const canCreateGroup = canAccessRequirement(AccessPolicyEnum.CREATE_RESTRICTED_GROUP);
  const canUpdateGroup = canAccessRequirement(AccessPolicyEnum.UPDATE_RESTRICTED_GROUP);
  const canDeleteGroup = canAccessRequirement(AccessPolicyEnum.DELETE_RESTRICTED_GROUP);
  const canManageItems = canAccessRequirement(AccessPolicyEnum.MANAGE_RESTRICTED_ITEMS);

  const fetchHandler = async (page = 1, search = searchValue, nextPageSize: number = pageSize) => {
    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
      search: search || undefined,
      page,
      pageSize: nextPageSize,
      havePagination: true,
    });
  };

  useEffect(() => {
    void fetchHandler(page, searchValue, pageSize);
  }, [isActiveList, page, pageSize]);

  const groups = useMemo(() => lists?.docs || [], [lists]);

  const openGroupModal = (group?: IRestrictedGroup) => {
    setEditingGroup(group || null);
    setGroupModalOpen(true);
  };

  const openItemsDrawer = async (group: IRestrictedGroup) => {
    setActiveGroup(group);
    setDrawerOpen(true);
    setItemSearchValue("");
    setItemStatusFilter("active");
    resetItemPagination();
    await getItemsHandler(group?._id, {
      name: undefined,
      toggleStatus: "on",
      page: 1,
      pageSize: itemPageSize,
      havePagination: true,
    });
  };

  const closeItemsDrawer = () => {
    setDrawerOpen(false);
    setActiveGroup(null);
    setItemModalOpen(false);
    setEditingItem(null);
  };

  const openItemModal = (item?: IRestrictedItem) => {
    setEditingItem(item || null);
    setItemModalOpen(true);
  };

  const fetchItems = async (page = itemPage, nextPageSize: number = itemPageSize) => {
    if (!activeGroup?._id) return;
    await getItemsHandler(activeGroup?._id, {
      name: itemSearchValue || undefined,
      toggleStatus: itemStatusFilter === "active" ? "on" : "off",
      page,
      pageSize: nextPageSize,
      havePagination: true,
    });
  };

  useEffect(() => {
    if (drawerOpen && activeGroup?._id) {
      void fetchItems(itemPage, itemPageSize);
    }
  }, [drawerOpen, activeGroup?._id, itemStatusFilter, itemPage, itemPageSize]);

  const toggleGroupStatus = async (record: IRestrictedGroup) => {
    MyConfirm({
      title: record?.isActive ? "Archive group?" : "Activate group?",
      content: record?.isActive
        ? "This will hide the group from active lists."
        : "This will make the group active.",
      okText: record?.isActive ? "Archive" : "Activate",
      cancelText: "Cancel",
      onOk: async () => {
        await editHandler(
          {
            _id: record?._id,
            name: record?.name,
            description: record?.description,
            isActive: !record?.isActive,
          },
          {
            onSuccess: async () => {
              await fetchHandler(page, searchValue);
              if (activeGroup?._id === record?._id) {
                setActiveGroup({
                  ...record,
                  isActive: !record?.isActive,
                });
              }
            },
          }
        );
      },
    });
  };

  const deleteGroup = async (record: IRestrictedGroup) => {
    MyConfirm({
      title: "Delete group?",
      content: "This will permanently delete the group.",
      okText: "Delete",
      cancelText: "Cancel",
      okButtonProps: { danger: true },
      cancelButtonProps: { type: "default" },
      onOk: async () => {
        await deleteHandler(record?._id, {
          onSuccess: async () => {
            await fetchHandler(page, searchValue);
            if (activeGroup?._id === record?._id) {
              closeItemsDrawer();
            }
          },
        });
      },
    });
  };

  const groupColumns: ITableColumns<IRestrictedGroup>[] = [
    {
      title: "Group Name",
      dataIndex: "name",
    },
    {
      title: "Description",
      render: (value, record) => (
        <span className="block max-w-[240px] truncate">
          {record?.description || "No description"}
        </span>
      ),
    },
    {
      title: "Total Items",
      render: (value, record) => {
        const count = record?.itemsCount ?? (record as any)?.items?.length ?? 0;
        return <span>{count}</span>;
      },
    },
    {
      title: "Status",
      render: (value, record) => (
        <span className={record?.isActive ? "text-green-600" : "text-gray-400"}>
          {record?.isActive ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      title: "Actions",
      render: (value, record) => (
        <TableActionMenu
          items={[
            canManageItems
              ? {
                  label: "Manage Items",
                  onClick: async () => {
                    await openItemsDrawer(record);
                  },
                  icon: <ManageIcon />,
                  showOnHover: true,
                }
              : null,
            canUpdateGroup
              ? {
                  label: "Edit",
                  onClick: () => openGroupModal(record),
                  icon: <EditIcon />,
                  showOnHover: true,
                }
              : null,
            canUpdateGroup
              ? {
                  label: record?.isActive ? "Archive" : "Activate",
                  onClick: () => toggleGroupStatus(record),
                }
              : null,
            canDeleteGroup
              ? {
                  label: "Delete",
                  onClick: () => deleteGroup(record),
                  icon: <DeleteIcon />,
                  showOnHover: true,
                }
              : null,
          ].filter(Boolean)}
        />
      ),
    },
  ];

  const itemColumns: ITableColumns<IRestrictedItem>[] = [
    {
      title: "Image",
      render: (value, record) => {
        return record?.imageFileName ? (
          <ViewFile
            canPreview={false}
            name={[record?.imageFileName]}
            className={"max-h-[32px] max-w-[32px] rounded-md"}
          />
        ) : (
          <div className="h-8 w-8 rounded-md bg-ash-50 text-[10px] text-gray-400 flex items-center justify-center">
            N/A
          </div>
        );
      },
    },
    {
      title: "Item Name",
      render: (value, record) => {
        const isInactive = record?.isActive === false;
        return (
          <span className={isInactive ? "text-gray-400 line-through" : ""}>{record?.name}</span>
        );
      },
    },
    {
      title: "Description",
      render: (value, record) => {
        const isInactive = record?.isActive === false;
        return (
          <span
            className={isInactive ? "text-gray-400" : ""}
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {record?.description || "No description"}
          </span>
        );
      },
    },
    {
      title: "Status",
      render: (value, record) => (
        <span className={record?.isActive ? "text-green-600" : "text-gray-400"}>
          {record?.isActive ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      title: "Actions",
      render: (value, record) => (
        <TableActionMenu
          items={[
            canManageItems
              ? {
                  label: "Edit",
                  onClick: () => openItemModal(record),
                }
              : null,
            canManageItems
              ? {
                  label: record?.isActive ? "Disable" : "Enable",
                  onClick: () => {
                    MyConfirm({
                      title: record?.isActive ? "Disable item?" : "Enable item?",
                      content: record?.isActive
                        ? "This will hide the item from active lists."
                        : "This will make the item active.",
                      okText: record?.isActive ? "Disable" : "Enable",
                      cancelText: "Cancel",
                      onOk: async () => {
                        await editItemHandler(
                          {
                            _id: record?._id,
                            name: record?.name,
                            description: record?.description,
                            imageFileName: record?.imageFileName,
                            isActive: !record?.isActive,
                          },
                          {
                            onSuccess: async () => {
                              await fetchItems(itemPage);
                            },
                          }
                        );
                      },
                    });
                  },
                }
              : null,
          ].filter(Boolean)}
        />
      ),
    },
  ];

  return (
    <PageTemplate
      haveActiveInactiveSwitch
      backLink={getResponsiveBackLink()}
      title={"Restricted Groups"}
      titleRightChildren={
        <div className="flex items-center gap-3">
          <Input.Search
            value={searchValue}
            allowClear
            placeholder="Search groups"
            onChange={(e) => {
              const value = e.target.value;
              setSearchValue(value);
              if (!value) {
                updateSearch("");
              }
            }}
            onSearch={async (value) => {
              updateSearch(value);
            }}
          />
          {canCreateGroup ? (
            <MyButton
              name={"Create"}
              size={"middle"}
              variant={"outlined"}
              onClick={() => openGroupModal()}
              iconType={AppIconType.ADD}
            />
          ) : null}
        </div>
      }
    >
      <>
        <div className="h-full min-h-0 flex flex-col">
          {isLoading || groups?.length ? (
            <MyTable
              isLoading={isLoading}
              showSerialNumber
              columns={groupColumns}
              data={groups}
              pagination={
                lists?.totalDocs
                  ? {
                      currentPage: page,
                      pageSize,
                      onChange: (page, nextPageSize) => {
                        handlePaginationChange(page, nextPageSize);
                      },
                      totalDocs: lists?.totalDocs,
                    }
                  : undefined
              }
            />
          ) : (
            <EmptyMessageComponent message={"No restricted groups found"} />
          )}
        </div>
        {groupModalOpen && (canCreateGroup || canUpdateGroup) && (
          <MyModal
            title={editingGroup ? "Edit Group" : "Create Group"}
            onCancel={() => setGroupModalOpen(false)}
          >
            <Formik
              enableReinitialize
              initialValues={{
                _id: editingGroup?._id,
                name: editingGroup?.name || "",
                description: editingGroup?.description || "",
                isActive: editingGroup?.isActive ?? true,
              }}
              validationSchema={yup.object().shape({
                name: yup.string().required(" "),
              })}
              onSubmit={async (values) => {
                if (!editingGroup && !canCreateGroup) return;
                if (editingGroup && !canUpdateGroup) return;
                await editHandler(values, {
                  onSuccess: async () => {
                    await fetchHandler(page, searchValue);
                    setGroupModalOpen(false);
                  },
                });
              }}
            >
              <Form className="flex flex-col gap-4">
                <MyInput label={"Group Name"} name={"name"} isRequired />
                <MyInput
                  label={"Description"}
                  name={"description"}
                  inputType={"text-area"}
                  placeholder={"Optional"}
                  autoSize={{ minRows: 3, maxRows: 6 }}
                  className={"bg-transparent resize-none"}
                />
                <MyInput label={"Active"} name={"isActive"} inputType={"switch"} />
                <MyFormSubmitButton label={editingGroup ? "Update" : "Create"} />
              </Form>
            </Formik>
          </MyModal>
        )}
        <Drawer open={drawerOpen} width={640} title={"Restricted Items"} onClose={closeItemsDrawer}>
          <div className="flex flex-col gap-5">
            <div className="rounded-md border border-ash-100 p-4">
              <div className="text-xs uppercase text-gray-400">Group Details</div>
              <Formik
                enableReinitialize
                initialValues={{
                  _id: activeGroup?._id,
                  name: activeGroup?.name || "",
                  description: activeGroup?.description || "",
                  isActive: activeGroup?.isActive ?? true,
                }}
                validationSchema={yup.object().shape({
                  name: yup.string().required(" "),
                })}
                onSubmit={async (values) => {
                  if (!canUpdateGroup) return;
                  await editHandler(values, {
                    onSuccess: async () => {
                      await fetchHandler(page, searchValue);
                      setActiveGroup((prev) => ({
                        ...(prev || {}),
                        ...values,
                      }));
                    },
                  });
                }}
              >
                <Form className="mt-3 flex flex-col gap-3">
                  <MyInput label={"Group Name"} name={"name"} isRequired />
                  <MyInput
                    label={"Description"}
                    name={"description"}
                    inputType={"text-area"}
                    placeholder={"Optional"}
                    autoSize={{ minRows: 2, maxRows: 4 }}
                    className={"bg-transparent resize-none"}
                  />
                  <MyInput label={"Active"} name={"isActive"} inputType={"switch"} />
                  {canUpdateGroup ? (
                    <div className="flex justify-end">
                      <MyButton size={"middle"} name={"Save"} htmlType={"submit"} />
                    </div>
                  ) : null}
                </Form>
              </Formik>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Items</span>
                {canManageItems ? (
                  <MyButton
                    name={"Add Item"}
                    size={"middle"}
                    variant={"outlined"}
                    onClick={() => openItemModal()}
                    iconType={AppIconType.ADD}
                  />
                ) : null}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Input.Search
                  value={itemSearchValue}
                  allowClear
                  placeholder="Search items"
                  onChange={(e) => {
                    const value = e.target.value;
                    setItemSearchValue(value);
                    if (!value) {
                      resetItemPagination();
                      fetchItems(1);
                    }
                  }}
                  onSearch={async (value) => {
                    setItemSearchValue(value);
                    resetItemPagination();
                    await fetchItems(1);
                  }}
                />
                <div className="flex items-center rounded-md bg-ash-50 p-1 text-xs">
                  <button
                    className={`px-3 py-1 rounded-md ${
                      itemStatusFilter === "active" ? "bg-white shadow-sm" : "text-gray-500"
                    }`}
                    onClick={() => {
                      setItemStatusFilter("active");
                      resetItemPagination();
                    }}
                  >
                    Active
                  </button>
                  <button
                    className={`px-3 py-1 rounded-md ${
                      itemStatusFilter === "inactive" ? "bg-white shadow-sm" : "text-gray-500"
                    }`}
                    onClick={() => {
                      setItemStatusFilter("inactive");
                      resetItemPagination();
                    }}
                  >
                    Inactive
                  </button>
                </div>
              </div>
            </div>

            {isItemsLoading || items?.length ? (
              <div className="h-full min-h-0 flex flex-col">
                <MyTable
                  isLoading={isItemsLoading}
                  showSerialNumber
                  columns={itemColumns}
                  data={items}
                  pagination={
                    itemsMeta && "totalDocs" in itemsMeta
                      ? {
                          currentPage: itemPage,
                          pageSize: itemPageSize,
                          onChange: (page, nextPageSize) => {
                            handleItemPaginationChange(page, nextPageSize);
                          },
                          totalDocs: itemsMeta?.totalDocs,
                        }
                      : undefined
                  }
                />
              </div>
            ) : (
              <EmptyMessageComponent message={"No restricted items yet"} />
            )}
          </div>
        </Drawer>
        {itemModalOpen && canManageItems && (
          <MyModal
            title={editingItem ? "Edit Item" : "Add Item"}
            onCancel={() => setItemModalOpen(false)}
          >
            <Formik
              enableReinitialize
              initialValues={{
                _id: editingItem?._id,
                name: editingItem?.name || "",
                description: editingItem?.description || "",
                imageFileName: editingItem?.imageFileName || "",
                isActive: editingItem?.isActive ?? true,
              }}
              validationSchema={yup.object().shape({
                name: yup.string().required(" "),
              })}
              onSubmit={async (values) => {
                if (!canManageItems) return;
                if (!activeGroup?._id) return;
                if (editingItem?._id) {
                  await editItemHandler(values, {
                    onSuccess: async () => {
                      await fetchItems(itemPage);
                      setItemModalOpen(false);
                    },
                  });
                  return;
                }
                await createItemHandler(activeGroup?._id, values, {
                  onSuccess: async () => {
                    await fetchItems(itemPage);
                    setItemModalOpen(false);
                  },
                });
              }}
            >
              <Form className="flex flex-col gap-4">
                <MyInput label={"Item Name"} name={"name"} isRequired />
                <MyFile label={"Image"} name={"imageFileName"} />
                <MyInput
                  label={"Description"}
                  name={"description"}
                  inputType={"text-area"}
                  placeholder={"Optional"}
                  autoSize={{ minRows: 3, maxRows: 6 }}
                  className={"bg-transparent resize-none"}
                />
                <MyInput label={"Active"} name={"isActive"} inputType={"switch"} />
                <MyFormSubmitButton label={editingItem ? "Update" : "Create"} />
              </Form>
            </Formik>
          </MyModal>
        )}
      </>
    </PageTemplate>
  );
}

export default RestrictedGroupPage;
