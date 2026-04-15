import { LinkOutlined, InfoCircleOutlined } from "@ant-design/icons";
import { Alert, Card, Form, Input, Select, Skeleton, Tooltip } from "antd";
import React, { useEffect, useMemo, useState } from "react";
import { MyButton, PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import Api from "services/Api";
import {
  AppIconType,
  HumeActionEntityTypeActionMap,
  HumeActionEntityTypeEnum,
  HumeActionEntityTypeOptions,
  HumeActionEnum,
  HumeActionMapping,
  HumeActionMappingStatusEnum,
  HumeActionOptionsByEntityType,
  HumeContactList,
  HumeSegment,
  HumeService,
  HumeTemplate,
  HumeSendTo,
  SenderAddress,
} from "interfaces";
import { useParams } from "react-router-dom";
import {
  HUME_CHANNEL_OPTIONS,
  HUME_SEND_TO_OPTIONS,
  HUME_SERVICE_OPTIONS,
} from "../constants/humeOptions";
import { unwrapPaginatedApiData } from "../utils/contactList";

const { getApi, postApi } = Api();

type ActionFormValues = {
  action: HumeActionEnum;
  channel: HumeTemplate["channel"];
  contactListId?: string;
  entityType: HumeActionEntityTypeEnum;
  eventType?: string;
  recipientPath?: string;
  senderAddress?: string;
  service: HumeService;
  segmentId?: string;
  sendTo: HumeSendTo;
  sourceService?: string;
  status: HumeActionMappingStatusEnum;
  templateCode: string;
};

type SelectOption = { label: React.ReactNode; value: string };

function unwrapList<T>(response: unknown): T[] {
  const payload =
    response && typeof response === "object" && "data" in response
      ? (response as { data?: unknown }).data
      : response;
  const nestedPayload =
    payload && typeof payload === "object" && "data" in payload
      ? (payload as { data?: unknown }).data
      : payload;

  if (Array.isArray(nestedPayload)) return nestedPayload as T[];
  if (
    nestedPayload &&
    typeof nestedPayload === "object" &&
    "docs" in nestedPayload &&
    Array.isArray((nestedPayload as { docs?: unknown }).docs)
  ) {
    return (nestedPayload as { docs: T[] }).docs;
  }
  return [];
}

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message) return error.message;
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message.trim()) return message;
  }
  return fallback;
}

