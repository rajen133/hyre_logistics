import { ArrowRightOutlined, InfoCircleOutlined } from "@ant-design/icons";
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
  HumeActionEntityTypeServiceMap,
  HumeActionEnum,
  HumeActionMapping,
  HumeActionSourceOptionsByEntityType,
  HumeActionSourcePathMap,
  HumeActionOptionsByEntityType,
  HumeContactList,
  HumeService,
  HumeTemplate,
  HumeTemplateField,
  SenderAddress,
} from "interfaces";
import { useParams } from "react-router-dom";
import { HUME_CHANNEL_OPTIONS, HUME_SERVICE_OPTIONS } from "../constants/humeOptions";
import { unwrapPaginatedApiData } from "../utils/contactList";
import { useHumeAccess } from "../access";

const { getApi, postApi } = Api();

type ActionBindingRow = {
  defaultValue?: string;
  key: string;
  sourcePath?: string;
  templateField: string;
};

type ActionFormValues = {
  action: HumeActionEnum;
  channel: HumeTemplate["channel"];
  contactListId: string;
  entityType: HumeActionEntityTypeEnum;
  name: string;
  segmentId?: string;
  senderAddress?: string;
  service: HumeService;
  templateCode: string;
};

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

function fieldLabel(label: string, hint: string, peek?: { label: string; onClick: () => void }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="inline-flex items-center gap-2">
        <span>{label}</span>
        <Tooltip title={hint}>
          <InfoCircleOutlined className="text-gray-400" />
        </Tooltip>
      </span>
      {peek ? (
        <Tooltip title={peek.label}>
          <button
            type="button"
            onClick={peek.onClick}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
          >
            <ArrowRightOutlined style={{ transform: "rotate(-45deg)" }} />
          </button>
        </Tooltip>
      ) : null}
    </div>
  );
}

function buildBindingRows(
  fields: HumeTemplateField[],
  existing: ActionBindingRow[]
): ActionBindingRow[] {
  return fields.map((field) => {
    const match = existing.find((item) => item.templateField === field.key);
    return {
      key: field.key,
      templateField: field.key,
      sourcePath: match?.sourcePath,
      defaultValue: match?.defaultValue,
    };
  });
}

