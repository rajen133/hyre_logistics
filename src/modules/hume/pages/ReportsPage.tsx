import React, { useEffect, useMemo, useState } from "react";
import { Card, DatePicker, Select, Skeleton } from "antd";
import { EmptyMessageComponent, MyTable, PageTemplate } from "components";
import { ApiUrl } from "constant";
import Api from "services/Api";
import { HUME_CHANNEL_OPTIONS } from "../constants/humeOptions";

const { RangePicker } = DatePicker;
const { getApi } = Api();

type ReportsPageProps = {
  title?: string;
};

function ReportsPage({ title = "Reports" }: ReportsPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [filters, setFilters] = useState({
    status: "all",
    channel: "all",
    dateRange: [] as string[],
  });

  const fetchMessages = async () => {
    try {
      setIsLoading(true);
      const res = await getApi(ApiUrl.hume.messages);
      const data = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res?.data
          : res?.data?.docs || res?.data || [];
      setMessages(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: any) {
      setError(err?.message || "Failed to load message reports.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const filteredMessages = useMemo(() => {
    return messages.filter((item) => {
      const statusValue = String(item?.status || "");
      const channelValue = String(item?.channel || "");
      const statusMatch = filters.status === "all" || statusValue === filters.status;
      const channelMatch = filters.channel === "all" || channelValue === filters.channel;
      return statusMatch && channelMatch;
    });
  }, [messages, filters]);

  const totals = useMemo(() => {
    return filteredMessages.reduce(
      (acc, item) => {
        acc.sent += item?.status === "sent" ? 1 : 0;
        acc.failed += item?.status === "failed" ? 1 : 0;
        acc.total += 1;
        return acc;
      },
      { sent: 0, failed: 0, total: 0 }
    );
  }, [filteredMessages]);

  const columns = [
    {
      title: "Message Type",
      render: (_: unknown, record: any) => record?.messageType || "—",
    },
    {
      title: "Channel",
      render: (_: unknown, record: any) => record?.channel || "—",
    },
    {
      title: "Send To",
      render: (_: unknown, record: any) => record?.sendTo || "—",
    },
    {
      title: "Recipient",
      render: (_: unknown, record: any) => record?.to?.email || record?.to?.phone || "—",
    },
    {
      title: "Status",
      render: (_: unknown, record: any) => record?.status || "—",
    },
  ];

  return (
    <PageTemplate title={title} transparentPage>
      <div className="flex flex-col gap-4">
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
        )}
        <Card className="rounded-2xl">
          <div className="grid sm:grid-cols-3 grid-cols-1 gap-3">
            <Select
              size="large"
              value={filters.status}
              onChange={(value) => setFilters((prev) => ({ ...prev, status: value }))}
              options={[
                { label: "All Status", value: "all" },
                { label: "Queued", value: "queued" },
                { label: "Sent", value: "sent" },
                { label: "Failed", value: "failed" },
              ]}
            />
            <Select
              size="large"
              value={filters.channel}
              onChange={(value) => setFilters((prev) => ({ ...prev, channel: value }))}
              options={[{ label: "All Channels", value: "all" }, ...HUME_CHANNEL_OPTIONS]}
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
            <div className="text-sm text-gray-500">Total Messages</div>
            <div className="text-2xl font-semibold text-gray-800">{totals.total}</div>
          </Card>
        </div>

        <Card className="rounded-2xl">
          {isLoading ? (
            <Skeleton active paragraph={{ rows: 6 }} />
          ) : filteredMessages.length === 0 ? (
            <EmptyMessageComponent message="No messages found for this filter set." />
          ) : (
            <MyTable columns={columns} data={filteredMessages} />
          )}
        </Card>
      </div>
    </PageTemplate>
  );
}

export default ReportsPage;
