import React, { useEffect, useMemo, useState } from "react";
import { Card, Select, Skeleton } from "antd";
import { EmptyMessageComponent, MyButton, MyMoreOption, MyTable, PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import Api from "services/Api";
import { AppIconType, HumpTemplate } from "interfaces";
import { useNavigate } from "react-router-dom";

const { getApi } = Api();

function TemplateListPage() {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState<HumpTemplate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    channel: "all",
    status: "all",
    approval: "all",
  });

  const fetchTemplates = async () => {
    try {
      setIsLoading(true);
      const res = await getApi(ApiUrl.hump.templates);
      const data = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res?.data
          : res?.data?.docs || res?.docs || res?.data || [];
      setTemplates(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: any) {
      setError(err?.message || "Failed to load templates.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const channelMatch = filters.channel === "all" || template.channel === filters.channel;
      const statusMatch = filters.status === "all" || template.status === filters.status;
      const approvalMatch =
        filters.approval === "all" || template.approvedStatus === filters.approval;
      return channelMatch && statusMatch && approvalMatch;
    });
  }, [templates, filters]);

  const columns = [
    {
      title: "Template Name",
      dataIndex: "name",
      render: (value: string) => value || "—",
    },
    {
      title: "Code",
      dataIndex: "templateCode",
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
      render: (_: unknown, record: HumpTemplate) => (
        <MyMoreOption
          items={[
            {
              label: "Edit",
              onClick: () => navigate(PageLinks.hump.templateEdit(record.id)),
            },
            {
              label: "Archive",
              onClick: () =>
                setTemplates((prev) =>
                  prev.map((item) =>
                    item.id === record.id ? { ...item, status: "archived" } : item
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
        <MyButton
          name={"Create Template"}
          iconType={AppIconType.ADD}
          onClick={() => navigate(PageLinks.hump.templateCreate)}
        />
      }
      transparentPage
    >
      <div className="flex flex-col gap-4">
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
        )}
        <Card className="rounded-2xl">
          <div className="grid sm:grid-cols-3 grid-cols-1 gap-3">
            <Select
              size="large"
              value={filters.channel}
              onChange={(value) => setFilters((prev) => ({ ...prev, channel: value }))}
              options={[
                { label: "All Channels", value: "all" },
                { label: "Email", value: "email" },
                { label: "SMS", value: "sms" },
              ]}
            />
            <Select
              size="large"
              value={filters.status}
              onChange={(value) => setFilters((prev) => ({ ...prev, status: value }))}
              options={[
                { label: "All Status", value: "all" },
                { label: "Draft", value: "draft" },
                { label: "Active", value: "active" },
                { label: "Archived", value: "archived" },
              ]}
            />
            <Select
              size="large"
              value={filters.approval}
              onChange={(value) => setFilters((prev) => ({ ...prev, approval: value }))}
              options={[
                { label: "All Approval", value: "all" },
                { label: "Pending", value: "pending" },
                { label: "Approved", value: "approved" },
                { label: "Rejected", value: "rejected" },
              ]}
            />
          </div>
        </Card>
        <Card className="rounded-2xl">
          {isLoading ? (
            <Skeleton active paragraph={{ rows: 6 }} />
          ) : filteredTemplates.length === 0 ? (
            <EmptyMessageComponent
              message="No templates found yet."
              navigateTo={PageLinks.hump.templateCreate}
            />
          ) : (
            <MyTable columns={columns} data={filteredTemplates} />
          )}
        </Card>
      </div>
    </PageTemplate>
  );
}

export default TemplateListPage;
