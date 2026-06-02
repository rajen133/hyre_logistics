import React, { useEffect, useMemo, useState } from "react";
import { Card, Dropdown, Progress, Skeleton } from "antd";
import { EmptyMessageComponent, MyButton, MyTable, PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import Api from "services/Api";
import { AppIconType, HumeCampaign } from "interfaces";
import { useNavigate } from "react-router-dom";
import { useHumeAccess } from "../access";

const { getApi } = Api();

function DashboardPage() {
  const navigate = useNavigate();
  const { canManageCampaigns, canManageTemplates } = useHumeAccess();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [campaigns, setCampaigns] = useState<HumeCampaign[]>([]);

  const fetchCampaigns = async () => {
    try {
      setIsLoading(true);
      const res = await getApi(ApiUrl.hume.campaigns);
      const data = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res?.data
          : res?.data?.docs || res?.data || [];
      setCampaigns(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: any) {
      setError(err?.message || "Failed to load HUME dashboard.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const summary = useMemo(() => {
    const normalized = campaigns.map((c) => ({
      ...c,
      status: String(c?.status || "").toLowerCase(),
    }));
    const total = normalized.length;
    const scheduled = normalized.filter((c) => c.status.includes("scheduled")).length;
    const running = normalized.filter((c) => c.status.includes("processing")).length;
    const failed = normalized.filter((c) => c.status.includes("failed")).length;
    return { total, scheduled, running, failed };
  }, [campaigns]);

  const channelBreakdown = useMemo(() => {
    const email = campaigns.filter((c) => c.channel === "email").length;
    const sms = campaigns.filter((c) => c.channel === "sms").length;
    const total = Math.max(email + sms, 1);
    return {
      email,
      sms,
      emailPercent: Math.round((email / total) * 100),
      smsPercent: Math.round((sms / total) * 100),
    };
  }, [campaigns]);

  const recentCampaigns = useMemo(() => {
    return [...campaigns]
      .sort((a, b) => {
        const aTime = a?.scheduledOn ? new Date(a.scheduledOn).getTime() : 0;
        const bTime = b?.scheduledOn ? new Date(b.scheduledOn).getTime() : 0;
        return bTime - aTime;
      })
      .slice(0, 5);
  }, [campaigns]);

  const columns = [
    {
      title: "Campaign",
      render: (_: unknown, record: HumeCampaign) =>
        record?.templateCode || record?.action || `Campaign ${record?._id?.slice(0, 6) || "—"}`,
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
      title: "Scheduled",
      dataIndex: "scheduledOn",
      render: (value: string) => (value ? new Date(value).toLocaleString() : "Instant"),
    },
    {
      title: "Metrics",
      render: (_: unknown, record: HumeCampaign) =>
        record?.metrics ? `${record.metrics.sent}/${record.metrics.total}` : "—",
    },
  ];

  return (
    <PageTemplate
      title={"HUME Dashboard"}
      titleRightChildren={
        <div className="flex items-center gap-2">
          {canManageCampaigns && (
            <MyButton
              name={"Create Campaign"}
              iconType={AppIconType.ADD}
              onClick={() => navigate(PageLinks.hume.campaignCreate)}
            />
          )}
          {canManageTemplates && (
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
                <MyButton name={"Create Template"} variant={"outlined"} />
              </div>
            </Dropdown>
          )}
        </div>
      }
      transparentPage
    >
      <div className="flex flex-col gap-5">
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
        )}

        <div className="grid sm:grid-cols-4 grid-cols-1 gap-4">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <Card key={index} className="rounded-2xl">
                <Skeleton active paragraph={{ rows: 1 }} />
              </Card>
            ))
          ) : (
            <>
              <SummaryCard title="Total" value={summary.total} />
              <SummaryCard title="Scheduled" value={summary.scheduled} />
              <SummaryCard title="Running" value={summary.running} />
              <SummaryCard title="Failed" value={summary.failed} />
            </>
          )}
        </div>

        <div className="grid sm:grid-cols-[2fr_3fr] grid-cols-1 gap-4">
          <Card className="rounded-2xl">
            <div className="flex flex-col gap-4">
              <span className="text-sm text-gray-500">Channel Breakdown</span>
              {isLoading ? (
                <Skeleton active paragraph={{ rows: 2 }} />
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Email</span>
                      <span>{channelBreakdown.email}</span>
                    </div>
                    <Progress percent={channelBreakdown.emailPercent} showInfo={false} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>SMS</span>
                      <span>{channelBreakdown.sms}</span>
                    </div>
                    <Progress percent={channelBreakdown.smsPercent} showInfo={false} />
                  </div>
                </div>
              )}
            </div>
          </Card>

          <Card className="rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-500">Recent Campaigns</span>
              <MyButton
                name={"View All"}
                variant={"text"}
                size={"middle"}
                onClick={() => navigate(PageLinks.hume.campaign)}
              />
            </div>
            {isLoading ? (
              <Skeleton active paragraph={{ rows: 4 }} />
            ) : recentCampaigns.length === 0 ? (
              <EmptyMessageComponent
                message="No campaigns yet. Start with your first campaign."
                navigateTo={canManageCampaigns ? PageLinks.hume.campaignCreate : undefined}
              />
            ) : (
              <MyTable columns={columns} data={recentCampaigns} />
            )}
          </Card>
        </div>
      </div>
    </PageTemplate>
  );
}

function SummaryCard({ title, value }: { title: string; value: number }) {
  return (
    <Card className="rounded-2xl transition-all hover:shadow-md">
      <div className="flex flex-col gap-2">
        <span className="text-sm text-gray-500">{title}</span>
        <span className="text-2xl font-semibold text-gray-800">{value}</span>
      </div>
    </Card>
  );
}

export default DashboardPage;
