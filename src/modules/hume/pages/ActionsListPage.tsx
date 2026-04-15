import React, { useEffect, useMemo, useState } from "react";
import { Card, Input, Select, Skeleton, Tag } from "antd";
import {
  EmptyMessageComponent,
  MyButton,
  MyMoreOption,
  MyTable,
  PageTemplate,
  MyConfirm,
} from "components";
import { ApiUrl, PageLinks } from "constant";
import Api from "services/Api";
import { AppIconType, HumeActionMapping } from "interfaces";
import { useNavigate } from "react-router-dom";
import { HUME_CHANNEL_OPTIONS } from "../constants/humeOptions";

const { getApi, deleteApi } = Api();

function ActionsListPage() {
  const navigate = useNavigate();
  const [actions, setActions] = useState<HumeActionMapping[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [filters, setFilters] = useState({
    channel: "all",
    search: "",
  });

  const fetchActions = async () => {
    try {
      setIsLoading(true);
      const params: Record<string, unknown> = {};
      if (filters.search.trim()) params.search = filters.search.trim();
      const res = await getApi(ApiUrl.hume.actionMappings, params);
      const data = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res?.data
          : res?.data?.docs || res?.data || [];
      setActions(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: any) {
      setError(err?.message || "Failed to load action mappings.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchActions();
  }, [filters.search]);

  const rows = useMemo(() => {
    return actions.map((item) => ({
      _id: item._id,
      action: item.action || "—",
      channel: item.channel || "—",
      sendTo: item.sendTo || "—",
      templateCode: item.templateCode || "—",
      service: item.service || "—",
      entityType: item.entityType || "—",
      status: item.status || "active",
    }));
  }, [actions]);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => filters.channel === "all" || row.channel === filters.channel);
  }, [rows, filters.channel]);

  const columns = [
    { title: "Action", dataIndex: "action" },
    { title: "Service", dataIndex: "service" },
    { title: "Entity", dataIndex: "entityType" },
    {
      title: "Status",
      dataIndex: "status",
      render: (value: string) => (
        <Tag color={value === "archived" ? "default" : "green"}>{value || "active"}</Tag>
      ),
    },
    { title: "Channel", dataIndex: "channel" },
    { title: "Send To", dataIndex: "sendTo" },
    { title: "Template", dataIndex: "templateCode" },
    {
      title: "Actions",
      render: (_: unknown, record: HumeActionMapping) => (
        <MyMoreOption
          items={[
            {
              label: "Edit",
              onClick: () => navigate(PageLinks.hume.actionsEdit(record._id)),
            },
            {
              label: "Delete",
              onClick: () =>
                MyConfirm({
                  title: "Delete action mapping",
                  content: "This mapping will no longer be available for campaigns.",
                  okText: "Delete",
                  onOk: async () => {
                    await deleteApi(ApiUrl.hume.actionMappingDelete(record._id));
                    await fetchActions();
                  },
                }),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <PageTemplate
      title={"Actions"}
      titleRightChildren={
        <MyButton
          name={"Create Action"}
          iconType={AppIconType.ADD}
          onClick={() => navigate(PageLinks.hume.actionsCreate)}
        />
      }
      transparentPage
    >
      <div className="flex flex-col gap-4">
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
        )}

        <Card className="rounded-2xl">
          <div className="grid sm:grid-cols-[1fr_2fr] grid-cols-1 gap-3">
            <Select
              size="large"
              value={filters.channel}
              onChange={(value) => setFilters((prev) => ({ ...prev, channel: value }))}
              options={[{ label: "All Channels", value: "all" }, ...HUME_CHANNEL_OPTIONS]}
            />
            <Input.Search
              size="large"
              placeholder="Search action"
              value={searchInput}
              onChange={(event) => {
                const next = event.target.value;
                setSearchInput(next);
                if (!next) {
                  setFilters((prev) => ({ ...prev, search: "" }));
                }
              }}
              onSearch={(value) => {
                setFilters((prev) => ({ ...prev, search: value.trim() }));
              }}
              onPressEnter={() => {
                setFilters((prev) => ({ ...prev, search: searchInput.trim() }));
              }}
              className="w-full"
              allowClear
            />
          </div>
        </Card>

        <Card className="rounded-2xl">
          {isLoading ? (
            <Skeleton active paragraph={{ rows: 6 }} />
          ) : filteredRows.length === 0 ? (
            <EmptyMessageComponent message="No action mappings yet." />
          ) : (
            <MyTable columns={columns} data={filteredRows} />
          )}
        </Card>
      </div>
    </PageTemplate>
  );
}

export default ActionsListPage;
