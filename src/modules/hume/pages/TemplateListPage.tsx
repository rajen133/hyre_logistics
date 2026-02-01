import React, { useEffect, useMemo, useState } from "react";
import { Card, Dropdown, Input, Skeleton } from "antd";
import { EmptyMessageComponent, MyButton, MyMoreOption, MyTable, PageTemplate } from "components";
import { ApiUrl, PageLinks, PAGE_SIZE } from "constant";
import Api from "services/Api";
import TemplatePreviewModal from "../components/TemplatePreviewModal";
import { AppIconType, HumeTemplate } from "interfaces";
import { useNavigate, useSearchParams } from "react-router-dom";
import clsx from "clsx";

const { getApi } = Api();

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
  const [currentPage, setCurrentPage] = useState(1);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<HumeTemplate | null>(null);

  const fetchTemplates = async () => {
    try {
      setIsLoading(true);
      const params: Record<string, unknown> = {
        page: currentPage,
        limit: PAGE_SIZE,
      };
      if (channelTab !== "all") params.channel = channelTab;
      if (search.trim()) params.search = search.trim();
      const res = await getApi(ApiUrl.hume.templates, params);
      const data = Array.isArray(res)
        ? res
        : Array.isArray(res?.data?.docs)
          ? res?.data?.docs
          : Array.isArray(res?.data)
            ? res?.data
            : [];
      const total =
        res?.data?.totalDocs ?? res?.data?.total ?? res?.totalDocs ?? Array.isArray(data)
          ? data.length
          : 0;
      setTemplates(Array.isArray(data) ? data : []);
      setTotalDocs(typeof total === "number" ? total : Array.isArray(data) ? data.length : 0);
      setError(null);
    } catch (err: any) {
      setError(err?.message || "Failed to load templates.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, [channelTab, currentPage, search]);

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
        (currentPage - 1) * PAGE_SIZE + index + 1,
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
      <div className="flex flex-col gap-4">
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
        )}
        <Card className="rounded-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              {["all", "email", "sms"].map((ch) => (
                <button
                  key={ch}
                  className={clsx(
                    "px-4 py-2 rounded-full text-sm border",
                    channelTab === ch
                      ? "bg-black text-white border-black"
                      : "bg-white text-gray-700 border-gray-200"
                  )}
                  onClick={() => {
                    setChannelTab(ch as any);
                    setCurrentPage(1);
                  }}
                >
                  {ch === "all" ? "All" : ch.toUpperCase()}
                </button>
              ))}
            </div>
            <Input.Search
              allowClear
              placeholder="Search by template code or name"
              value={searchInput}
              onChange={(e) => {
                const next = e.target.value;
                setSearchInput(next);
                if (!next) {
                  // clear should immediately remove filter
                  setSearch("");
                  setCurrentPage(1);
                }
              }}
              onSearch={(value) => {
                setSearch(value || "");
                setCurrentPage(1);
              }}
              className="max-w-md"
            />
          </div>
        </Card>
        <Card className="rounded-2xl">
          {isLoading ? (
            <Skeleton active paragraph={{ rows: 6 }} />
          ) : filteredTemplates.length === 0 ? (
            <EmptyMessageComponent
              message="No templates found yet."
              navigateTo={PageLinks.hume.templateCreateChannel("email")}
            />
          ) : (
            <MyTable
              columns={columns}
              data={paginatedTemplates}
              pagination={{
                currentPage,
                totalDocs,
                onChange: (page) => setCurrentPage(page),
              }}
            />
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
