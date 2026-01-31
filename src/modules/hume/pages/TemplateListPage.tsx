import React, { useEffect, useMemo, useState } from "react";
import { Card, Dropdown, Input, Modal, Skeleton, Tag } from "antd";
import { EmptyMessageComponent, MyButton, MyMoreOption, MyTable, PageTemplate } from "components";
import { ApiUrl, PageLinks, PAGE_SIZE } from "constant";
import Api from "services/Api";
import { AppIconType, HumeTemplate } from "interfaces";
import { useNavigate } from "react-router-dom";
import clsx from "clsx";

const { getApi } = Api();

function TemplateListPage() {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState<HumeTemplate[]>([]);
  const [totalDocs, setTotalDocs] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [channelTab, setChannelTab] = useState<"all" | "email" | "sms">("all");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<HumeTemplate | null>(null);
  const [previewContent, setPreviewContent] = useState<string>("");
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [previewLoading, setPreviewLoading] = useState(false);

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

  const filteredTemplates = templates; // already filtered via API
  const paginatedTemplates = templates;

  const handleOpenPreview = async (template: HumeTemplate) => {
    setPreviewTemplate(template);
    setPreviewContent("");
    setPreviewUrl("");
    setPreviewLoading(true);
    setPreviewOpen(true);
    try {
      const detail = await getApi(ApiUrl.hume.templateDetails(template._id));
      const tpl = detail?.data || detail || template;
      // Prefer fetching from storageKey
      if (tpl?.templateStorageKey) {
        const presigned = await getApi(ApiUrl.file.fetch_hume, { key: tpl.templateStorageKey });
        const url = presigned?.data?.url;
        if (url) {
          setPreviewUrl(url);
          setPreviewContent("");
          return;
        }
      }
      const fallback = tpl?.templateJson?.html || tpl?.content || "";
      setPreviewContent(fallback);
    } catch (err) {
      setPreviewContent("Unable to load preview.");
    } finally {
      setPreviewLoading(false);
    }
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
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              value={search}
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

      <Modal
        open={previewOpen}
        onCancel={() => setPreviewOpen(false)}
        footer={null}
        width={960}
        title={
          <div className="flex items-center gap-2">
            <span className="font-semibold">Template Preview</span>
            {previewTemplate && (
              <>
                <Tag>{previewTemplate.templateCode}</Tag>
                <Tag color="blue">{previewTemplate.channel?.toUpperCase()}</Tag>
                <Tag color="geekblue">{previewTemplate.contentType?.toUpperCase()}</Tag>
              </>
            )}
          </div>
        }
      >
        <div className="min-h-[520px] max-h-[520px] overflow-auto border border-gray-200 rounded-xl p-3 bg-gray-50">
          {previewLoading ? (
            <Skeleton active paragraph={{ rows: 8 }} />
          ) : previewTemplate?.contentType === "html" || previewUrl ? (
            <iframe
              title="template-preview"
              src={previewUrl || undefined}
              srcDoc={!previewUrl ? previewContent : undefined}
              className="w-full h-[480px] bg-white border rounded-lg"
              style={{ backgroundColor: "#ffffff" }}
            />
          ) : (
            <pre className="whitespace-pre-wrap text-sm text-gray-800">{previewContent}</pre>
          )}
        </div>
      </Modal>
    </PageTemplate>
  );
}

export default TemplateListPage;
