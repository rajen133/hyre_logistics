import React, { useEffect, useMemo, useState } from "react";
import { Card, Dropdown, Input, Skeleton } from "antd";
import { EmptyMessageComponent, MyButton, MyMoreOption, MyTable, PageTemplate } from "components";
import { ApiUrl, PageLinks, PAGE_SIZE } from "constant";
import Api from "services/Api";
import TemplatePreviewModal from "../components/TemplatePreviewModal";
import { AppIconType, HumeTemplate } from "interfaces";
import { useNavigate, useSearchParams } from "react-router-dom";
import { usePaginationQuery } from "hooks";

const { getApi } = Api();
const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

function TemplateListPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [templates, setTemplates] = useState<HumeTemplate[]>([]);
  const [totalDocs, setTotalDocs] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [channelTab, setChannelTab] = useState<"all" | "email" | "sms">("all");
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<HumeTemplate | null>(null);
  const {
    page: currentPage,
    pageSize,
    handlePaginationChange,
    resetPagination,
  } = usePaginationQuery();

  const fetchTemplates = async () => {
    try {
      setIsLoading(true);
      const params: Record<string, unknown> = {
        page: currentPage,
        limit: pageSize,
      };
      if (channelTab !== "all") params.channel = channelTab;
      if (search.trim()) params.search = search.trim();
      const res = await getApi(ApiUrl.hume.templates, params);
      const data = res?.data?.docs ?? [];
      const total = Number(res?.data?.totalDocs || 0);
      setTemplates(Array.isArray(data) ? data : []);
      setTotalDocs(total || 0);
      setError(null);
    } catch (err: any) {
      setError(err?.message || "Failed to load templates.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, [channelTab, currentPage, pageSize, search]);

  useEffect(() => {
    // keep input in sync when search is cleared programmatically
    if (!search) setSearchInput("");
  }, [search]);

  useEffect(() => {
    const previewId = searchParams.get("preview");
    if (!previewId) return;
    const target = templates.find((t) => t._id === previewId);
    if (target) {
      setPreviewTemplate(target);
      setPreviewOpen(true);
    } else {
      (async () => {
        try {
          const detail = await getApi(ApiUrl.hume.templateDetails(previewId));
          const tpl = detail?.data || detail;
          if (tpl) {
            setPreviewTemplate(tpl as HumeTemplate);
            setPreviewOpen(true);
          }
        } catch (err) {
          // ignore
        }
      })();
    }
  }, [searchParams, templates]);

  useEffect(() => {
    const previewId = searchParams.get("preview");
    if (!previewId) return;
    const target = templates.find((t) => t._id === previewId);
    if (target) {
      setPreviewTemplate(target);
      setPreviewOpen(true);
    } else {
      (async () => {
        try {
          const detail = await getApi(ApiUrl.hume.templateDetails(previewId));
          const tpl = detail?.data || detail;
          if (tpl) {
            setPreviewTemplate(tpl as HumeTemplate);
            setPreviewOpen(true);
          }
        } catch (err) {}
      })();
    }
  }, [searchParams, templates]);

  const filteredTemplates = templates; // already filtered via API
  const paginatedTemplates = templates;

  const handleOpenPreview = (template: HumeTemplate) => {
    setPreviewTemplate(template);
    setPreviewOpen(true);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev as any);
      next.set("preview", template._id);
      return next;
    });
  };

  const columns = [
    {
      title: "S.N.",
      render: (_: unknown, _record: HumeTemplate, index: number) =>
        (currentPage - 1) * pageSize + index + 1,
      width: 70,
    },
    {
      title: "Template",
      dataIndex: "name",
      render: (value: string) => value || "—",
    },
    {
      title: "Template Code",
      dataIndex: "templateCode",
      render: (value: string, record: HumeTemplate) => (
        <button className="text-blue-600 hover:underline" onClick={() => handleOpenPreview(record)}>
          {value || "—"}
        </button>
      ),
    },
    {
      title: "Channel",
      dataIndex: "channel",
      render: (value: string) => value?.toUpperCase(),
    },
    {
      title: "Status",
      dataIndex: "status",
    },
    {
      title: "Approval",
      dataIndex: "approvedStatus",
    },
    {
      title: "Actions",
      render: (_: unknown, record: HumeTemplate) => (
        <MyMoreOption
          items={[
            {
              label: "View",
              onClick: () => navigate(PageLinks.hume.templateDetail(record._id)),
            },
            {
              label: "Edit",
              onClick: () => navigate(PageLinks.hume.templateEdit(record._id)),
            },
            {
              label: "Archive",
              onClick: () =>
                setTemplates((prev) =>
                  prev.map((item) =>
                    item._id === record._id ? { ...item, status: "archived" } : item
                  )
                ),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <PageTemplate
      title={"Templates"}
      titleRightChildren={
        <Dropdown
          trigger={["click"]}
          menu={{
            items: [
              {
                key: "email",
                label: "Email Template",
                onClick: () => navigate(PageLinks.hume.templateCreateChannel("email")),
              },
              {
                key: "sms",
                label: "SMS Template",
                onClick: () => navigate(PageLinks.hume.templateCreateChannel("sms")),
              },
            ],
          }}
        >
          <div>
            <MyButton name={"Create Template"} iconType={AppIconType.ADD} />
          </div>
        </Dropdown>
      }
      transparentPage
    >
      <div className="flex flex-col gap-4 h-full min-h-0">
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
        )}
        <Card className="rounded-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              {["all", "email", "sms"].map((ch) => (
                <button
                  key={ch}
                  className={`px-4 py-2 rounded-full text-sm border ${
                    channelTab === ch
                      ? "bg-black text-white border-black"
                      : "bg-white text-gray-700 border-gray-200"
                  }`}
                  onClick={() => {
                    setChannelTab(ch as any);
                    resetPagination();
                  }}
                >
                  {ch === "all" ? "All" : ch.toUpperCase()}
                </button>
              ))}
            </div>
            <Input.Search
              placeholder="Search by template code or name"
              value={searchInput}
              onChange={(e) => {
                const next = e.target.value;
                setSearchInput(next);
                if (!next) {
                  // clear should immediately remove filter
                  setSearch("");
                  resetPagination();
                }
              }}
              onSearch={(value) => {
                setSearch(value || "");
                resetPagination();
              }}
              className="max-w-md"
            />
          </div>
        </Card>
        <Card className="rounded-2xl flex-1 min-h-0" bodyStyle={{ height: "100%" }}>
          {isLoading ? (
            <Skeleton active paragraph={{ rows: 6 }} />
          ) : filteredTemplates.length === 0 ? (
            <EmptyMessageComponent
              message="No templates found yet."
              navigateTo={PageLinks.hume.templateCreateChannel("email")}
            />
          ) : (
            <div className="h-full min-h-0 flex flex-col">
              <MyTable
                columns={columns}
                data={paginatedTemplates}
                pagination={{
                  currentPage,
                  totalDocs,
                  pageSize,
                  pageSizeOptions: PAGE_SIZE_OPTIONS,
                  showSizeChanger: true,
                  onChange: (page, nextPageSize) => handlePaginationChange(page, nextPageSize),
                }}
              />
            </div>
          )}
        </Card>
      </div>

      <TemplatePreviewModal
        open={previewOpen}
        templateId={previewTemplate?._id}
        templateMeta={previewTemplate}
        onClose={() => {
          setPreviewOpen(false);
          setPreviewTemplate(null);
          setSearchParams((prev) => {
            const next = new URLSearchParams(prev as any);
            next.delete("preview");
            return next;
          });
        }}
      />
    </PageTemplate>
  );
}

export default TemplateListPage;