function openInNewTab(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

function labelWithHint(label: string, hint: string) {
  return (
    <span className="inline-flex items-center gap-2">
      <span>{label}</span>
      <Tooltip title={hint}>
        <InfoCircleOutlined className="text-gray-400" />
      </Tooltip>
    </span>
  );
}

function fieldHeader(label: string, hint: string, peek?: { label: string; onClick: () => void }) {
  return (
    <div className="flex items-center justify-between gap-2">
      {labelWithHint(label, hint)}
      {peek ? (
        <Tooltip title={peek.label}>
          <button
            type="button"
            onClick={peek.onClick}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
          >
            <LinkOutlined />
          </button>
        </Tooltip>
      ) : null}
    </div>
  );
}

function ActionsCreatePage() {
  const [form] = Form.useForm();
  const { id: mappingId } = useParams<{ id?: string }>();
  const isEditMode = Boolean(mappingId);

  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [templates, setTemplates] = useState<HumeTemplate[]>([]);
  const [senderAddresses, setSenderAddresses] = useState<SenderAddress[]>([]);
  const [contactLists, setContactLists] = useState<HumeContactList[]>([]);
  const [segments, setSegments] = useState<HumeSegment[]>([]);
  const selectedEntityType = Form.useWatch("entityType", form) as
    | HumeActionEntityTypeEnum
    | undefined;
  const selectedChannel = Form.useWatch("channel", form) as HumeTemplate["channel"] | undefined;
  const selectedSendTo = Form.useWatch("sendTo", form) as HumeSendTo | undefined;
  const selectedContactListId = Form.useWatch("contactListId", form) as string | undefined;
  const selectedTemplateCode = Form.useWatch("templateCode", form) as string | undefined;

  const selectedTemplate = useMemo(() => {
    return templates.find((template) => template.templateCode === selectedTemplateCode);
  }, [selectedTemplateCode, templates]);

  const actionOptions = useMemo(() => {
    if (!selectedEntityType) return [];
    return (HumeActionOptionsByEntityType[selectedEntityType] || []).map((action) => ({
      label: (
        <div className="flex flex-col">
          <span>{action.label}</span>
          <span className="text-[11px] text-gray-400">{action.description}</span>
        </div>
      ),
      title: action.description,
      value: action.value,
    }));
  }, [selectedEntityType]);

  const channelFilteredTemplates = useMemo(() => {
    return templates.filter((template) =>
      selectedChannel ? template.channel === selectedChannel : true
    );
  }, [selectedChannel, templates]);

  const channelFilteredSenderAddresses = useMemo(() => {
    return senderAddresses.filter((sender) =>
      selectedChannel ? sender.channel === selectedChannel : true
    );
  }, [selectedChannel, senderAddresses]);

  const contactListOptions = useMemo<SelectOption[]>(() => {
    return contactLists.map((contactList) => ({
      label: contactList.name ? `${contactList.name}` : contactList._id,
      value: contactList._id,
    }));
  }, [contactLists]);

  const segmentOptions = useMemo<SelectOption[]>(() => {
    return segments.map((segment) => ({
      label: segment.name ? `${segment.name}` : segment._id,
      value: segment._id,
    }));
  }, [segments]);

  const sendToOptions = useMemo(
    () =>
      HUME_SEND_TO_OPTIONS.map((option) => {
        const labelMap: Record<string, string> = {
          vendor: "Vendor contact list",
          receiver: "Receiver contact list",
          shipper: "Shipper contact list",
          customer: "Customer contact list",
          custom: "Custom recipient",
        };
        return {
          label: labelMap[option.value] || option.label,
          value: option.value,
        };
      }),
    []
  );

  const loadSegments = async (contactListId?: string) => {
    if (!contactListId) {
      setSegments([]);
      return;
    }
    try {
      const res = await getApi(ApiUrl.hume.segments, { contactListId });
      const data = unwrapPaginatedApiData<HumeSegment>(res);
      setSegments(data.docs);
    } catch {
      setSegments([]);
    }
  };

  const loadLookups = async () => {
    const [templateRes, senderRes, contactRes] = await Promise.all([
      getApi(ApiUrl.hume.templates),
      getApi(ApiUrl.hume.senderAddresses, { activeOnly: true }),
      getApi(ApiUrl.hume.contactLists),
    ]);
    setTemplates(unwrapList<HumeTemplate>(templateRes));
    setSenderAddresses(unwrapPaginatedApiData<SenderAddress>(senderRes).docs);
    setContactLists(unwrapList<HumeContactList>(contactRes));
  };

  const loadMapping = async (id: string) => {
    const res = await getApi(ApiUrl.hume.actionMappingDetails(id));
    const mapping = (res?.data || res) as HumeActionMapping | undefined;
    if (!mapping) return;
    form.setFieldsValue({
      action: mapping.action,
      channel: mapping.channel,
      contactListId: mapping.contactListId,
      entityType: mapping.entityType,
      eventType: mapping.eventType,
      recipientPath: mapping.recipientPath,
      senderAddress: mapping.senderAddress,
      service: mapping.service,
      segmentId: mapping.segmentId,
      sendTo: mapping.sendTo,
      sourceService: mapping.sourceService,
      status: mapping.status || HumeActionMappingStatusEnum.ACTIVE,
      templateCode: mapping.templateCode,
    });
    await loadSegments(mapping.contactListId);
  };

  useEffect(() => {
    const bootstrap = async () => {
      try {
        setIsLoading(true);
        await loadLookups();
        if (mappingId) {
          await loadMapping(mappingId);
        } else {
          form.setFieldsValue({
            service: "HYRE",
            status: HumeActionMappingStatusEnum.ACTIVE,
          });
        }
      } catch (error) {
        setInfoMessage(getErrorMessage(error, "Failed to load action mapping form."));
      } finally {
        setIsLoading(false);
      }
    };

    void bootstrap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mappingId]);

  useEffect(() => {
    if (!selectedEntityType) return;
    const currentAction = form.getFieldValue("action") as HumeActionEnum | undefined;
    if (
      currentAction &&
      !HumeActionEntityTypeActionMap[selectedEntityType]?.includes(currentAction)
    ) {
      form.setFieldValue("action", undefined);
    }
  }, [form, selectedEntityType]);

  useEffect(() => {
    if (!selectedChannel) return;
    const currentTemplateCode = form.getFieldValue("templateCode") as string | undefined;
    if (!currentTemplateCode) return;
    const currentTemplate = templates.find(
      (template) => template.templateCode === currentTemplateCode
    );
    if (currentTemplate && currentTemplate.channel !== selectedChannel) {
      form.setFieldValue("templateCode", undefined);
    }
  }, [form, selectedChannel, templates]);

  useEffect(() => {
    if (!selectedSendTo || selectedSendTo === "custom") {
      form.setFieldValue("contactListId", undefined);
      form.setFieldValue("segmentId", undefined);
      setSegments([]);
      return;
    }
    if (selectedContactListId) {
      void loadSegments(selectedContactListId);
    } else {
      setSegments([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedContactListId, selectedSendTo]);

  const submitHandler = async () => {
    try {
      const values = (await form.validateFields()) as ActionFormValues;
      setIsSubmitting(true);

      const payload = {
        _id: mappingId,
        action: values.action,
        channel: values.channel,
        contactListId: values.sendTo === "custom" ? undefined : values.contactListId || undefined,
        entityType: values.entityType,
        eventType: values.eventType || undefined,
        recipientPath: values.recipientPath || undefined,
        senderAddress: values.senderAddress || undefined,
        service: values.service,
        segmentId: values.sendTo === "custom" ? undefined : values.segmentId || undefined,
        sendTo: values.sendTo,
        sourceService: values.sourceService || undefined,
        status: values.status,
        templateCode: values.templateCode,
      };

      await postApi(ApiUrl.hume.actionMappings, payload);
      setInfoMessage(isEditMode ? "Action mapping updated." : "Action mapping saved.");
    } catch (err: unknown) {
      if (
        err &&
        typeof err === "object" &&
        "errorFields" in err &&
        Array.isArray((err as { errorFields?: unknown }).errorFields)
      ) {
        return;
      }
      setInfoMessage(getErrorMessage(err, "Unable to save action mapping."));
    } finally {
      setIsSubmitting(false);
    }
  };

  const templatePeekUrl = selectedTemplate
    ? PageLinks.hume.templateDetail(selectedTemplate._id)
    : PageLinks.hume.template;

  const contactListPeekUrl = PageLinks.hume.contactLists;
  const senderAddressPeekUrl = PageLinks.hume.senderAddress;
  const isSuccessMessage =
    infoMessage === "Action mapping saved." || infoMessage === "Action mapping updated.";

  return (
    <PageTemplate
      title={isEditMode ? "Edit Action" : "Create Action"}
      backLink={PageLinks.hume.actions}
      transparentPage
    >
      <div className="flex flex-col gap-4">
        {infoMessage && (
          <Alert type={isSuccessMessage ? "success" : "error"} message={infoMessage} showIcon />
        )}

        {isLoading ? (
          <Card className="rounded-2xl">
            <Skeleton active paragraph={{ rows: 8 }} />
          </Card>
        ) : (
          <Form form={form} layout="vertical">
            <div className="flex flex-col gap-4">
              <Card className="rounded-2xl">
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="text-base font-semibold text-gray-800">Mapping Basics</div>
                    <div className="text-xs text-gray-400">
                      Choose the service, entity, action, and lifecycle status.
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
                    <Form.Item
                      name="service"
                      label={labelWithHint(
                        "Service",
                        "Which Hyre service owns or emits this event?"
                      )}
                      rules={[{ required: true, message: "Service is required." }]}
                    >
                      <Select size="large" options={HUME_SERVICE_OPTIONS} />
                    </Form.Item>

                    <Form.Item
                      name="status"
                      label={labelWithHint(
                        "Status",
                        "Use archived to hide a mapping from normal use."
                      )}
                      rules={[{ required: true, message: "Status is required." }]}
                    >
                      <Select
                        size="large"
                        options={[
                          { label: "Active", value: HumeActionMappingStatusEnum.ACTIVE },
                          { label: "Archived", value: HumeActionMappingStatusEnum.ARCHIVED },
                        ]}
                      />
                    </Form.Item>

                    <Form.Item
                      name="entityType"
                      label={labelWithHint(
                        "Entity Type",
                        "Choose the object that emits the event, such as shipment or campaign."
                      )}
                      rules={[{ required: true, message: "Entity type is required." }]}
                    >
                      <Select
                        size="large"
                        placeholder="Select entity type"
                        options={HumeActionEntityTypeOptions}
                        onChange={() => form.setFieldValue("action", undefined)}
                      />
                    </Form.Item>

                    <Form.Item
                      name="action"
                      label={labelWithHint(
                        "Action",
                        "Pick a specific event for the selected entity type."
                      )}
                      rules={[{ required: true, message: "Action is required." }]}
                    >
                      <Select
                        size="large"
                        placeholder={
                          selectedEntityType ? "Select action" : "Select an entity type first"
                        }
                        disabled={!selectedEntityType}
                        options={actionOptions}
                        showSearch
                      />
                    </Form.Item>
                  </div>
                </div>
              </Card>

              <Card className="rounded-2xl">
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="text-base font-semibold text-gray-800">Delivery Setup</div>
                    <div className="text-xs text-gray-400">
                      Map the message to a channel, recipient bucket, template, and sender.
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
                    <Form.Item
                      name="channel"
                      label={labelWithHint(
                        "Channel",
                        "Choose the delivery channel used by the template and sender address."
                      )}
                      rules={[{ required: true, message: "Channel is required." }]}
                    >
                      <Select
                        size="large"
                        placeholder="Select channel"
                        options={HUME_CHANNEL_OPTIONS}
                        onChange={() => {
                          form.setFieldValue("senderAddress", undefined);
                          form.setFieldValue("templateCode", undefined);
                        }}
                      />
                    </Form.Item>

                    <Form.Item
                      name="sendTo"
                      label={
                        <div className="flex items-center justify-between gap-2">
                          {labelWithHint(
                            "Send To",
                            "Recipient bucket used by campaigns. Contact-list-backed choices require a contact list."
                          )}
                          <Tooltip title="Open contact lists">
                            <button
                              type="button"
                              onClick={() => openInNewTab(contactListPeekUrl)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
                            >
                              <LinkOutlined />
                            </button>
                          </Tooltip>
                        </div>
                      }
                      rules={[{ required: true, message: "Send to is required." }]}
                    >
                      <Select
                        size="large"
                        placeholder="Select recipient bucket"
                        options={sendToOptions}
                        onChange={(value) => {
                          form.setFieldValue("contactListId", undefined);
                          form.setFieldValue("segmentId", undefined);
                          setSegments([]);
                          if (value === "custom") return;
                        }}
                      />
                    </Form.Item>

                    {selectedSendTo && selectedSendTo !== "custom" && (
                      <Form.Item
                        name="contactListId"
                        label={labelWithHint(
                          "Contact List",
                          "Select the seeded contact list behind this recipient bucket."
                        )}
                        rules={[
                          {
                            required: true,
                            message: "Contact list is required for the selected send to value.",
                          },
                        ]}
                      >
                        <Select
                          size="large"
                          placeholder="Select contact list"
                          options={contactListOptions}
                          onChange={() => form.setFieldValue("segmentId", undefined)}
                          showSearch
                          notFoundContent="No contact lists found"
                        />
                      </Form.Item>
                    )}

                    {selectedSendTo && selectedSendTo !== "custom" && (
                      <Form.Item
                        name="segmentId"
                        label={labelWithHint(
                          "Segment",
                          "Optional. Narrow the selected contact list to a specific segment."
                        )}
                      >
                        <Select
                          size="large"
                          placeholder={
                            selectedContactListId ? "Select segment" : "Select a contact list first"
                          }
                          options={segmentOptions}
                          disabled={!selectedContactListId}
                          allowClear
                          showSearch
                          notFoundContent="No segments found for this contact list"
                        />
                      </Form.Item>
                    )}

                    <Form.Item
                      name="templateCode"
                      label={fieldHeader(
                        "Template",
                        "Choose a template whose variables match this mapping.",
                        {
                          label: "Open templates",
                          onClick: () => openInNewTab(templatePeekUrl),
                        }
                      )}
                      rules={[{ required: true, message: "Template is required." }]}
                    >
                      <Select
                        size="large"
                        placeholder="Select template"
                        options={channelFilteredTemplates.map((template) => ({
                          label: `${template.name || template.templateCode} (${
                            template.templateCode
                          })`,
                          value: template.templateCode,
                        }))}
                        showSearch
                        notFoundContent="No templates for the selected channel"
                      />
                    </Form.Item>

                    <Form.Item
                      name="senderAddress"
                      label={fieldHeader(
                        "Sender Address",
                        "Choose an active sender address for the selected channel.",
                        {
                          label: "Open sender addresses",
                          onClick: () => openInNewTab(senderAddressPeekUrl),
                        }
                      )}
                    >
                      <Select
                        size="large"
                        placeholder="Select sender address"
                        options={channelFilteredSenderAddresses.map((sender) => ({
                          label: sender.name
                            ? `${sender.name} (${sender.address})`
                            : sender.address,
                          value: sender.address,
                        }))}
                        disabled={!selectedChannel}
                        showSearch
                        notFoundContent="No active sender addresses for this channel"
                      />
                    </Form.Item>
                  </div>
                </div>
              </Card>

              <Card className="rounded-2xl">
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="text-base font-semibold text-gray-800">Advanced Details</div>
                    <div className="text-xs text-gray-400">
                      Optional metadata for integration, routing, and downstream processing.
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
                    <Form.Item
                      name="sourceService"
                      label={labelWithHint(
                        "Source Service",
                        "Upstream system that emitted the event."
                      )}
                    >
                      <Input size="large" placeholder="HYRE_CARGO" />
                    </Form.Item>

                    <Form.Item
                      name="eventType"
                      label={labelWithHint(
                        "Event Type",
                        "Technical event name, for example shipment.booked."
                      )}
                    >
                      <Input size="large" placeholder="shipment.booked" />
                    </Form.Item>

                    <Form.Item
                      name="recipientPath"
                      label={labelWithHint(
                        "Recipient Path",
                        "JSON path to the recipient inside the event payload."
                      )}
                    >
                      <Input size="large" placeholder="payload.customer.email" />
                    </Form.Item>
                  </div>
                </div>
              </Card>

              <div className="flex justify-end gap-3">
                <MyButton
                  name={isSubmitting ? "Saving..." : isEditMode ? "Update Action" : "Save Action"}
                  iconType={AppIconType.ADD}
                  onClick={() => void submitHandler()}
                  disabled={isSubmitting}
                />
              </div>
            </div>
          </Form>
        )}
      </div>
    </PageTemplate>
  );
}

export default ActionsCreatePage;
