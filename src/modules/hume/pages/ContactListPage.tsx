import React, { useCallback, useEffect, useState } from "react";
import { Card, Input, Select, Tag } from "antd";
import {
  EmptyMessageComponent,
  MyButton,
  MyConfirm,
  MyMoreOption,
  MyTable,
  PageTemplate,
} from "components";
import { ApiUrl, PageLinks } from "constant";
import { AppIconType, HumeContactList } from "interfaces";
import Api from "services/Api";
import { useNavigate } from "react-router-dom";
import { usePaginationQuery } from "hooks";
import { humanize, unwrapPaginatedApiData } from "../utils/contactList";
import { useHumeAccess } from "../access";

const { getApi, postApi, deleteApi } = Api();
type ContactListFilterType = "all" | "system" | "custom";
const CONTACT_LIST_FILTER_OPTIONS = [
  { label: "All", value: "all" },
  { label: "System", value: "system" },
  { label: "Custom", value: "custom" },
] as const;

function ContactListPage() {
  const navigate = useNavigate();
  const { canManageContactLists } = useHumeAccess();
  const [lists, setLists] = useState<HumeContactList[]>([]);
  const [totalDocs, setTotalDocs] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [filterType, setFilterType] = useState<ContactListFilterType>("custom");
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery();

  const fetchLists = useCallback(async () => {
    try {
      setIsLoading(true);
      const params: Record<string, unknown> = { page, pageSize, filterType };
      if (search.trim()) params.search = search.trim();
      const res = await getApi(ApiUrl.hume.contactLists, params);
      const data = unwrapPaginatedApiData<HumeContactList>(res);
      setLists(data.docs);
      setTotalDocs(data.totalDocs);
    } catch {
      setLists([]);
      setTotalDocs(0);
    } finally {
      setIsLoading(false);
    }
  }, [filterType, page, pageSize, search]);

  useEffect(() => {
    void fetchLists();
  }, [fetchLists]);

  const toggleListStatus = async (record: HumeContactList) => {
    await postApi(ApiUrl.hume.contactLists, {
      _id: record._id,
      name: record.name,
      description: record.description,
      sourceType: record.sourceType,
      isActive: !record.isActive,
      fields: record.fields,
    });
    await fetchLists();
  };

  const columns = [
    { title: "Name", dataIndex: "name" },
    {
      title: "Source",
      dataIndex: "sourceType",
      render: (value: string) => humanize(value || "custom"),
    },
    {
      title: "State",
      dataIndex: "isActive",
      render: (value: boolean, record: HumeContactList) => (
        <Tag color={record.isActive === false ? "default" : "blue"}>
          {record.isActive === false ? "Inactive" : "Active"}
        </Tag>
      ),
    },
    {
      title: "Fields",
      render: (_: unknown, record: HumeContactList) => record.fields?.length || 0,
    },
    {
      title: "Actions",
      render: (_: unknown, record: HumeContactList) => (
        <MyMoreOption
          items={[
            {
              label: "View Detail",
              onClick: () => navigate(PageLinks.hume.contactListDetail(record._id)),
            },
            ...(record.isSeed
              ? []
              : canManageContactLists
                ? [
                    {
                      label: "Edit",
                      onClick: () => navigate(PageLinks.hume.contactListEdit(record._id)),
                    },
                    {
                      label: record.isActive === false ? "Mark Active" : "Mark Inactive",
                      onClick: () => void toggleListStatus(record),
                    },
                    {
                      label: "Delete",
                      onClick: () =>
                        MyConfirm({
                          title: "Delete contact list",
                          content: "This will delete the contact list and its custom contacts.",
                          okText: "Delete",
                          onOk: async () => {
                            await deleteApi(ApiUrl.hume.contactListDelete(record._id));
                            await fetchLists();
                          },
                        }),
                    },
                  ]
                : []),
          ]}
        />
      ),
    },
  ];

  return (
    <PageTemplate
      title={`Contact Lists (${totalDocs})`}
      titleRightChildren={
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Select
            value={filterType}
            onChange={(value) => {
              setFilterType(value);
              resetPagination();
            }}
            options={CONTACT_LIST_FILTER_OPTIONS.map((option) => ({
              label: option.label,
              value: option.value,
            }))}
            className="w-full sm:w-[140px]"
            size="large"
          />
          <Input.Search
            placeholder="Search contact lists"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            onSearch={(value) => {
              setSearch(value.trim());
              resetPagination();
            }}
            onPressEnter={(event) => {
              const value = (event.target as HTMLInputElement).value;
              setSearch(value.trim());
              resetPagination();
            }}
            allowClear
            className="w-full sm:w-[320px]"
            size="large"
          />
          {canManageContactLists && (
            <MyButton
              name={"Create Contact List"}
              iconType={AppIconType.ADD}
              onClick={() => navigate(PageLinks.hume.contactListCreate)}
            />
          )}
        </div>
      }
      transparentPage
    >
      <div className="flex flex-col gap-4 h-full min-h-0">
        <Card
          className="rounded-xl border border-gray-200 shadow-none flex-1 min-h-0"
          bodyStyle={{ height: "100%" }}
        >
          {isLoading ? (
            <div className="p-4">Loading...</div>
          ) : lists.length === 0 ? (
            <EmptyMessageComponent
              message="No contact lists found."
              navigateTo={canManageContactLists ? PageLinks.hume.contactListCreate : undefined}
            />
          ) : (
            <MyTable
              showSerialNumber
              columns={columns}
              data={lists}
              pagination={{
                currentPage: page,
                totalDocs,
                pageSize,
                onChange: handlePaginationChange,
              }}
            />
          )}
        </Card>
      </div>
    </PageTemplate>
  );
}

export default ContactListPage;