function ActionsCreatePage() {
  const [form] = Form.useForm();
  const { id: mappingId } = useParams<{ id?: string }>();
  const isEditMode = Boolean(mappingId);
  const { canReadContactLists, canReadSegments, canReadSenderAddresses, canReadTemplates } =
    useHumeAccess();

  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [templates, setTemplates] = useState<HumeTemplate[]>([]);
  const [senderAddresses, setSenderAddresses] = useState<SenderAddress[]>([]);
  const [contactLists, setContactLists] = useState<HumeContactList[]>([]);
  const [segments, setSegments] = useState<Array<{ _id: string; name?: string }>>([]);
  const [bindingRows, setBindingRows] = useState<ActionBindingRow[]>([]);

  const selectedEntityType = Form.useWatch("entityType", form) as
    | HumeActionEntityTypeEnum
    | undefined;
  const selectedChannel = Form.useWatch("channel", form) as HumeTemplate["channel"] | undefined;
  const selectedTemplateCode = Form.useWatch("templateCode", form) as string | undefined;
  const selectedContactListId = Form.useWatch("contactListId", form) as string | undefined;
  const selectedSenderAddressValue = Form.useWatch("senderAddress", form) as string | undefined;

  const selectedTemplate = useMemo(
    () => templates.find((template) => template.templateCode === selectedTemplateCode),
    [selectedTemplateCode, templates]
  );

  const selectedContactList = useMemo(
    () => contactLists.find((list) => list._id === selectedContactListId),
    [contactLists, selectedContactListId]
  );

  const selectedSenderAddress = useMemo(
    () => senderAddresses.find((sender) => sender.address === selectedSenderAddressValue),
    [selectedSenderAddressValue, senderAddresses]
  );

  const actionOptions = useMemo(() => {
    if (!selectedEntityType) return [];
    return (HumeActionOptionsByEntityType[selectedEntityType] || []).map((action) => ({
      description: action.description,
      label: action.label,
      value: action.value,
    }));
  }, [selectedEntityType]);

  const serviceOptions = useMemo(() => {
    if (!selectedEntityType) return HUME_SERVICE_OPTIONS;
    const allowed = new Set(HumeActionEntityTypeServiceMap[selectedEntityType] || []);
    return HUME_SERVICE_OPTIONS.filter((option) => allowed.has(option.value as HumeService));
  }, [selectedEntityType]);

  const templateOptions = useMemo(() => {
    return templates
      .filter((template) => (selectedChannel ? template.channel === selectedChannel : true))
      .filter((template) => template.status === "active" || template.isActive)
      .map((template) => ({
        label: `${template.name || template.templateCode} (${template.templateCode})`,
        value: template.templateCode,
      }));
  }, [selectedChannel, templates]);

  const contactListOptions = useMemo(
    () =>
      contactLists.map((contactList) => ({
        label: (
          <div className="flex items-center justify-between gap-2">
            <span>{contactList.name}</span>
            {contactList.isSeed ? <span className="text-[11px] text-gray-400">Seeded</span> : null}
          </div>
        ),
        value: contactList._id,
      })),
    [contactLists]
  );

  const segmentOptions = useMemo(
    () =>
      segments.map((segment) => ({
        label: segment.name || segment._id,
        value: segment._id,
      })),
    [segments]
  );

  const sourceOptions = useMemo(() => {
    if (!selectedEntityType) return [];
    return HumeActionSourceOptionsByEntityType[selectedEntityType] || [];
  }, [selectedEntityType]);

  const loadLookups = async () => {
    const [templateRes, senderRes, contactRes] = await Promise.all([
      canReadTemplates ? getApi(ApiUrl.hume.templates) : Promise.resolve([]),
      canReadSenderAddresses
        ? getApi(ApiUrl.hume.senderAddresses, { activeOnly: true })
        : Promise.resolve({}),
      canReadContactLists
        ? getApi(ApiUrl.hume.contactLists, { activeOnly: true, filterType: "all" })
        : Promise.resolve([]),
    ]);
    setTemplates(unwrapList<HumeTemplate>(templateRes));
    setSenderAddresses(
      canReadSenderAddresses ? unwrapPaginatedApiData<SenderAddress>(senderRes).docs : []
    );
    setContactLists(unwrapList<HumeContactList>(contactRes));
  };

  const loadSegments = async (contactListId?: string) => {
    if (!contactListId || !canReadSegments) {
      setSegments([]);
      return;
    }
    try {
      const res = await getApi(ApiUrl.hume.segments, { contactListId });
      const data = unwrapPaginatedApiData<{ _id: string; name?: string }>(res);
      setSegments(data.docs);
    } catch {
      setSegments([]);
    }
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
      name: mapping.name,
      senderAddress: mapping.senderAddress,
      service: mapping.service,
      segmentId: mapping.segmentId,
      templateCode: mapping.templateCode,
    });
    await loadSegments(mapping.contactListId);
    setBindingRows(
      (mapping.variableBindings || []).map((binding) => ({
        key: binding.templateField,
        templateField: binding.templateField,
        sourcePath: binding.sourcePath,
        defaultValue: binding.defaultValue ? String(binding.defaultValue) : undefined,
      }))
    );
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
            channel: "email",
          });
        }
      } catch (error) {
        setInfoMessage(getErrorMessage(error, "Failed to load action form."));
      } finally {
        setIsLoading(false);
      }
    };

    void bootstrap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canReadContactLists, canReadSegments, canReadSenderAddresses, canReadTemplates, mappingId]);

  useEffect(() => {
    if (!selectedEntityType) return;
    const currentAction = form.getFieldValue("action") as HumeActionEnum | undefined;
    if (
      currentAction &&
      !HumeActionEntityTypeActionMap[selectedEntityType]?.includes(currentAction)
    ) {
      form.setFieldValue("action", undefined);
    }
    const allowedServices = HumeActionEntityTypeServiceMap[selectedEntityType] || [];
    const currentService = form.getFieldValue("service") as HumeService | undefined;
    if (currentService && !allowedServices.includes(currentService)) {
      form.setFieldValue("service", allowedServices[0]);
    } else if (!currentService && allowedServices[0]) {
      form.setFieldValue("service", allowedServices[0]);
    }
  }, [form, selectedEntityType]);

  useEffect(() => {
    const currentTemplateCode = form.getFieldValue("templateCode") as string | undefined;
    if (!currentTemplateCode) return;
    const currentTemplate = templates.find(
      (template) => template.templateCode === currentTemplateCode
    );
    if (currentTemplate && selectedChannel && currentTemplate.channel !== selectedChannel) {
      form.setFieldValue("templateCode", undefined);
      setBindingRows([]);
    }
  }, [form, selectedChannel, templates]);

  useEffect(() => {
    if (!selectedTemplate) {
      setBindingRows([]);
      return;
    }
    setBindingRows((prev) => buildBindingRows(selectedTemplate.dynamicFields || [], prev));
  }, [selectedTemplate]);

  useEffect(() => {
    void loadSegments(selectedContactListId);
  }, [canReadSegments, selectedContactListId]);

  const contactListPeekUrl = selectedContactList
    ? PageLinks.hume.contactListDetail(selectedContactList._id)
    : PageLinks.hume.contactLists;
  const templatePeekUrl = selectedTemplate
    ? PageLinks.hume.templateDetail(selectedTemplate._id)
    : PageLinks.hume.template;
  const senderAddressPeekUrl = PageLinks.hume.senderAddress;

  const submitHandler = async () => {
    try {
      const values = (await form.validateFields()) as ActionFormValues;
      if (!bindingRows.length && (selectedTemplate?.dynamicFields?.length || 0) > 0) {
        setInfoMessage("Add variable bindings for the selected template.");
        return;
      }
      const missingSource = bindingRows.find((row) => !row.sourcePath);
      if (missingSource) {
        setInfoMessage(`Select a source value for ${missingSource.templateField}.`);
        return;
      }
      const missingTemplateValue = bindingRows.find((row) => !row.templateField);
      if (missingTemplateValue) {
        setInfoMessage("Select a template variable for every binding row.");
        return;
      }
      const invalidSource = bindingRows.find(
        (row) => row.sourcePath && !HumeActionSourcePathMap[row.sourcePath]
      );
      if (invalidSource) {
        setInfoMessage(`Invalid source path: ${invalidSource.sourcePath}`);
        return;
      }

      setIsSubmitting(true);
      const payload = {
        _id: mappingId,
        action: values.action,
        channel: values.channel,
        contactListId: values.contactListId,
        entityType: values.entityType,
        name: values.name.trim(),
        senderAddress: values.senderAddress || undefined,
        segmentId: values.segmentId || undefined,
        service: values.service,
        sourceFields: Array.from(
          new Set(bindingRows.map((row) => row.sourcePath).filter(Boolean))
        ) as string[],
        templateCode: values.templateCode,
        variableBindings: bindingRows.map((row) => ({
          defaultValue: row.defaultValue || undefined,
          sourcePath: row.sourcePath || "",
          templateField: row.templateField,
        })),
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
                      Define the service, entity, action, channel, template, and target contact
                      list.
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
                    <Form.Item
                      name="name"
                      label={fieldLabel("Action Name", "Human-readable label for this mapping.")}
                      rules={[{ required: true, message: "Action name is required." }]}
                    >
                      <Input size="large" placeholder="Shipment created email for customers" />
                    </Form.Item>

                    <Form.Item
                      name="entityType"
                      label={fieldLabel(
                        "Entity Type",
                        "Choose the business object that emits the event."
                      )}
                      rules={[{ required: true, message: "Entity type is required." }]}
                    >
                      <Select
                        size="large"
                        placeholder="Select entity type"
                        options={HumeActionEntityTypeOptions}
                        onChange={() => {
                          form.setFieldValue("action", undefined);
                          form.setFieldValue("service", undefined);
                        }}
                      />
                    </Form.Item>

                    <Form.Item
                      name="service"
                      label={fieldLabel("Service", "The owning Hyre service for this action.")}
                      rules={[{ required: true, message: "Service is required." }]}
                    >
                      <Select
                        size="large"
                        placeholder="Select service"
                        options={serviceOptions}
                        showSearch
                      />
                    </Form.Item>

                    <Form.Item
                      name="action"
                      label={fieldLabel(
                        "Action",
                        "Pick a strict event name for the selected entity."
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
                        optionRender={(option) => {
                          const data = option.data as { description?: string; label?: string };
                          return (
                            <div className="flex flex-col">
                              <span>{data.label || option.label}</span>
                              {data.description ? (
                                <span className="text-[11px] text-gray-400">
                                  {data.description}
                                </span>
                              ) : null}
                            </div>
                          );
                        }}
                      />
                    </Form.Item>

                    <Form.Item
                      name="channel"
                      label={fieldLabel(
                        "Channel",
                        "Template and sender lists are filtered by channel."
                      )}
                      rules={[{ required: true, message: "Channel is required." }]}
                    >
                      <Select
                        size="large"
                        placeholder="Select channel"
                        options={HUME_CHANNEL_OPTIONS}
                        onChange={() => {
                          form.setFieldValue("templateCode", undefined);
                          form.setFieldValue("senderAddress", undefined);
                          setBindingRows([]);
                        }}
                      />
                    </Form.Item>

                    <Form.Item
                      name="contactListId"
                      label={fieldLabel(
                        "Contact List",
                        "Choose an active contact list. The diagonal icon opens the list in a new tab.",
                        {
                          label: "Open contact list",
                          onClick: () => openInNewTab(contactListPeekUrl),
                        }
                      )}
                      rules={[{ required: true, message: "Contact list is required." }]}
                    >
                      <Select
                        size="large"
                        placeholder={
                          canReadContactLists
                            ? "Select contact list"
                            : "No permission to read contact lists"
                        }
                        options={contactListOptions}
                        onChange={() => form.setFieldValue("segmentId", undefined)}
                        disabled={!canReadContactLists}
                        showSearch
                      />
                    </Form.Item>

                    <Form.Item
                      name="segmentId"
                      label={fieldLabel(
                        "Segment",
                        "Optional. Narrow the contact list to a segment."
                      )}
                    >
                      <Select
                        size="large"
                        placeholder={
                          selectedContactListId ? "Select segment" : "Select a contact list first"
                        }
                        options={segmentOptions}
                        disabled={!selectedContactListId || !canReadSegments}
                        allowClear
                        showSearch
                        notFoundContent={
                          canReadSegments
                            ? "No segments found for this contact list"
                            : "No permission to read segments"
                        }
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
                      Pick the template and sender for the selected channel.
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
                    <Form.Item
                      name="templateCode"
                      label={fieldLabel(
                        "Template",
                        "Only active templates for the selected channel are shown.",
                        selectedTemplate
                          ? {
                              label: "Open template",
                              onClick: () => openInNewTab(templatePeekUrl),
                            }
                          : undefined
                      )}
                      rules={[{ required: true, message: "Template is required." }]}
                    >
                      <Select
                        size="large"
                        placeholder={
                          canReadTemplates ? "Select template" : "No permission to read templates"
                        }
                        options={templateOptions}
                        disabled={!canReadTemplates}
                        showSearch
                        notFoundContent={
                          canReadTemplates
                            ? "No active templates for this channel"
                            : "No permission to read templates"
                        }
                      />
                    </Form.Item>

                    <Form.Item
                      name="senderAddress"
                      label={fieldLabel(
                        "Sender Address",
                        "Choose an active sender address for the selected channel.",
                        selectedSenderAddress
                          ? {
                              label: "Open sender address",
                              onClick: () => openInNewTab(senderAddressPeekUrl),
                            }
                          : undefined
                      )}
                    >
                      <Select
                        size="large"
                        placeholder={
                          canReadSenderAddresses
                            ? "Select sender address"
                            : "No permission to read sender addresses"
                        }
                        options={senderAddresses
                          .filter((sender) =>
                            selectedChannel ? sender.channel === selectedChannel : true
                          )
                          .map((sender) => ({
                            label: sender.name
                              ? `${sender.name} (${sender.address})`
                              : sender.address,
                            value: sender.address,
                          }))}
                        disabled={!selectedChannel || !canReadSenderAddresses}
                        showSearch
                        notFoundContent={
                          canReadSenderAddresses
                            ? "No active sender addresses for this channel"
                            : "No permission to read sender addresses"
                        }
                      />
                    </Form.Item>
                  </div>
                </div>
              </Card>

              <Card className="rounded-2xl">
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="text-base font-semibold text-gray-800">Variable Bindings</div>
                    <div className="text-xs text-gray-400">
                      Map template variables to source data and define a fallback default value.
                    </div>
                  </div>

                  {!selectedTemplate ? (
                    <Alert
                      type="info"
                      showIcon
                      message="Select a template to configure variable bindings."
                    />
                  ) : selectedTemplate.dynamicFields?.length === 0 ? (
                    <Alert
                      type="info"
                      showIcon
                      message="The selected template has no dynamic variables."
                    />
                  ) : (
                    <div className="flex flex-col gap-3">
                      <div className="grid grid-cols-[1.3fr_1.7fr_1fr] gap-3 text-xs font-semibold text-gray-500">
                        <div>Template Variable</div>
                        <div>Source Value</div>
                        <div>Default Value</div>
                      </div>
                      {bindingRows.map((row, index) => (
                        <div
                          key={row.key}
                          className="grid grid-cols-[1.3fr_1.7fr_1fr] gap-3 items-start rounded-xl border border-gray-200 bg-gray-50 p-3"
                        >
                          <div className="flex flex-col gap-1">
                            <div className="text-[11px] uppercase tracking-wide text-gray-400">
                              Template Variable
                            </div>
                            <Select
                              size="large"
                              value={row.templateField}
                              options={(selectedTemplate.dynamicFields || []).map((field) => ({
                                label: `{{${field.key}}}`,
                                value: field.key,
                              }))}
                              onChange={(value) =>
                                setBindingRows((prev) =>
                                  prev.map((item, itemIndex) =>
                                    itemIndex === index ? { ...item, templateField: value } : item
                                  )
                                )
                              }
                              showSearch
                            />
                          </div>
                          <div className="flex flex-col gap-1">
                            <div className="text-[11px] uppercase tracking-wide text-gray-400">
                              Source Value
                            </div>
                            <Select
                              size="large"
                              value={row.sourcePath}
                              placeholder={
                                selectedEntityType
                                  ? "Select source value"
                                  : "Select an entity type first"
                              }
                              disabled={!selectedEntityType}
                              options={sourceOptions}
                              onChange={(value) =>
                                setBindingRows((prev) =>
                                  prev.map((item, itemIndex) =>
                                    itemIndex === index ? { ...item, sourcePath: value } : item
                                  )
                                )
                              }
                              showSearch
                              optionFilterProp="label"
                              optionLabelProp="label"
                            />
                          </div>
                          <div className="flex flex-col gap-1">
                            <div className="text-[11px] uppercase tracking-wide text-gray-400">
                              Default Value
                            </div>
                            <Input
                              size="large"
                              value={row.defaultValue}
                              placeholder="Fallback value"
                              onChange={(event) =>
                                setBindingRows((prev) =>
                                  prev.map((item, itemIndex) =>
                                    itemIndex === index
                                      ? { ...item, defaultValue: event.target.value }
                                      : item
                                  )
                                )
                              }
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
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
