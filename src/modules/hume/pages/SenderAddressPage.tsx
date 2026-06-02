import React, { useCallback, useEffect, useState } from "react";
import { Card, Form, Input, Modal, Switch, Tag } from "antd";
import {
  EmptyMessageComponent,
  MyButton,
  MyConfirm,
  MyMoreOption,
  MyTable,
  PageTemplate,
} from "components";
import { ApiUrl } from "constant";
import { AppIconType, SenderAddress } from "interfaces";
import Api from "services/Api";
import { usePaginationQuery, useQueryParams } from "hooks";
import HumeLoading from "../components/HumeLoading";
import { unwrapPaginatedApiData } from "../utils/contactList";
import { MyTab } from "components";
import { useSearchParams } from "react-router-dom";
import { useHumeAccess } from "../access";

const { getApi, postApi, deleteApi } = Api();
const DEFAULT_SENDER_CHANNELS = ["email", "sms"];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+()\- \s]{6,20}$/;

type SenderAddressFormValues = {
  name?: string;
  address: string;
  channel: SenderAddress["channel"];
  isActive?: boolean;
};

function SenderAddressPage() {
  const [form] = Form.useForm();
  const { canManageSenderAddresses } = useHumeAccess();
  const selectedChannel = Form.useWatch("channel", form) as SenderAddress["channel"] | undefined;
  const [senders, setSenders] = useState<SenderAddress[]>([]);
  const [totalDocs, setTotalDocs] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [editingSender, setEditingSender] = useState<SenderAddress | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery();
  const { isActiveList } = useQueryParams();
  const channelParam = (searchParams.get("channel") || "all").toLowerCase();
  const channelTab =
    channelParam === "all" || DEFAULT_SENDER_CHANNELS.includes(channelParam) ? channelParam : "all";

  const fetchSenders = useCallback(async () => {
    try {
      setIsLoading(true);
      const params: Record<string, unknown> = {
        page,
        pageSize,
        toggleStatus: isActiveList ? "on" : "off",
      };
      if (channelTab !== "all") params.channel = channelTab;
      if (search.trim()) params.search = search.trim();
      const res = await getApi(ApiUrl.hume.senderAddresses, params);
      const data = unwrapPaginatedApiData<SenderAddress>(res);
      setSenders(data.docs);
      setTotalDocs(data.totalDocs);
    } catch {
      setSenders([]);
      setTotalDocs(0);
    } finally {
      setIsLoading(false);
    }
  }, [channelTab, isActiveList, page, pageSize, search]);

  useEffect(() => {
    void fetchSenders();
  }, [fetchSenders]);

  const openCreateModal = () => {
    setEditingSender(null);
    form.resetFields();
    form.setFieldsValue({ channel: "email", isActive: true });
    setIsModalOpen(true);
  };

  const openEditModal = (sender: SenderAddress) => {
    setEditingSender(sender);
    form.setFieldsValue({
      name: sender.name,
      address: sender.address,
      channel: sender.channel,
      isActive: sender.isActive !== false,
    });
    setIsModalOpen(true);
  };

  const saveSender = async () => {
    try {
      const values = (await form.validateFields()) as SenderAddressFormValues;
      setIsSaving(true);
      await postApi(ApiUrl.hume.senderAddresses, {
        _id: editingSender?._id,
        name: values.name || undefined,
        address: values.address,
        channel: values.channel,
        isActive: values.isActive !== false,
      });
      setIsModalOpen(false);
      form.resetFields();
      await fetchSenders();
    } finally {
      setIsSaving(false);
    }
  };

  const toggleSenderStatus = async (sender: SenderAddress) => {
    await postApi(ApiUrl.hume.senderAddresses, {
      _id: sender._id,
      name: sender.name,
      address: sender.address,
      channel: sender.channel,
      isActive: sender.isActive === false,
    });
    await fetchSenders();
  };

  const setChannelFilter = (nextChannel: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev as any);
      next.set("channel", nextChannel);
      next.set("page", "1");
      return next;
    });
  };

  const columns = [
    { title: "Name", dataIndex: "name", render: (value: string) => value || "—" },
    { title: "Channel", dataIndex: "channel", render: (value: string) => value.toUpperCase() },
    { title: "Address", dataIndex: "address" },
    {
      title: "State",
      render: (_: unknown, record: SenderAddress) => (
        <Tag color={record.isActive === false ? "default" : "blue"}>
          {record.isActive === false ? "Inactive" : "Active"}
        </Tag>
      ),
    },
    {
      title: "Actions",
      render: (_: unknown, record: SenderAddress) => (
        <MyMoreOption
          items={
            canManageSenderAddresses
              ? [
                  { label: "Edit", onClick: () => openEditModal(record) },
                  {
                    label: record.isActive === false ? "Mark Active" : "Mark Inactive",
                    onClick: () => void toggleSenderStatus(record),
                  },
                  {
                    label: "Delete",
                    onClick: () =>
                      MyConfirm({
                        title: "Delete sender address",
                        content: "This sender address will no longer be available for campaigns.",
                        okText: "Delete",
                        onOk: async () => {
                          await deleteApi(ApiUrl.hume.senderAddressDelete(record._id));
                          await fetchSenders();
                        },
                      }),
                  },
                ]
              : []
          }
        />
      ),
    },
  ];

  return (
    <PageTemplate
      haveActiveInactiveSwitch
      title={"Sender Addresses"}
      titleExtra={
        <div className="min-w-0">
          <MyTab
            activeTab={channelTab}
            setActiveTab={(value) => setChannelFilter(value)}
            tabs={[
              { key: "all", label: "All" },
              { key: "email", label: "Email" },
              { key: "sms", label: "SMS" },
            ]}
          />
        </div>
      }
      titleRightChildren={
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-end">
          <Input.Search
            placeholder="Search sender addresses"
            value={searchInput}
            onChange={(event) => {
              const next = event.target.value;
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
          {canManageSenderAddresses && (
            <MyButton
              name="Add Sender Address"
              iconType={AppIconType.ADD}
              onClick={openCreateModal}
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
            <HumeLoading message="Loading sender addresses..." />
          ) : senders.length === 0 ? (
            <EmptyMessageComponent message="No sender addresses found." />
          ) : (
            <MyTable
              showSerialNumber
              columns={columns}
              data={senders}
              pagination={{
                currentPage: page,
                totalDocs,
                pageSize,
                onChange: handlePaginationChange,
              }}
            />
          )}
        </Card>

        <Modal
          title={editingSender ? "Edit Sender Address" : "Add Sender Address"}
          open={isModalOpen}
          onCancel={() => setIsModalOpen(false)}
          footer={null}
          destroyOnClose
        >
          <Form form={form} layout="vertical" preserve={false}>
            <Form.Item name="name" label="Name">
              <Input size="large" placeholder="Notifications" />
            </Form.Item>
            <Form.Item
              name="channel"
              label=""
              rules={[{ required: true, message: "Channel is required." }]}
            >
              <div className="inline-flex w-fit items-center bg-gray-100 px-2 rounded-md cursor-pointer text-[0.9rem] h-[35px] gap-1">
                <div
                  className={`${
                    selectedChannel !== "sms" ? "bg-white shadow-sm" : ""
                  } min-w-[72px] px-2 py-1 rounded-md text-center whitespace-nowrap`}
                  onClick={() => {
                    form.setFieldValue("channel", "email");
                    form.setFieldValue("address", undefined);
                  }}
                >
                  Email
                </div>
                <div
                  className={`${
                    selectedChannel === "sms" ? "bg-white shadow-sm" : ""
                  } min-w-[72px] px-2 py-1 rounded-md text-center whitespace-nowrap`}
                  onClick={() => {
                    form.setFieldValue("channel", "sms");
                    form.setFieldValue("address", undefined);
                  }}
                >
                  SMS
                </div>
              </div>
            </Form.Item>
            <Form.Item
              name="address"
              label="Sender Address"
              rules={[
                { required: true, message: "Sender address is required." },
                {
                  validator: (_, value: string | undefined) => {
                    if (!value) return Promise.resolve();
                    const trimmedValue = value.trim();
                    if (selectedChannel === "email" && !EMAIL_REGEX.test(trimmedValue)) {
                      return Promise.reject(new Error("Enter a valid email address."));
                    }
                    if (selectedChannel === "sms" && !PHONE_REGEX.test(trimmedValue)) {
                      return Promise.reject(new Error("Enter a valid phone number."));
                    }
                    return Promise.resolve();
                  },
                },
              ]}
            >
              <Input
                size="large"
                placeholder={
                  selectedChannel === "sms" ? "+977 9800000000" : "notifications@hyre.com"
                }
              />
            </Form.Item>
          </Form>
          <div className="flex justify-end gap-2">
            <MyButton name="Cancel" variant="outlined" onClick={() => setIsModalOpen(false)} />
            <MyButton
              name={isSaving ? "Saving..." : "Save"}
              onClick={() => void saveSender()}
              disabled={!canManageSenderAddresses}
            />
          </div>
        </Modal>
      </div>
    </PageTemplate>
  );
}

export default SenderAddressPage;
