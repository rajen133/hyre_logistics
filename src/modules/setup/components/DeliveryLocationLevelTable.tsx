import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Input } from "antd";
import {
  EmptyMessageComponent,
  MyButton,
  MyModal,
  MyMoreOption,
  MyTable,
  PageTemplate,
} from "components";
import {
  AppIconType,
  DeliveryLocationTypeEnum,
  ICallbackError,
  IDeliveryLocation,
  IPaginateData,
  IServiceAreaVendorBlocker,
  ITableColumns,
  QueryNames,
} from "interfaces";
import { PageLinks } from "constant";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { DeliveryLocationContext } from "../context";
import { capitalizeFirstLetter } from "utils";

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
  const { isLoading, lists, getListHandler, toggleVisibility, deleteHandler } =
    useContext(DeliveryLocationContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState(searchParams.get(QueryNames.SEARCH) || "");
  const [blockedArchive, setBlockedArchive] = useState<{
    locationName: string;
    vendors: IServiceAreaVendorBlocker[];
  } | null>(null);
  const getListHandlerRef = useRef(getListHandler);

  const isActiveList = searchParams.get(QueryNames.INACTIVE) !== "1";
  const currentPage = Math.max(1, Number(searchParams.get(PAGE_PARAM) || 1));
  const searchQuery = searchParams.get(QueryNames.SEARCH) || "";

  useEffect(() => {
    getListHandlerRef.current = getListHandler;
  }, [getListHandler]);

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

  const handleArchiveBlocked = (error?: ICallbackError) => {
    const payload = getErrorPayload(error);
    const vendors = Array.isArray(payload?.vendors)
      ? (payload.vendors as IServiceAreaVendorBlocker[])
      : [];

    if (!vendors.length) return;

    setBlockedArchive({
      locationName: String(payload?.locationName || "this location"),
      vendors,
    });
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

  const columns: ITableColumns<IDeliveryLocation>[] = [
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
      title: "Position",
      dataIndex: "position",
    },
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

        items.push(
          {
            label: record?.isActive ? "Archive" : "Activate",
            onClick: async () => {
              await toggleVisibility?.(record?._id, record?.isActive ? "off" : "on", {
                onSuccess: async () => {
                  await refreshList();
                },
                onError: async (error) => {
                  handleArchiveBlocked(error);
                },
              });
            },
          },
          {
            label: "Edit",
            onClick: () => goToEdit(record?._id),
          },
          {
            label: "Delete",
            onClick: async () => {
              await deleteHandler?.(record?._id, {
                onSuccess: async () => {
                  await refreshList();
                },
              });
            },
          }
        );

        return <MyMoreOption items={items} />;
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
          <MyButton
            name="Add"
            size="middle"
            variant="outlined"
            onClick={goToCreate}
            iconType={AppIconType.ADD}
          />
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

      {blockedArchive ? (
        <MyModal
          title={`Cannot archive ${blockedArchive.locationName}`}
          width={720}
          onCancel={() => setBlockedArchive(null)}
        >
          <div className="space-y-4">
            <p className="text-sm text-[#475467]">
              This location is still used by vendors. Reassign or update these vendors before
              archiving it.
            </p>
            <MyTable
              columns={[
                {
                  title: "Vendor",
                  render: (_, record: IServiceAreaVendorBlocker) =>
                    record?.legalName || record?.name,
                },
                {
                  title: "Display Name",
                  dataIndex: "name",
                },
                {
                  title: "Primary Email",
                  dataIndex: "primaryEmail",
                },
              ]}
              data={blockedArchive.vendors}
            />
          </div>
        </MyModal>
      ) : null}
    </PageTemplate>
  );
}

export default DeliveryLocationLevelTable;
