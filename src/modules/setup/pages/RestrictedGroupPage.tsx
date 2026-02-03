import React, { useContext, useEffect, useMemo, useState } from "react";
import { Drawer, Input } from "antd";
import { Form, Formik } from "formik";
import * as yup from "yup";
import { useSearchParams } from "react-router-dom";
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
import { PageLinks } from "constant";
import { useQueryParams } from "hooks";
import { getIconsHandler } from "utils";

function RestrictedGroupPage() {
  const {
    isLoading,
    lists,
    getListHandler,
    editHandler,
    deleteHandler,
    currentPage,
    getItemsHandler,
    items,
    isItemsLoading,
    itemsMeta,
    createItemHandler,
    editItemHandler,
  } = useContext(RestrictedGroupContext);
  const { isActiveList } = useQueryParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParam = searchParams.get(QueryNames.SEARCH) || "";
  const [searchValue, setSearchValue] = useState(searchParam);
  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<IRestrictedGroup | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<IRestrictedGroup | null>(null);
  const [itemModalOpen, setItemModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<IRestrictedItem | null>(null);
  const [itemSearchValue, setItemSearchValue] = useState("");
  const [itemStatusFilter, setItemStatusFilter] = useState<"active" | "inactive">("active");
  const [itemPage, setItemPage] = useState(1);
  const ManageIcon = getIconsHandler(AppIconType.CONFIGURE);
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const DeleteIcon = getIconsHandler(AppIconType.DELETE);
  const ActivateIcon = getIconsHandler(AppIconType.CHECK);
  const ArchiveIcon = getIconsHandler(AppIconType.CLOSE);

  const updateSearchParams = (value: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (!value) {
          next.delete(QueryNames.SEARCH);
        } else {
          next.set(QueryNames.SEARCH, value);
        }
        if (next.toString() === prev.toString()) {
          return prev;
        }
        return next;
      },
      { replace: true }
    );
  };

  const fetchHandler = async (page = 1, search = searchValue) => {
    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
      search: search || undefined,
      page,
      havePagination: true,
    });
  };

  useEffect(() => {
    setSearchValue(searchParam);
    fetchHandler(1, searchParam);
  }, [isActiveList, searchParam]);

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
    setItemPage(1);
    await getItemsHandler(group?._id, {
      name: undefined,
      toggleStatus: "on",
      page: 1,
      pageSize: 25,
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

  const fetchItems = async (page = itemPage) => {
    if (!activeGroup?._id) return;
    await getItemsHandler(activeGroup?._id, {
      name: itemSearchValue || undefined,
      toggleStatus: itemStatusFilter === "active" ? "on" : "off",
      page,
      pageSize: 25,
      havePagination: true,
    });
  };

  useEffect(() => {
    if (drawerOpen && activeGroup?._id) {
      fetchItems(1);
    }
  }, [drawerOpen, activeGroup?._id, itemStatusFilter]);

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
              await fetchHandler(currentPage, searchValue);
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
      onOk: async () => {
        await deleteHandler(record?._id, {
          onSuccess: async () => {
            await fetchHandler(currentPage, searchValue);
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
      title: "S.N.",
      render: (value, record, index) => `${index + 1}.`,
    },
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
            {
              label: "Manage Items",
              onClick: async () => {
                await openItemsDrawer(record);
              },
              icon: <ManageIcon />,
              showOnHover: true,
            },
            {
              label: "Edit",
              onClick: () => openGroupModal(record),
              icon: <EditIcon />,
              showOnHover: true,
            },
            {
              label: record?.isActive ? "Archive" : "Activate",
              onClick: () => toggleGroupStatus(record),
            },
            {
              label: "Delete",
              onClick: () => deleteGroup(record),
              icon: <DeleteIcon />,
              showOnHover: true,
            },
          ]}
        />
      ),
    },
  ];

  const itemColumns: ITableColumns<IRestrictedItem>[] = [
    {
      title: "S.N.",
      render: (value, record, index) => `${index + 1}.`,
    },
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
            {
              label: "Edit",
              onClick: () => openItemModal(record),
            },
            {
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
            },
          ]}
        />
      ),
    },
  ];

  return (
    <PageTemplate
      haveActiveInactiveSwitch
      backLink={PageLinks.dashboard.more}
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
                updateSearchParams("");
              }
            }}
            onSearch={async (value) => {
              setSearchValue(value);
              updateSearchParams(value);
            }}
          />
          <MyButton
            name={"Create"}
            size={"middle"}
            variant={"outlined"}
            onClick={() => openGroupModal()}
            iconType={AppIconType.ADD}
          />
        </div>
      }
    >
      <>
        <div>
          {isLoading || groups?.length ? (
            <MyTable
              isLoading={isLoading}
              columns={groupColumns}
              data={groups}
              pagination={
                lists?.totalDocs
                  ? {
                      currentPage: currentPage,
                      onChange: async (page) => {
                        await fetchHandler(page, searchValue);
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
        {groupModalOpen && (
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
                await editHandler(values, {
                  onSuccess: async () => {
                    await fetchHandler(currentPage, searchValue);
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
                  await editHandler(values, {
                    onSuccess: async () => {
                      await fetchHandler(currentPage, searchValue);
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
                  <div className="flex justify-end">
                    <MyButton size={"middle"} name={"Save"} htmlType={"submit"} />
                  </div>
                </Form>
              </Formik>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Items</span>
                <MyButton
                  name={"Add Item"}
                  size={"middle"}
                  variant={"outlined"}
                  onClick={() => openItemModal()}
                  iconType={AppIconType.ADD}
                />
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
                      setItemPage(1);
                      fetchItems(1);
                    }
                  }}
                  onSearch={async (value) => {
                    setItemSearchValue(value);
                    setItemPage(1);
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
                      setItemPage(1);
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
                      setItemPage(1);
                    }}
                  >
                    Inactive
                  </button>
                </div>
              </div>
            </div>

            {isItemsLoading || items?.length ? (
              <MyTable
                isLoading={isItemsLoading}
                columns={itemColumns}
                data={items}
                pagination={
                  itemsMeta && "totalDocs" in itemsMeta
                    ? {
                        currentPage: itemPage,
                        onChange: async (page) => {
                          setItemPage(page);
                          await fetchItems(page);
                        },
                        totalDocs: itemsMeta?.totalDocs,
                      }
                    : undefined
                }
              />
            ) : (
              <EmptyMessageComponent message={"No restricted items yet"} />
            )}
          </div>
        </Drawer>
        {itemModalOpen && (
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
