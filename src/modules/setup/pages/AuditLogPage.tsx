import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CheckOutlined, CopyOutlined } from "@ant-design/icons";
import { Button, DatePicker, Input, Pagination, Popover, Select, Skeleton, Table, Tag } from "antd";
import dayjs from "dayjs";
import moment from "moment";
import { useSearchParams } from "react-router-dom";
import {
  AppIconType,
  AuditLogDocument,
  AuditLogListDocument,
  AuditLogListResponse,
  EntityAuditLogEnum,
  ITableColumns,
  KycStatusEnum,
  QueryNames,
} from "interfaces";
import { ApiUrl, PAGE_SIZE, PageLinks } from "constant";
import Api from "services/Api";
import { EmptyMessageComponent, FilterAdjustIcon, PageTemplate } from "components";
import { useApiManager, usePaginationQuery } from "hooks";
import { getIconsHandler } from "utils";

const { getApi } = Api();

type DateRangePreset = "7d" | "14d" | "30d" | "custom";

const PRESET_OPTIONS: Array<{ label: string; value: DateRangePreset; days: number }> = [
  { label: "7 days", value: "7d", days: 7 },
  { label: "14 days", value: "14d", days: 14 },
  { label: "30 days", value: "30d", days: 30 },
];

const FILTERED_MODULES = new Set([
  EntityAuditLogEnum.CONTACT_LIST,
  EntityAuditLogEnum.CONTACT,
  EntityAuditLogEnum.CONTACT_SEGMENT,
  EntityAuditLogEnum.CONTACT_TEMPLATE,
  EntityAuditLogEnum.CAMPAIGN,
  EntityAuditLogEnum.CAMPAIGN_REPORT,
  EntityAuditLogEnum.TEMPLATE,
  EntityAuditLogEnum.API_KEY,
  EntityAuditLogEnum.TXN_REPORT,
  EntityAuditLogEnum.SENDER_IDENTITIES,
  EntityAuditLogEnum.MESSAGE_PREFERENCE,
  EntityAuditLogEnum.JOB,
  EntityAuditLogEnum.TAG,
  EntityAuditLogEnum.BOUNCE_GUARD,
  EntityAuditLogEnum.TEST_MESSAGE,
]);

const CARRIER_MODULES = new Set([
  EntityAuditLogEnum.VENDOR,
  EntityAuditLogEnum.VENDOR_SETTINGS,
  EntityAuditLogEnum.VENDOR_STAFF,
  EntityAuditLogEnum.VENDOR_BADGE,
  EntityAuditLogEnum.VENDOR_DESIGNATION,
  EntityAuditLogEnum.VENDOR_CARRIER,
  EntityAuditLogEnum.DELIVERY_LOCATION,
  EntityAuditLogEnum.PACKAGE,
  EntityAuditLogEnum.PACKAGE_TYPE,
  EntityAuditLogEnum.COMMODITY,
  EntityAuditLogEnum.CONSIGNEE,
  EntityAuditLogEnum.COURIER_RATE,
  EntityAuditLogEnum.RESTRICTED_GROUP,
  EntityAuditLogEnum.RESTRICTED_ITEM,
  EntityAuditLogEnum.WITHDRAW,
  EntityAuditLogEnum.REFUND,
  EntityAuditLogEnum.PAYMENT,
]);

