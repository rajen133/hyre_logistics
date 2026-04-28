import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Input } from "antd";
import { RightOutlined } from "@ant-design/icons";
import { Api } from "services";
import { FiMenu } from "react-icons/fi";
import {
  EmptyMessageComponent,
  MyButton,
  MyConfirm,
  MyLoader,
  MyModal,
  MyMoreOption,
  MyTable,
  PageTemplate,
} from "components";
import {
  AppIconType,
  DeliveryLocationTypeEnum,
  ICallbackError,
  IDeliveryLocationActionPreview,
  IDeliveryLocation,
  IPaginateData,
  IServiceAreaVendorBlocker,
  ITableColumns,
  QueryNames,
} from "interfaces";
import { ApiUrl, PageLinks } from "constant";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { DeliveryLocationContext } from "../context";
import DeliveryLocationSortableGroup from "./DeliveryLocationSortableGroup";
import { capitalizeFirstLetter } from "utils";
import { useAuthorization } from "hooks";
import { AccessPolicyEnum } from "interfaces";

const PAGE_PARAM = "page";
const CREATE_NODE_TYPE_PARAM = "nodeType";
const CREATE_PARENT_ID_PARAM = "parentID";

interface DeliveryLocationLevelTableProps {
  title: string;
  breadcrumb: { name: string; path?: string }[];
  backLink?: string;
  nodeType: DeliveryLocationTypeEnum;
  parentID?: string;
}

const LEVEL_LABELS: Record<DeliveryLocationTypeEnum, string> = {
  [DeliveryLocationTypeEnum.COUNTRY]: "Country",
  [DeliveryLocationTypeEnum.REGION]: "Region",
  [DeliveryLocationTypeEnum.SUB_ZONE]: "Sub-zone",
};

const LEVEL_PLURAL_LABELS: Record<DeliveryLocationTypeEnum, string> = {
  [DeliveryLocationTypeEnum.COUNTRY]: "countries",
  [DeliveryLocationTypeEnum.REGION]: "regions",
  [DeliveryLocationTypeEnum.SUB_ZONE]: "sub-zones",
};

const CHILD_COUNT_LABELS: Partial<Record<DeliveryLocationTypeEnum, string>> = {
  [DeliveryLocationTypeEnum.COUNTRY]: "Region Count",
  [DeliveryLocationTypeEnum.REGION]: "Sub-zone Count",
};

const getErrorPayload = (error?: ICallbackError) => {
  const payload = error?.payload;
  if (!payload || typeof payload !== "object") return {};
  return payload;
};

