import React, { useEffect, useMemo, useState } from "react";
import { Card, Input, Select, Skeleton } from "antd";
import { EmptyMessageComponent, MyButton, MyTable, PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import Api from "services/Api";
import { AppIconType, HumpCampaign } from "interfaces";
import { useNavigate } from "react-router-dom";

const { getApi } = Api();

function CampaignListPage() {
  const navigate = useNavigate();
  const [campaigns, setCampaigns] = useState<HumpCampaign[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionMappings, setActionMappings] = useState<any[]>([]);

  const [filters, setFilters] = useState({
    status: "all",
    channel: "all",
    action: "all",
    service: "",
  });

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [campaignRes, actionRes] = await Promise.all([
        getApi(ApiUrl.hump.campaigns),
        getApi(ApiUrl.hump.actionMappings),
      ]);
      const campaignData = Array.isArray(campaignRes)
        ? campaignRes
        : Array.isArray(campaignRes?.data)
          ? campaignRes?.data
          : campaignRes?.data?.docs || campaignRes?.docs || campaignRes?.data || [];
      const actionData = Array.isArray(actionRes)
        ? actionRes
        : Array.isArray(actionRes?.data)
          ? actionRes?.data
          : actionRes?.data || [];
      setCampaigns(Array.isArray(campaignData) ? campaignData : []);
      setActionMappings(Array.isArray(actionData) ? actionData : []);
      setError(null);
    } catch (err: any) {
      setError(err?.message || "Failed to load campaigns.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const actionOptions = useMemo(() => {
    const actions = new Set<string>();
    actionMappings.forEach((item) => {
      if (typeof item === "string") actions.add(item);
      if (typeof item === "object" && item?.action) actions.add(String(item.action));
    });
    campaigns.forEach((item) => item?.action && actions.add(item.action));
    return Array.from(actions).sort();
  }, [actionMappings, campaigns]);

  const statusOptions = useMemo(() => {
    const statuses = new Set<string>();
    campaigns.forEach((item) => item?.status && statuses.add(item.status));
    return Array.from(statuses).sort();
  }, [campaigns]);

  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((campaign) => {
      const statusMatch =
        filters.status === "all" || String(campaign?.status || "").toLowerCase() === filters.status;
      const channelMatch = filters.channel === "all" || campaign?.channel === filters.channel;
      const actionMatch = filters.action === "all" || campaign?.action === filters.action;
      const serviceValue = (campaign as Record<string, any>)?.service;
      const serviceMatch = filters.service
        ? String(serviceValue || campaign?.action || "")
            .toLowerCase()
            .includes(filters.service.toLowerCase())
        : true;
      return statusMatch && channelMatch && actionMatch && serviceMatch;
    });
  }, [campaigns, filters]);

  const columns = [
    {
      title: "Campaign Name",
      render: (_: unknown, record: HumpCampaign) =>
        (record as any)?.name || `Campaign ${record?.id?.slice(0, 6) || "—"}`,
    },
    {
      title: "Type",
      dataIndex: "campaignType",
      render: (value: string) => value || "—",
    },
    {
      title: "Channel",
      dataIndex: "channel",
      render: (value: string) => value?.toUpperCase() || "—",
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (value: string) => value || "—",
    },
    {
      title: "Scheduled Time",
      dataIndex: "scheduledOn",
      render: (value: string) => (value ? new Date(value).toLocaleString() : "Instant"),
    },
    {
      title: "Metrics (Sent/Failed)",
      render: (_: unknown, record: HumpCampaign) =>
        record?.metrics ? `${record.metrics.sent}/${record.metrics.failed}` : "—",
    },
  ];

  return (
    <PageTemplate
      title={"Campaigns"}
      titleRightChildren={
        <MyButton
          name={"Create Campaign"}
          iconType={AppIconType.ADD}
          onClick={() => navigate(PageLinks.hump.campaignCreate)}
        />
      }
      transparentPage
    >
      <div className="flex flex-col gap-4">
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
        )}

        <Card className="rounded-2xl">
          <div className="grid sm:grid-cols-4 grid-cols-1 gap-3">
            <Select
              size="large"
              value={filters.status}
              onChange={(value) => setFilters((prev) => ({ ...prev, status: value }))}
              options={[
                { label: "All Status", value: "all" },
                ...statusOptions.map((status) => ({
                  label: status,
                  value: status.toLowerCase(),
                })),
              ]}
            />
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
              value={filters.action}
              onChange={(value) => setFilters((prev) => ({ ...prev, action: value }))}
              options={[
                { label: "All Actions", value: "all" },
                ...actionOptions.map((action) => ({
                  label: action,
                  value: action,
                })),
              ]}
            />
            <Input
              size="large"
              placeholder="Filter by service"
              value={filters.service}
              onChange={(event) => setFilters((prev) => ({ ...prev, service: event.target.value }))}
            />
          </div>
        </Card>

        <Card className="rounded-2xl">
          {isLoading ? (
            <Skeleton active paragraph={{ rows: 6 }} />
          ) : filteredCampaigns.length === 0 ? (
            <EmptyMessageComponent
              message="No campaigns match these filters."
              navigateTo={PageLinks.hump.campaignCreate}
            />
          ) : (
            <MyTable columns={columns} data={filteredCampaigns} />
          )}
        </Card>
      </div>
    </PageTemplate>
  );
}

export default CampaignListPage;