const humanize = (value?: string | null) => {
  if (!value) return "-";
  return value
    .toString()
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const formatCellValue = (value: unknown) => {
  if (value === undefined || value === null || value === "") return "-";
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
};

const truncateMiddle = (value?: string | null, head = 8, tail = 6) => {
  if (!value) return "-";
  const text = String(value);
  if (text.length <= head + tail + 3) return text;
  return `${text.slice(0, head)}...${text.slice(-tail)}`;
};

const getAuditRowKey = (record: AuditLogListDocument) =>
  record?._id || record?.id || record?.auditId || "";

const getUserLabel = (user?: AuditLogDocument["userId"]) => {
  if (!user) return "-";
  if (typeof user === "string") return user;
  const fullName = [user?.name?.first, user?.name?.last].filter(Boolean).join(" ").trim();
  return fullName || user?.email || user?.username || user?._id || "-";
};

const getTagColor = (value?: string | null, fallback = "blue") => {
  if (!value) return fallback;
  const normalized = value.toUpperCase();
  if (normalized === "SUCCESS" || normalized === "DONE") return "green";
  if (normalized === "FAILED" || normalized === "ERROR" || normalized === "REJECTED") return "red";
  if (normalized.includes("DELETE") || normalized.includes("REJECT")) return "red";
  if (normalized.includes("CREATE") || normalized.includes("UPDATE")) return "blue";
  if (normalized.includes("LOGIN") || normalized.includes("READ")) return "cyan";
  return fallback;
};

const startOfDay = (value: string) => dayjs(value).startOf("day").format("YYYY-MM-DD");
const endOfDay = (value: string) => dayjs(value).endOf("day").format("YYYY-MM-DD");

const getResponseData = <T,>(response: any): T =>
  (response?.data?.data || response?.data?.payload || response?.data || {}) as T;

function AuditLogPage() {
  const { page, pageSize, handlePaginationChange } = usePaginationQuery({
    pageSizeOptions: [10, 20, 50],
  });
  const [searchParams, setSearchParams] = useSearchParams();

  const currentSearch = searchParams.get(QueryNames.SEARCH) || "";
  const currentEntity = searchParams.get("entity") || "";
  const currentPreset = (searchParams.get("range") as DateRangePreset | null) || "7d";
  const currentStartDate = searchParams.get("startDate") || "";
  const currentEndDate = searchParams.get("endDate") || "";
  const currentDetailId = searchParams.get("detailId") || "";

  const [isLoading, setIsLoading] = useState(true);
  const [lists, setLists] = useState<AuditLogListResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [detailById, setDetailById] = useState<Record<string, AuditLogDocument>>({});
  const [detailLoadingById, setDetailLoadingById] = useState<Record<string, boolean>>({});
  const [detailErrorById, setDetailErrorById] = useState<Record<string, string | null>>({});
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchDraft, setSearchDraft] = useState(currentSearch);
  const [entityDraft, setEntityDraft] = useState(currentEntity);
  const [fromDraft, setFromDraft] = useState(currentStartDate);
  const [toDraft, setToDraft] = useState(currentEndDate);
  const isMountedRef = useRef(true);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    setSearchDraft(currentSearch);
    setEntityDraft(currentEntity);
    setFromDraft(currentStartDate);
    setToDraft(currentEndDate);
  }, [currentSearch, currentEntity, currentStartDate, currentEndDate]);

  useEffect(() => {
    if (!currentDetailId) return;
    void loadAuditLogDetail(currentDetailId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentDetailId]);

  const applyQuery = (next: {
    search?: string;
    entity?: string;
    range?: DateRangePreset;
    startDate?: string;
    endDate?: string;
  }) => {
    const params = new URLSearchParams(searchParams);
    const mergeParam = (key: string, value?: string) => {
      if (value && value.trim()) {
        params.set(key, value.trim());
      } else {
        params.delete(key);
      }
    };

    mergeParam(QueryNames.SEARCH, next.search);
    mergeParam("entity", next.entity);
    if (next.range) params.set("range", next.range);
    else params.delete("range");
    mergeParam("startDate", next.startDate);
    mergeParam("endDate", next.endDate);
    params.set(QueryNames.PAGE, "1");
    params.set(QueryNames.PAGE_SIZE, String(pageSize));
    setSearchParams(params, { replace: true });
  };

  const setDetailQuery = useCallback(
    (detailId?: string) => {
      const params = new URLSearchParams(searchParams);
      if (detailId && detailId.trim()) {
        params.set("detailId", detailId.trim());
      } else {
        params.delete("detailId");
      }
      setSearchParams(params, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  const clearFilters = () => {
    const params = new URLSearchParams(searchParams);
    params.delete(QueryNames.SEARCH);
    params.delete("entity");
    params.delete("range");
    params.delete("startDate");
    params.delete("endDate");
    params.set(QueryNames.PAGE, "1");
    params.set(QueryNames.PAGE_SIZE, String(pageSize));
    setSearchParams(params, { replace: true });
    setSearchDraft("");
    setEntityDraft("");
    setFromDraft("");
    setToDraft("");
    setIsFilterOpen(false);
  };

  const normalizedPresetRange = useMemo(() => {
    if (currentPreset === "custom") {
      return {
        startDate: currentStartDate,
        endDate: currentEndDate,
        needsNormalization: false,
      };
    }

    const preset = PRESET_OPTIONS.find((item) => item.value === currentPreset) || PRESET_OPTIONS[0];
    const startDate = startOfDay(moment().subtract(preset.days, "days").format("YYYY-MM-DD"));
    const endDate = endOfDay(moment().format("YYYY-MM-DD"));

    return {
      startDate,
      endDate,
      needsNormalization: currentStartDate !== startDate || currentEndDate !== endDate,
    };
  }, [currentPreset, currentStartDate, currentEndDate]);

  useEffect(() => {
    if (!normalizedPresetRange.needsNormalization) return;

    applyQuery({
      search: currentSearch,
      entity: currentEntity,
      range: currentPreset,
      startDate: normalizedPresetRange.startDate,
      endDate: normalizedPresetRange.endDate,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    normalizedPresetRange.needsNormalization,
    normalizedPresetRange.startDate,
    normalizedPresetRange.endDate,
    currentSearch,
    currentEntity,
    currentPreset,
  ]);

  useEffect(() => {
    if (normalizedPresetRange.needsNormalization) return;

    let isCancelled = false;

    const fetchAuditLogs = async () => {
      try {
        if (isMountedRef.current) {
          setIsLoading(true);
        }
        const query: Record<string, unknown> = { page, pageSize };
        if (currentSearch.trim()) query.search = currentSearch.trim();
        if (currentEntity.trim()) query.entity = currentEntity.trim();
        if (normalizedPresetRange.startDate.trim())
          query.startDate = normalizedPresetRange.startDate.trim();
        if (normalizedPresetRange.endDate.trim())
          query.endDate = normalizedPresetRange.endDate.trim();

        const res = await getApi(ApiUrl.auditLog.get_list, query);
        if (!isCancelled && isMountedRef.current) {
          setLists(getResponseData<AuditLogListResponse>(res));
          setError(null);
        }
      } catch (err: any) {
        if (!isCancelled && isMountedRef.current) {
          setError(err?.message || "Failed to load audit logs.");
        }
      } finally {
        if (!isCancelled && isMountedRef.current) {
          setIsLoading(false);
        }
      }
    };

    void fetchAuditLogs();
    return () => {
      isCancelled = true;
    };
  }, [
    page,
    pageSize,
    currentSearch,
    currentEntity,
    normalizedPresetRange.needsNormalization,
    normalizedPresetRange.startDate,
    normalizedPresetRange.endDate,
  ]);

  const moduleOptions = useMemo(() => {
    const allowed = Object.values(EntityAuditLogEnum).filter(
      (value) => !FILTERED_MODULES.has(value)
    );
    const courierModules = allowed.filter((value) => CARRIER_MODULES.has(value));
    const generalModules = allowed.filter((value) => !CARRIER_MODULES.has(value));

    return [
      { label: "All", value: "" },
      {
        label: "Courier",
        options: courierModules.map((value) => ({ label: humanize(value), value })),
      },
      {
        label: "General",
        options: generalModules.map((value) => ({ label: humanize(value), value })),
      },
    ];
  }, []);

  const activePreset = currentPreset === "custom" ? null : currentPreset;
  const isFilterDirty = Boolean(currentSearch || currentEntity || currentPreset === "custom");

  const loadAuditLogDetail = useCallback(
    async (auditLogID: string) => {
      if (!auditLogID || detailById[auditLogID] || detailLoadingById[auditLogID]) return;

      setDetailLoadingById((prev) => ({ ...prev, [auditLogID]: true }));
      setDetailErrorById((prev) => ({ ...prev, [auditLogID]: null }));

      try {
        const res = await getApi(ApiUrl.auditLog.get_detail(auditLogID));
        if (!isMountedRef.current) return;

        setDetailById((prev) => ({
          ...prev,
          [auditLogID]: getResponseData<AuditLogDocument>(res),
        }));
      } catch (err: any) {
        if (!isMountedRef.current) return;

        setDetailErrorById((prev) => ({
          ...prev,
          [auditLogID]: err?.message || "Failed to load audit log detail.",
        }));
      } finally {
        if (isMountedRef.current) {
          setDetailLoadingById((prev) => ({ ...prev, [auditLogID]: false }));
        }
      }
    },
    [detailById, detailLoadingById]
  );

  const expandedRowKeys = currentDetailId ? [currentDetailId] : [];

  const columns = useMemo<ITableColumns<AuditLogListDocument>[]>(
    () => [
      {
        title: "",
        key: "expand",
        width: 44,
        render: (_value, record) => {
          const rowKey = getAuditRowKey(record);
          const expanded = currentDetailId === rowKey;
          const ChevronIcon = getIconsHandler(AppIconType.RIGHT_ARROW);
          return (
            <button
              type="button"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:bg-slate-50"
              onClick={(event) => {
                event.stopPropagation();
                if (expanded) {
                  setDetailQuery();
                  return;
                }
                setDetailQuery(rowKey);
                void loadAuditLogDetail(rowKey);
              }}
            >
              <ChevronIcon
                className={`text-[16px] transition-transform ${expanded ? "rotate-90" : ""}`}
              />
            </button>
          );
        },
      },
      {
        title: "Date",
        width: 190,
        render: (_value, record) => (
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-900">
              {record?.createdAt ? moment(record.createdAt).format("YYYY-MM-DD HH:mm") : "-"}
            </span>
            <span className="text-xs text-slate-500">
              {record?.createdAt ? moment(record.createdAt).fromNow() : "-"}
            </span>
          </div>
        ),
      },
      {
        title: "Description",
        width: 320,
        render: (_value, record) => (
          <div className="max-w-[320px]">
            <p className="truncate text-sm font-medium text-slate-900">
              {record?.description || "-"}
            </p>
          </div>
        ),
      },
      {
        title: "Module",
        width: 180,
        render: (_value, record) => (
          <Tag color="geekblue" className="m-0 border-0 px-2 py-1">
            {humanize(record?.entity)}
          </Tag>
        ),
      },
      {
        title: "User",
        width: 200,
        render: (_value, record) => (
          <span className="text-sm text-slate-700">{getUserLabel(record?.userId)}</span>
        ),
      },
      {
        title: "Action",
        width: 160,
        render: (_value, record) => (
          <Tag color={getTagColor(record?.action)} className="m-0 border-0 px-2 py-1">
            {humanize(record?.action)}
          </Tag>
        ),
      },
      {
        title: "Status",
        width: 120,
        render: (_value, record) => (
          <Tag color={getTagColor(record?.status, "default")} className="m-0 border-0 px-2 py-1">
            {humanize(record?.status)}
          </Tag>
        ),
      },
    ],
    [currentDetailId, loadAuditLogDetail, setDetailQuery]
  );

  return (
    <PageTemplate backLink={PageLinks.dashboard.more} title={"Audit Log"}>
      <div className="flex h-full min-h-0 flex-col gap-4">
        {error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="flex items-center justify-end gap-2">
          <div className="inline-flex h-10 items-stretch gap-0 rounded-[12px] bg-[#F5F5F5] p-1">
            {PRESET_OPTIONS.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() =>
                  applyQuery({
                    search: currentSearch,
                    entity: currentEntity,
                    range: preset.value,
                    startDate: startOfDay(
                      moment().subtract(preset.days, "days").format("YYYY-MM-DD")
                    ),
                    endDate: endOfDay(moment().format("YYYY-MM-DD")),
                  })
                }
                className={`flex h-full min-w-[104px] items-center justify-center rounded-[9px] px-3 text-[15px] font-normal leading-none transition ${
                  activePreset === preset.value
                    ? "bg-[#60CF19] text-white shadow-[0px_2px_6px_rgba(96,207,25,0.25)]"
                    : "bg-transparent text-[#111111] hover:bg-white/80"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <Popover
            trigger="click"
            placement="bottomRight"
            open={isFilterOpen}
            onOpenChange={setIsFilterOpen}
            content={
              <div className="w-[260px] rounded-[24px] bg-white p-4 shadow-[0px_20px_40px_rgba(15,23,42,0.12)]">
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Search</label>
                    <Input
                      allowClear
                      value={searchDraft}
                      placeholder="Search audit id, route, request id"
                      onChange={(event) => setSearchDraft(event.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">From *</label>
                    <DatePicker
                      allowClear
                      value={fromDraft ? dayjs(fromDraft) : null}
                      className="w-full"
                      placeholder="Select date"
                      onChange={(value) => setFromDraft(value ? value.format("YYYY-MM-DD") : "")}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">To *</label>
                    <DatePicker
                      allowClear
                      value={toDraft ? dayjs(toDraft) : null}
                      className="w-full"
                      placeholder="Select date"
                      onChange={(value) => setToDraft(value ? value.format("YYYY-MM-DD") : "")}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Module</label>
                    <Select
                      allowClear
                      showSearch
                      className="w-full"
                      placeholder="All"
                      value={entityDraft || undefined}
                      options={moduleOptions}
                      optionFilterProp="label"
                      onChange={(value) => setEntityDraft(value || "")}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const keepPreset =
                        fromDraft === currentStartDate && toDraft === currentEndDate;
                      applyQuery({
                        search: searchDraft,
                        entity: entityDraft,
                        range: keepPreset ? currentPreset : "custom",
                        startDate: fromDraft || currentStartDate,
                        endDate: toDraft || currentEndDate,
                      });
                      setIsFilterOpen(false);
                    }}
                    className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-black px-4 text-sm font-medium text-white transition hover:bg-slate-800"
                  >
                    Filter
                  </button>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    Clear
                  </button>
                </div>
              </div>
            }
          >
            <Button
              type="default"
              size="small"
              className={`!flex !h-10 !w-10 !items-center !justify-center !rounded-lg !border !shadow-none ${
                isFilterDirty
                  ? "!border-black !bg-black !text-white"
                  : "!border-slate-200 !bg-white !text-slate-700 hover:!bg-slate-50"
              }`}
              icon={<FilterAdjustIcon className="text-[16px]" />}
              title="Filters"
            />
          </Popover>
        </div>

        <div className="flex-1 min-h-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0px_16px_40px_rgba(15,23,42,0.06)]">
          {isLoading && !lists ? (
            <div className="p-5">
              <Skeleton active paragraph={{ rows: 6 }} />
            </div>
          ) : lists?.docs?.length ? (
            <div className="flex h-full min-h-0 flex-col">
              <div className="flex-1 min-h-0 overflow-auto">
                <Table
                  rowKey={(record) => getAuditRowKey(record)}
                  loading={isLoading}
                  dataSource={lists?.docs || []}
                  columns={columns}
                  pagination={false}
                  rowClassName={() => "cursor-pointer align-top"}
                  expandable={{
                    expandedRowKeys,
                    expandRowByClick: true,
                    showExpandColumn: false,
                    expandedRowRender: (record) => {
                      const rowKey = getAuditRowKey(record);
                      return (
                        <AuditLogExpandedRow
                          record={record}
                          detail={detailById[rowKey]}
                          isLoading={detailLoadingById[rowKey]}
                          error={detailErrorById[rowKey] || null}
                          onRetry={() => void loadAuditLogDetail(rowKey)}
                        />
                      );
                    },
                    onExpand: (expanded, record) => {
                      const rowKey = getAuditRowKey(record);
                      if (expanded) {
                        setDetailQuery(rowKey);
                        void loadAuditLogDetail(rowKey);
                      } else {
                        setDetailQuery();
                      }
                    },
                  }}
                />
              </div>

              <div className="mt-auto flex shrink-0 justify-end border-t border-slate-100 px-3 py-3">
                <Pagination
                  current={page}
                  pageSize={pageSize || PAGE_SIZE}
                  total={lists?.totalDocs || 0}
                  responsive
                  showSizeChanger
                  onChange={(nextPage, nextPageSize) => {
                    handlePaginationChange(nextPage, nextPageSize);
                  }}
                  showTotal={(total, range) => `${range[0]}-${range[1]} of ${total}`}
                />
              </div>
            </div>
          ) : (
            <div className="p-6">
              <EmptyMessageComponent message={"No audit logs found"} />
            </div>
          )}
        </div>
      </div>
    </PageTemplate>
  );
}

function AuditLogExpandedRow({
  record,
  detail,
  isLoading,
  error,
  onRetry,
}: {
  record: AuditLogListDocument;
  detail?: AuditLogDocument | null;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}) {
  const { getFilesHandler } = useApiManager();
  const CheckIcon = getIconsHandler(AppIconType.CHECK);
  const CloseIcon = getIconsHandler(AppIconType.CLOSE);
  const resolvedRecord = detail || (record as unknown as AuditLogDocument);
  const user =
    typeof resolvedRecord?.userId === "object" && resolvedRecord.userId
      ? resolvedRecord.userId
      : null;

  if (isLoading || (!detail && !error)) {
    return <AuditLogDetailSkeleton />;
  }

  if (error) {
    return (
      <div className="bg-slate-50 px-4 py-4">
        <div className="rounded-2xl border border-red-100 bg-white p-4 text-sm text-red-600 shadow-sm">
          <div className="font-medium">Failed to load audit log detail.</div>
          <div className="mt-1 text-red-500">{error}</div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 inline-flex h-9 items-center justify-center rounded-full border border-red-200 bg-red-50 px-4 text-sm font-medium text-red-700 transition hover:bg-red-100"
            >
              Retry
            </button>
          )}
        </div>
      </div>
    );
  }

  const eventTime = resolvedRecord?.createdAt
    ? moment(resolvedRecord.createdAt).format("MMM D, YYYY, h:mm A")
    : "-";
  const relativeTime = resolvedRecord?.createdAt ? moment(resolvedRecord.createdAt).fromNow() : "-";
  const isKycVerified = user?.kycStatus === KycStatusEnum.VERIFIED;

  return (
    <div className="bg-slate-50 px-4 py-4">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0px_16px_40px_rgba(15,23,42,0.06)]">
        <div className="border-b border-slate-100 px-4 py-3 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Event detail
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {resolvedRecord?.description || "Audit event"}
              </p>
            </div>
            <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              {humanize(resolvedRecord?.entity)}
            </div>
          </div>
        </div>

        <div className="grid gap-0 xl:grid-cols-[1fr_0.9fr]">
          <div className="border-b border-slate-100 p-4 xl:border-b-0 xl:border-r">
            <div className="grid gap-3 md:grid-cols-2">
              <DetailSectionItem
                label="Time"
                value={eventTime}
                helper={relativeTime}
                surface="flat"
              />
              <DetailSectionItem
                label="Audit ID"
                value={truncateMiddle(resolvedRecord?.auditId, 10, 8)}
                copyValue={resolvedRecord?.auditId || undefined}
                surface="flat"
              />
              <DetailSectionItem
                label="User Agent"
                value={resolvedRecord?.userAgent || "-"}
                span={2}
                surface="flat"
              />
            </div>
          </div>

          <div className="p-4">
            {user ? (
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 p-4">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-slate-200 via-emerald-200 to-slate-200" />
                <div className="flex items-start gap-4 pt-1">
                  <CompactUserAvatar
                    displayPicture={user?.displayPicture}
                    fallback={
                      user?.name?.first?.[0] || user?.name?.last?.[0] || user?.email?.[0] || "U"
                    }
                    getFilesHandler={getFilesHandler}
                  />

                  <div className="min-w-0 flex-1">
                    <div className="truncate text-base font-semibold leading-6 text-slate-900">
                      {[user?.name?.first, user?.name?.last].filter(Boolean).join(" ") || "-"}
                    </div>
                    <div className="mt-1 truncate text-sm text-slate-500">{user?.email || "-"}</div>
                    <div className="mt-0.5 truncate text-sm text-slate-500">
                      {user?.phone || "-"}
                    </div>

                    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                        KYC
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                          isKycVerified ? "text-emerald-600" : "text-red-600"
                        }`}
                      >
                        {isKycVerified ? (
                          <CheckIcon className="text-[12px]" />
                        ) : (
                          <CloseIcon className="text-[12px]" />
                        )}
                        {isKycVerified ? "Verified" : "Not Verified"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-sm text-slate-600">
                {getUserLabel(resolvedRecord?.userId)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function AuditLogDetailSkeleton() {
  return (
    <div className="bg-slate-50 px-4 py-4">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0px_16px_40px_rgba(15,23,42,0.06)]">
        <div className="border-b border-slate-100 px-4 py-3 sm:px-5">
          <Skeleton active title={false} paragraph={{ rows: 1 }} />
        </div>
        <div className="grid gap-0 xl:grid-cols-[1fr_0.9fr]">
          <div className="border-b border-slate-100 p-4 xl:border-b-0 xl:border-r">
            <Skeleton active title={false} paragraph={{ rows: 3 }} />
          </div>
          <div className="p-4">
            <Skeleton active title={false} paragraph={{ rows: 4 }} />
          </div>
        </div>
        <div className="border-t border-slate-100 bg-slate-50/60 px-4 py-4 sm:px-5">
          <Skeleton active title={false} paragraph={{ rows: 1 }} />
        </div>
      </div>
    </div>
  );
}

function DetailSectionItem({
  label,
  value,
  helper,
  copyValue,
  span = 1,
  surface = "soft",
}: {
  label: string;
  value: unknown;
  helper?: string;
  copyValue?: string;
  span?: 1 | 2;
  surface?: "soft" | "flat";
}) {
  const [copied, setCopied] = useState(false);
  const displayValue = formatCellValue(value);
  const isCopyable = typeof copyValue === "string" && copyValue.trim().length > 0;

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 1100);
    return () => clearTimeout(timeout);
  }, [copied]);

  const copyWithFallback = async (text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // fall through
      }
    }

    if (typeof document === "undefined") return false;

    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    textArea.style.pointerEvents = "none";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    let copiedText = false;
    try {
      copiedText = document.execCommand("copy");
    } finally {
      document.body.removeChild(textArea);
    }

    return copiedText;
  };

  return (
    <div
      className={`relative rounded-2xl border px-4 py-3 ${
        surface === "flat" ? "border-slate-200 bg-white" : "border-slate-200 bg-slate-50/80"
      } ${span === 2 ? "sm:col-span-2" : ""}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            {label}
          </div>
          <div className="mt-1 break-words text-sm font-medium text-slate-900">{displayValue}</div>
          {helper && <div className="mt-1 text-xs text-slate-500">{helper}</div>}
        </div>
        {isCopyable && (
          <button
            type="button"
            onClick={() => {
              void copyWithFallback(copyValue).then((didCopy) => {
                if (didCopy) setCopied(true);
              });
            }}
            title={copied ? "Copied" : "Copy"}
            className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            {copied ? <CheckOutlined className="text-green-600" /> : <CopyOutlined />}
          </button>
        )}
      </div>
    </div>
  );
}

function SummaryChip({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "blue" | "green" | "violet" | "slate";
}) {
  const toneClasses: Record<typeof tone, string> = {
    blue: "border-blue-100 bg-blue-50 text-blue-700",
    green: "border-emerald-100 bg-emerald-50 text-emerald-700",
    violet: "border-violet-100 bg-violet-50 text-violet-700",
    slate: "border-slate-200 bg-white text-slate-700",
  };

  return (
    <div className={`rounded-2xl border px-4 py-3 ${toneClasses[tone]}`}>
      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-80">
        {label}
      </div>
      <div className="mt-1 truncate text-sm font-semibold">{value}</div>
    </div>
  );
}

function CompactUserAvatar({
  displayPicture,
  fallback,
  getFilesHandler,
}: {
  displayPicture?: string;
  fallback: string;
  getFilesHandler: (path: string[]) => Promise<string[]>;
}) {
  const [avatarUrl, setAvatarUrl] = useState("");

  useEffect(() => {
    let mounted = true;

    const loadAvatar = async () => {
      if (!displayPicture) {
        if (mounted) setAvatarUrl("");
        return;
      }

      try {
        const [url] = await getFilesHandler([displayPicture]);
        if (mounted) setAvatarUrl(url || "");
      } catch {
        if (mounted) setAvatarUrl("");
      }
    };

    void loadAvatar();

    return () => {
      mounted = false;
    };
  }, [displayPicture, getFilesHandler]);

  if (avatarUrl) {
    return (
      <div className="relative h-16 w-16 shrink-0 rounded-2xl bg-slate-100 p-0.5 shadow-sm ring-1 ring-white">
        <img
          src={avatarUrl}
          alt="User avatar"
          className="h-full w-full rounded-[14px] object-cover"
        />
      </div>
    );
  }

  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-lg font-semibold text-white shadow-sm ring-1 ring-white">
      {String(fallback || "U")
        .charAt(0)
        .toUpperCase()}
    </div>
  );
}

export default AuditLogPage;