function DeliveryLocationLevelTable({
  title,
  breadcrumb,
  backLink,
  nodeType,
  parentID,
}: DeliveryLocationLevelTableProps) {
  const { getApi } = Api();
  const {
    isLoading,
    lists,
    getListHandler,
    toggleVisibility,
    deleteHandler,
    bulkUpdatePositionHandler,
  } = useContext(DeliveryLocationContext);
  const navigate = useNavigate();
  const { canAccessRequirement } = useAuthorization();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState(searchParams.get(QueryNames.SEARCH) || "");
  const [blockedAction, setBlockedAction] = useState<{
    action: "archive" | "delete";
    locationName: string;
    vendors: IServiceAreaVendorBlocker[];
  } | null>(null);
  const [reorderItems, setReorderItems] = useState<IDeliveryLocation[]>([]);
  const [showReorderModal, setShowReorderModal] = useState(false);
  const [isSavingReorder, setIsSavingReorder] = useState(false);
  const [isReorderLoading, setIsReorderLoading] = useState(false);
  const getListHandlerRef = useRef(getListHandler);
  const getApiRef = useRef(getApi);
  const bulkUpdatePositionHandlerRef = useRef(bulkUpdatePositionHandler);

  const isActiveList = searchParams.get(QueryNames.INACTIVE) !== "1";
  const currentPage = Math.max(1, Number(searchParams.get(PAGE_PARAM) || 1));
  const searchQuery = searchParams.get(QueryNames.SEARCH) || "";

  useEffect(() => {
    getListHandlerRef.current = getListHandler;
  }, [getListHandler]);

  useEffect(() => {
    getApiRef.current = getApi;
  }, [getApi]);

  useEffect(() => {
    bulkUpdatePositionHandlerRef.current = bulkUpdatePositionHandler;
  }, [bulkUpdatePositionHandler]);

  useEffect(() => {
    setSearchValue(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    void getListHandlerRef.current?.({
      toggleStatus: isActiveList ? "on" : "off",
      nodeType,
      parentID,
      search: searchQuery || undefined,
      page: currentPage,
      havePagination: true,
    });
  }, [currentPage, isActiveList, nodeType, parentID, searchQuery]);

  useEffect(() => {
    if (currentPage === 1) return;
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set(PAGE_PARAM, "1");
        return next;
      },
      { replace: true }
    );
  }, [isActiveList, setSearchParams]);

  const paginatedList = useMemo(() => {
    if (!lists || Array.isArray(lists)) return undefined;
    return lists as IPaginateData<IDeliveryLocation>;
  }, [lists]);

  const rows = paginatedList?.docs || [];
  const canCreateServiceZone = canAccessRequirement(AccessPolicyEnum.CREATE_SERVICE_ZONE);
  const canUpdateServiceZone = canAccessRequirement(AccessPolicyEnum.UPDATE_SERVICE_ZONE);
  const canDeleteServiceZone = canAccessRequirement(AccessPolicyEnum.DELETE_SERVICE_ZONE);
  const canToggleServiceZone = canAccessRequirement(AccessPolicyEnum.TOGGLE_SERVICE_ZONE_ACTIVE);
  const canReorderServiceZone = canAccessRequirement(AccessPolicyEnum.REORDER_SERVICE_ZONE);

  const refreshList = async (page = currentPage) => {
    await getListHandlerRef.current?.({
      toggleStatus: isActiveList ? "on" : "off",
      nodeType,
      parentID,
      search: searchQuery || undefined,
      page,
      havePagination: true,
    });
  };

  const updateQueryParams = (nextValues: Record<string, string | null>) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);

        Object.entries(nextValues).forEach(([key, value]) => {
          if (!value) {
            next.delete(key);
          } else {
            next.set(key, value);
          }
        });

        return next;
      },
      { replace: true }
    );
  };

  const handleSearch = (value: string) => {
    updateQueryParams({
      [QueryNames.SEARCH]: value || null,
      [PAGE_PARAM]: "1",
    });
  };

  const handleVendorBlocked = (action: "archive" | "delete", error?: ICallbackError) => {
    const payload = getErrorPayload(error);
    const vendors = Array.isArray(payload?.vendors)
      ? (payload.vendors as IServiceAreaVendorBlocker[])
      : [];

    if (!vendors.length) return;

    setBlockedAction({
      action,
      locationName: String(payload?.locationName || "this location"),
      vendors,
    });
  };

  const getVendorPreview = (vendors: IServiceAreaVendorBlocker[]) => vendors.slice(0, 3);

  const buildPreviewContent = (
    preview: IDeliveryLocationActionPreview,
    actionLabel: "Archive" | "Delete" | "Activate"
  ) => (
    <div className="space-y-3">
      <p className="text-sm text-[#475467]">
        {actionLabel === "Delete"
          ? "This will delete this service zone and any child nodes under it. This action cannot be undone."
          : actionLabel === "Archive"
            ? "This will make the location inactive until you enable it again."
            : "This will make the location active again."}
      </p>
      {preview.childCount > 0 ? (
        <p className="text-sm text-[#475467]">
          {preview.childCount} child node{preview.childCount > 1 ? "s will" : " will"} also be
          deleted.
        </p>
      ) : null}
      <p className="text-sm text-[#475467]">
        {preview.vendorCount === 0
          ? "No vendor is attached to this location."
          : `${preview.vendorCount} vendor${
              preview.vendorCount > 1 ? "s will" : " will"
            } have this service zone removed from their profile.`}
      </p>
      {preview.vendors.length ? (
        <div className="space-y-2">
          {preview.vendors.map((vendor) => (
            <div
              key={vendor._id}
              className="rounded-lg border border-[#eaecf0] bg-[#f9fafb] px-3 py-2"
            >
              <div className="text-sm font-medium text-[#101828]">
                {vendor.legalName || vendor.name}
              </div>
              <div className="text-sm text-[#667085]">{vendor.primaryEmail}</div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );

  const getPreview = async (
    record: IDeliveryLocation,
    action: "archive" | "delete"
  ): Promise<IDeliveryLocationActionPreview | null> => {
    const res = await getApiRef.current(ApiUrl.deliveryLocation.get_actionPreview(record._id), {
      action,
    });
    return (res?.data as IDeliveryLocationActionPreview) || null;
  };

  const getReorderList = async () => {
    const res = await getApiRef.current(ApiUrl.deliveryLocation.get_lists, {
      toggleStatus: isActiveList ? "on" : "off",
      nodeType,
      parentID,
    });
    return (res?.data as IDeliveryLocation[]) || [];
  };

  const openReorderModal = (clickedRecord: IDeliveryLocation) => {
    void clickedRecord;
    void (async () => {
      setIsReorderLoading(true);
      const items = await getReorderList();
      setReorderItems(items);
      setIsReorderLoading(false);
      setShowReorderModal(true);
    })();
  };

  const moveItem = (id: string, target: "top" | "bottom") => {
    setReorderItems((prev) => {
      const currentIndex = prev.findIndex((item) => item._id === id);
      if (currentIndex === -1) return prev;

      const next = [...prev];
      const [item] = next.splice(currentIndex, 1);
      if (target === "top") {
        next.unshift(item);
      } else {
        next.push(item);
      }
      return next;
    });
  };

  const commitReorder = async () => {
    const updates = reorderItems.map((item, index) => ({
      _id: item._id,
      position: index + 1,
    }));

    setIsSavingReorder(true);
    await bulkUpdatePositionHandlerRef.current?.(updates, {
      onSuccess: async () => {
        setShowReorderModal(false);
        setReorderItems([]);
        await refreshList();
      },
      onError: async () => {
        const items = await getReorderList();
        setReorderItems(items);
      },
    });
    setIsSavingReorder(false);
  };

  const getReturnUrl = () => `${location.pathname}${location.search}`;

  const goToCreate = () => {
    const next = new URLSearchParams();
    next.set(CREATE_NODE_TYPE_PARAM, nodeType);
    next.set(QueryNames.RETURN_URL, getReturnUrl());
    if (parentID) {
      next.set(CREATE_PARENT_ID_PARAM, parentID);
    }

    navigate({
      pathname: PageLinks.deliveryLocation.create,
      search: `?${next.toString()}`,
    });
  };

  const goToEdit = (id: string) => {
    const next = new URLSearchParams();
    next.set(QueryNames.RETURN_URL, getReturnUrl());
    navigate({
      pathname: PageLinks.deliveryLocation.edit(id),
      search: `?${next.toString()}`,
    });
  };

  const confirmArchive = (record: IDeliveryLocation) => {
    void (async () => {
      const preview = record?.isActive ? await getPreview(record, "archive") : null;

      MyConfirm({
        title: `${record?.isActive ? "Archive" : "Activate"} ${record?.name}?`,
        content: preview
          ? buildPreviewContent(preview, "Archive")
          : record?.isActive
            ? "This will make the location inactive until you enable it again."
            : "This will make the location active again.",
        okText: record?.isActive ? "Archive" : "Activate",
        cancelText: "Cancel",
        okButtonProps: record?.isActive ? { danger: true } : undefined,
        onOk: async () => {
          await toggleVisibility?.(record?._id, record?.isActive ? "off" : "on", {
            onSuccess: async () => {
              await refreshList();
            },
            onError: async (error) => {
              handleVendorBlocked("archive", error);
            },
          });
        },
      });
    })();
  };

  const confirmDelete = (record: IDeliveryLocation) => {
    void (async () => {
      const preview = await getPreview(record, "delete");

      MyConfirm({
        title: `Delete ${record?.name}?`,
        content: preview ? buildPreviewContent(preview, "Delete") : "This action cannot be undone.",
        okText:
          preview && (preview.childCount > 0 || preview.vendorCount > 0)
            ? "Delete Anyway"
            : "Delete",
        cancelText: "Cancel",
        okButtonProps: { danger: true },
        onOk: async () => {
          await deleteHandler?.(record?._id, {
            onSuccess: async () => {
              await refreshList();
            },
            onError: async (error) => {
              handleVendorBlocked("delete", error);
            },
          });
        },
      });
    })();
  };

  const getNestedLink = (record: IDeliveryLocation) => {
    if (nodeType === DeliveryLocationTypeEnum.COUNTRY) {
      return PageLinks.deliveryLocation.regions(record?._id);
    }

    if (nodeType === DeliveryLocationTypeEnum.REGION && parentID) {
      return PageLinks.deliveryLocation.subZones(parentID, record?._id);
    }

    return "";
  };

  const columns: ITableColumns<IDeliveryLocation>[] = [
    {
      title: "",
      width: 48,
      render: (_, record) =>
        canReorderServiceZone ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openReorderModal(record);
            }}
            className="cursor-pointer rounded-md p-1 text-[#98a2b3] opacity-0 transition-all duration-150 hover:bg-gray-50 hover:text-[#344054] group-hover:opacity-100"
            title={`Reorder ${LEVEL_PLURAL_LABELS[nodeType]}`}
          >
            <FiMenu className="text-base" />
          </button>
        ) : null,
    },
    {
      title: "S.N.",
      render: (_, __, index) => `${index + 1}.`,
    },
    {
      title: LEVEL_LABELS[nodeType],
      render: (_, record) => record?.name,
    },
    ...(nodeType !== DeliveryLocationTypeEnum.COUNTRY
      ? [
          {
            title: "Country",
            render: (_: unknown, record: IDeliveryLocation) =>
              capitalizeFirstLetter(
                record?.resolvedHierarchy?.country?.country || record?.country || "-"
              ),
          },
        ]
      : []),
    ...(nodeType === DeliveryLocationTypeEnum.SUB_ZONE
      ? [
          {
            title: "Region",
            render: (_: unknown, record: IDeliveryLocation) =>
              record?.resolvedHierarchy?.region?.name || "-",
          },
        ]
      : []),
    ...(nodeType !== DeliveryLocationTypeEnum.SUB_ZONE
      ? [
          {
            title: CHILD_COUNT_LABELS[nodeType] || "Child Count",
            render: (_: unknown, record: IDeliveryLocation) => record?.childCount ?? 0,
          },
        ]
      : []),
    {
      title: "Status",
      render: (_, record) => (record?.isActive !== false ? "Active" : "Inactive"),
    },
    {
      title: "More",
      render: (_, record) => {
        const items = [];

        if (nodeType === DeliveryLocationTypeEnum.COUNTRY) {
          items.push({
            label: "View Regions",
            onClick: () => navigate(PageLinks.deliveryLocation.regions(record?._id)),
          });
        }

        if (nodeType === DeliveryLocationTypeEnum.REGION && parentID) {
          items.push({
            label: "View Sub-zones",
            onClick: () => navigate(PageLinks.deliveryLocation.subZones(parentID, record?._id)),
          });
        }

        if (canToggleServiceZone) {
          items.push({
            label: record?.isActive ? "Archive" : "Activate",
            onClick: () => confirmArchive(record),
          });
        }

        if (canUpdateServiceZone) {
          items.push({
            label: "Edit",
            onClick: () => goToEdit(record?._id),
          });
        }

        if (canDeleteServiceZone) {
          items.push({
            label: "Delete",
            onClick: () => confirmDelete(record),
          });
        }

        const nestedLink = getNestedLink(record);

        return (
          <div className="group flex items-center justify-end gap-1">
            {nestedLink ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(nestedLink);
                }}
                className="cursor-pointer rounded-full p-1 text-[#98a2b3] opacity-0 transition-all duration-150 hover:bg-gray-50 hover:text-[#344054] group-hover:opacity-100"
                title="Open details"
              >
                <RightOutlined className="text-[13px] transition-transform duration-150 group-hover:scale-125" />
              </button>
            ) : null}
            <MyMoreOption items={items} />
          </div>
        );
      },
    },
  ];

  return (
    <PageTemplate
      breadcrumb={breadcrumb}
      haveActiveInactiveSwitch
      backLink={backLink}
      title={title}
      titleRightChildren={
        <div className="flex items-center gap-3">
          <Input.Search
            value={searchValue}
            allowClear
            placeholder={`Search ${LEVEL_LABELS[nodeType].toLowerCase()}`}
            onChange={(e) => {
              const value = e.target.value;
              setSearchValue(value);
              if (!value) {
                handleSearch("");
              }
            }}
            onSearch={handleSearch}
          />
          {canCreateServiceZone ? (
            <MyButton
              name="Add"
              size="middle"
              variant="outlined"
              onClick={goToCreate}
              iconType={AppIconType.ADD}
            />
          ) : null}
        </div>
      }
    >
      {isLoading || rows.length ? (
        <MyTable
          isLoading={isLoading}
          columns={columns}
          data={rows}
          pagination={
            paginatedList
              ? {
                  currentPage,
                  totalDocs: paginatedList.totalDocs,
                  onChange: (page) => {
                    updateQueryParams({ [PAGE_PARAM]: String(page) });
                  },
                }
              : undefined
          }
        />
      ) : (
        <EmptyMessageComponent
          message={`No ${isActiveList ? "active" : "inactive"} ${
            LEVEL_PLURAL_LABELS[nodeType]
          } found.`}
        />
      )}

      {blockedAction ? (
        <MyModal
          title={`Cannot ${blockedAction.action} ${blockedAction.locationName}`}
          width={640}
          onCancel={() => setBlockedAction(null)}
        >
          <div className="space-y-4">
            <p className="text-sm text-[#475467]">
              {blockedAction.vendors.length} vendor
              {blockedAction.vendors.length > 1 ? "s are" : " is"} attached to this location.
              Reassign or update them before continuing.
            </p>
            <div className="space-y-3">
              {getVendorPreview(blockedAction.vendors).map((vendor) => (
                <div
                  key={vendor._id}
                  className="rounded-lg border border-[#eaecf0] bg-[#f9fafb] px-4 py-3"
                >
                  <div className="text-sm font-medium text-[#101828]">
                    {vendor?.legalName || vendor?.name}
                  </div>
                  <div className="text-sm text-[#667085]">{vendor?.primaryEmail}</div>
                </div>
              ))}
            </div>
            {blockedAction.vendors.length > 3 ? (
              <p className="text-sm text-[#667085]">
                And {blockedAction.vendors.length - 3} more vendor
                {blockedAction.vendors.length - 3 > 1 ? "s" : ""}.
              </p>
            ) : null}
          </div>
        </MyModal>
      ) : null}

      {showReorderModal ? (
        <MyModal
          title={`Reorder ${title}`}
          width={760}
          onCancel={() => {
            setShowReorderModal(false);
            setReorderItems([]);
          }}
        >
          <div className="space-y-4">
            <p className="text-sm text-[#475467]">
              Drag and swap sibling {LEVEL_PLURAL_LABELS[nodeType]} to update their positions.
            </p>
            <DeliveryLocationSortableGroup
              title={title}
              items={reorderItems}
              emptyLabel={`No ${LEVEL_PLURAL_LABELS[nodeType]} available to reorder.`}
              onReorder={setReorderItems}
              onReorderCommit={() => undefined}
              renderItem={(item) => (
                <div className="flex min-h-[72px] items-center justify-between gap-4 px-4 py-3">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#101828]">{item.name}</div>
                    <div className="text-xs text-[#667085]">
                      Position {reorderItems.findIndex((each) => each._id === item._id) + 1}
                      {item.nodeType !== DeliveryLocationTypeEnum.COUNTRY &&
                      item.resolvedHierarchy?.country?.country
                        ? ` · ${capitalizeFirstLetter(item.resolvedHierarchy.country.country)}`
                        : ""}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MyMoreOption
                      items={[
                        {
                          label: "Move to top",
                          onClick: () => moveItem(item._id, "top"),
                        },
                        {
                          label: "Move to bottom",
                          onClick: () => moveItem(item._id, "bottom"),
                        },
                      ]}
                    />
                    <div className="text-xs text-[#98a2b3]">Drag</div>
                  </div>
                </div>
              )}
            />
            <div className="flex justify-end gap-3">
              <MyButton
                name="Cancel"
                variant="outlined"
                disabled={isSavingReorder}
                onClick={() => {
                  setShowReorderModal(false);
                  setReorderItems([]);
                }}
              />
              <MyButton
                name="Done"
                onClick={() => {
                  void commitReorder();
                }}
                loading={isSavingReorder}
              />
            </div>
          </div>
        </MyModal>
      ) : null}
    </PageTemplate>
  );
}

export default DeliveryLocationLevelTable;
