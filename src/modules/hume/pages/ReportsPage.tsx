import React, { useEffect, useMemo, useState } from "react";
import { Card, DatePicker, Select, Skeleton } from "antd";
import { EmptyMessageComponent, MyTable, PageTemplate } from "components";
import { ApiUrl } from "constant";
import Api from "services/Api";

const { RangePicker } = DatePicker;
const { getApi } = Api();

function ReportsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reports, setReports] = useState<any[]>([]);
  const [filters, setFilters] = useState({
    campaign: "all",
    status: "all",
    channel: "all",
    dateRange: [] as string[],
  });

  const fetchReports = async () => {
    try {
      setIsLoading(true);
      const res = await getApi(ApiUrl.hump.reports);
      const data = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res?.data
          : res?.data?.docs || res?.docs || res?.data || [];
      setReports(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: any) {
      setError(err?.message || "Failed to load reports.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const campaignOptions = useMemo(() => {
    const campaigns = new Set<string>();
    reports.forEach((item) => {
      const campaign = item?.campaign || item?.campaignId || item?.id;
      if (campaign) campaigns.add(String(campaign));
    });
    return Array.from(campaigns).sort();
  }, [reports]);

  const filteredReports = useMemo(() => {
    return reports.filter((item) => {
      const campaignValue = String(item?.campaign || item?.campaignId || item?.id || "");
      const statusValue = String(item?.status || "");
      const channelValue = String(item?.channel || "");
      const campaignMatch = filters.campaign === "all" || campaignValue === filters.campaign;
      const statusMatch = filters.status === "all" || statusValue === filters.status;
      const channelMatch = filters.channel === "all" || channelValue === filters.channel;
      return campaignMatch && statusMatch && channelMatch;
    });
  }, [reports, filters]);

  const totals = useMemo(() => {
    return filteredReports.reduce(
      (acc, item) => {
        const metrics = item?.metrics || {};
        acc.sent += Number(metrics?.sent || item?.sent || 0);
        acc.failed += Number(metrics?.failed || item?.failed || 0);
        acc.total += Number(metrics?.total || item?.total || 0);
        return acc;
      },
      { sent: 0, failed: 0, total: 0 }
    );
  }, [filteredReports]);

  const columns = [
    {
      title: "Campaign",
      render: (_: unknown, record: any) =>
        record?.campaign || record?.campaignId || record?.id || "—",
    },
    {
      title: "Channel",
      render: (_: unknown, record: any) => record?.channel || "—",
    },
    {
      title: "Status",
      render: (_: unknown, record: any) => record?.status || "—",
    },
    {
      title: "Sent",
      render: (_: unknown, record: any) => record?.metrics?.sent || record?.sent || "—",
    },
    {
      title: "Failed",
      render: (_: unknown, record: any) => record?.metrics?.failed || record?.failed || "—",
    },
    {
      title: "Total",
      render: (_: unknown, record: any) => record?.metrics?.total || record?.total || "—",
    },
  ];

  return (
    <PageTemplate title={"Reports"} transparentPage>
      <div className="flex flex-col gap-4">
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
        )}
        <Card className="rounded-2xl">
          <div className="grid sm:grid-cols-4 grid-cols-1 gap-3">
            <Select
              size="large"
              value={filters.campaign}
              onChange={(value) => setFilters((prev) => ({ ...prev, campaign: value }))}
              options={[
                { label: "All Campaigns", value: "all" },
                ...campaignOptions.map((campaign) => ({ label: campaign, value: campaign })),
              ]}
            />
            <Select
              size="large"
              value={filters.status}
              onChange={(value) => setFilters((prev) => ({ ...prev, status: value }))}
              options={[
                { label: "All Status", value: "all" },
                { label: "Scheduled", value: "scheduled" },
                { label: "Running", value: "running" },
                { label: "Failed", value: "failed" },
                { label: "Completed", value: "completed" },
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
            <RangePicker
              size="large"
              onChange={(dates) =>
                setFilters((prev) => ({
                  ...prev,
                  dateRange: dates ? dates.map((date) => date?.toISOString() || "") : [],
                }))
              }
            />
          </div>
        </Card>

        <div className="grid sm:grid-cols-3 grid-cols-1 gap-3">
          <Card className="rounded-2xl">
            <div className="text-sm text-gray-500">Total Sent</div>
            <div className="text-2xl font-semibold text-gray-800">{totals.sent}</div>
          </Card>
          <Card className="rounded-2xl">
            <div className="text-sm text-gray-500">Total Failed</div>
            <div className="text-2xl font-semibold text-gray-800">{totals.failed}</div>
          </Card>
          <Card className="rounded-2xl">
            <div className="text-sm text-gray-500">Total Delivery</div>
            <div className="text-2xl font-semibold text-gray-800">{totals.total}</div>
          </Card>
        </div>

        <Card className="rounded-2xl">
          {isLoading ? (
            <Skeleton active paragraph={{ rows: 6 }} />
          ) : filteredReports.length === 0 ? (
            <EmptyMessageComponent message="No reports found for this filter set." />
          ) : (
            <MyTable columns={columns} data={filteredReports} />
          )}
        </Card>
      </div>
    </PageTemplate>
  );
}

export default ReportsPage;
