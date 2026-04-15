import React, { useEffect, useState } from "react";
import { Card, Dropdown, Input, Skeleton, Tag } from "antd";
import {
  EmptyMessageComponent,
  MyButton,
  MyMoreOption,
  MyTable,
  MyTab,
  PageTemplate,
} from "components";
import { ApiUrl, PageLinks } from "constant";
import Api from "services/Api";
import TemplatePreviewModal from "../components/TemplatePreviewModal";
import { AppIconType, HumeTemplate } from "interfaces";
import { useNavigate, useSearchParams } from "react-router-dom";
import { usePaginationQuery, useQueryParams } from "hooks";

const { getApi, postApi } = Api();
const DEFAULT_TEMPLATE_CHANNELS = ["email", "sms"];

function TemplateListPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { isActiveList } = useQueryParams();
  const [templateChannels, setTemplateChannels] = useState<string[]>([]);
  const [templates, setTemplates] = useState<HumeTemplate[]>([]);
  const [totalDocs, setTotalDocs] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isChannelsLoading, setIsChannelsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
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

  const availableChannels = Array.from(
    new Set([...DEFAULT_TEMPLATE_CHANNELS, ...templateChannels])
  );
  const channelParam = (searchParams.get("channel") || "all").toLowerCase();
  const channelTab =
    channelParam === "all" || availableChannels.includes(channelParam) ? channelParam : "all";

  const fetchTemplateChannels = async () => {
    try {
      setIsChannelsLoading(true);
      const res = await getApi(ApiUrl.hume.templateChannels);
      const data = Array.isArray(res?.data) ? res.data : [];
      setTemplateChannels(
        data
          .map((value: unknown) =>
            String(value || "")
              .trim()
              .toLowerCase()
          )
          .filter((value: string) => Boolean(value))
      );
    } catch (err) {
      setTemplateChannels([]);
    } finally {
      setIsChannelsLoading(false);
    }
  };

  const fetchTemplates = async () => {
    try {
      setIsLoading(true);
      const params: Record<string, unknown> = {
        page: currentPage,
        pageSize,
        toggleStatus: isActiveList ? "on" : "off",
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
    void fetchTemplateChannels();
  }, []);

  useEffect(() => {
    fetchTemplates();
  }, [channelTab, currentPage, pageSize, search, isActiveList]);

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

  const handleOpenPreview = (template: HumeTemplate) => {
    setPreviewTemplate(template);
    setPreviewOpen(true);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev as any);
      next.set("preview", template._id);
      return next;
    });
  };

  const setChannelFilter = (nextChannel: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev as any);
      next.set("channel", nextChannel);
      next.delete("preview");
      next.set("page", "1");
      return next;
    });
  };

  const toggleTemplateStatus = async (record: HumeTemplate) => {
    try {
      await postApi(ApiUrl.hume.templates, {
        _id: record._id,
        isActive: !record.isActive,
      });
      await fetchTemplates();
    } catch (err) {
      // ignore; the existing list state stays intact if the update fails
    }
  };

  const columns = [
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
      title: "State",
      dataIndex: "isActive",
      render: (_: boolean, record: HumeTemplate) => (
        <Tag color={record.isActive === false ? "default" : "green"}>
          {record.isActive === false ? "Inactive" : "Active"}
        </Tag>
      ),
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
              label: record.isActive === false ? "Mark Active" : "Mark Inactive",
              onClick: () => void toggleTemplateStatus(record),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <PageTemplate
      haveActiveInactiveSwitch
      title={`Templates (${totalDocs})`}
      titleExtra={
        <div className="min-w-0">
          <MyTab
            activeTab={channelTab}
            setActiveTab={(value) => setChannelFilter(value)}
            tabs={[
              { key: "all", label: "All" },
              ...availableChannels.map((channel) => ({
                key: channel,
                label: channel.toUpperCase(),
              })),
            ]}
          />
        </div>
      }
      titleRightChildren={
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-end">
          <Input.Search
            placeholder="Search by template code or name"
            value={searchInput}
            onChange={(e) => {
              const next = e.target.value;
              setSearchInput(next);
              if (!next) {
                setSearch("");
                resetPagination();
              }
            }}
            onSearch={(value) => {
              setSearch(value.trim());
              resetPagination();
            }}
            allowClear
            className="w-full sm:w-[320px]"
            size="large"
          />
          <Dropdown
            trigger={["click"]}
            disabled={isChannelsLoading || availableChannels.length === 0}
            menu={{
              items: availableChannels.map((channel) => ({
                key: channel,
                label: `${channel.toUpperCase()} Template`,
                onClick: () => navigate(PageLinks.hume.templateCreateChannel(channel)),
              })),
            }}
          >
            <div className="w-full sm:w-auto">
              <MyButton name={"Create Template"} iconType={AppIconType.ADD} />
            </div>
          </Dropdown>
        </div>
      }
      transparentPage
    >
      <div className="flex flex-col gap-4 h-full min-h-0">
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
        )}
        <Card className="rounded-2xl flex-1 min-h-0" bodyStyle={{ height: "100%" }}>
          {isLoading ? (
            <Skeleton active paragraph={{ rows: 6 }} />
          ) : templates.length === 0 ? (
            <EmptyMessageComponent
              message="No templates found yet."
              navigateTo={PageLinks.hume.templateCreateChannel("email")}
            />
          ) : (
            <div className="h-full min-h-0 flex flex-col">
              <MyTable
                showSerialNumber
                columns={columns}
                data={templates}
                pagination={{
                  currentPage,
                  totalDocs,
                  pageSize,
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
