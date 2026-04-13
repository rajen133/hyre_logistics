import React, { useEffect, useState } from "react";
import { Alert, Card, Form, Input, Select } from "antd";
import { MyButton, PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import { HumeTemplate, SenderAddress } from "interfaces";
import Api from "services/Api";
import {
  HUME_CHANNEL_OPTIONS,
  HUME_SEND_TO_OPTIONS,
  HUME_SERVICE_OPTIONS,
} from "../constants/humeOptions";
import { unwrapPaginatedApiData } from "../utils/contactList";

const { getApi, postApi } = Api();

type ActionFormValues = {
  action: string;
  service: string;
  entityType: string;
  channel: string;
  sendTo: string;
  templateCode: string;
  sourceService?: string;
  eventType?: string;
  senderAddress?: string;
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

function ActionsCreatePage() {
  const [form] = Form.useForm();
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [templates, setTemplates] = useState<HumeTemplate[]>([]);
  const [senderAddresses, setSenderAddresses] = useState<SenderAddress[]>([]);
  const selectedChannel = Form.useWatch("channel", form) as SenderAddress["channel"] | undefined;

  const fetchTemplates = async () => {
    try {
      const [templateRes, senderRes] = await Promise.all([
        getApi(ApiUrl.hume.templates),
        getApi(ApiUrl.hume.senderAddresses, { activeOnly: true }),
      ]);
      setTemplates(unwrapList<HumeTemplate>(templateRes));
      setSenderAddresses(unwrapPaginatedApiData<SenderAddress>(senderRes).docs);
    } catch {
      setTemplates([]);
      setSenderAddresses([]);
    }
  };

  useEffect(() => {
    void fetchTemplates();
  }, []);

  const submitHandler = async () => {
    try {
      const values = (await form.validateFields()) as ActionFormValues;
      setIsSubmitting(true);
      const payload = {
        action: values.action,
        service: values.service,
        entityType: values.entityType,
        channel: values.channel,
        sendTo: values.sendTo,
        templateCode: values.templateCode,
        sourceService: values.sourceService || undefined,
        eventType: values.eventType || undefined,
        senderAddress: values.senderAddress || undefined,
      };
      await postApi(ApiUrl.hume.actionMappings, payload);
      setInfoMessage("Action mapping saved.");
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

  return (
    <PageTemplate title={"Create Action"} backLink={PageLinks.hume.actions} transparentPage>
      <div className="flex flex-col gap-4">
        {infoMessage && (
          <Alert
            type={infoMessage === "Action mapping saved." ? "success" : "error"}
            message={infoMessage}
            showIcon
          />
        )}
        <Card className="rounded-2xl">
          <Form form={form} layout="vertical">
            <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
              <Form.Item
                name="action"
                label="Action Name"
                rules={[{ required: true, message: "Action name is required." }]}
              >
                <Input size="large" placeholder="shipment_created" />
              </Form.Item>
              <Form.Item
                name="service"
                label="Service"
                rules={[{ required: true, message: "Service is required." }]}
              >
                <Select size="large" options={HUME_SERVICE_OPTIONS} />
              </Form.Item>
              <Form.Item
                name="entityType"
                label="Entity Type"
                rules={[{ required: true, message: "Entity type is required." }]}
              >
                <Input size="large" placeholder="shipment" />
              </Form.Item>
              <Form.Item
                name="channel"
                label="Channel"
                rules={[{ required: true, message: "Channel is required." }]}
              >
                <Select
                  size="large"
                  options={HUME_CHANNEL_OPTIONS}
                  onChange={() => form.setFieldValue("senderAddress", undefined)}
                />
              </Form.Item>
              <Form.Item
                name="sendTo"
                label="Send To"
                rules={[{ required: true, message: "Send to is required." }]}
              >
                <Select size="large" options={HUME_SEND_TO_OPTIONS} />
              </Form.Item>
              <Form.Item
                name="templateCode"
                label="Template"
                rules={[{ required: true, message: "Template code is required." }]}
              >
                <Select
                  size="large"
                  options={templates.map((template) => ({
                    label: template.templateCode,
                    value: template.templateCode,
                  }))}
                />
              </Form.Item>
              <Form.Item name="sourceService" label="Source Service">
                <Input size="large" placeholder="hyre" />
              </Form.Item>
              <Form.Item name="eventType" label="Event Type">
                <Input size="large" placeholder="shipment.created" />
              </Form.Item>
              <Form.Item name="senderAddress" label="Sender Address">
                <Select
                  size="large"
                  placeholder="Select active sender address"
                  disabled={!selectedChannel}
                  showSearch
                  options={senderAddresses
                    .filter((sender) =>
                      selectedChannel ? sender.channel === selectedChannel : true
                    )
                    .map((sender) => ({
                      label: sender.name ? `${sender.name} (${sender.address})` : sender.address,
                      value: sender.address,
                    }))}
                  notFoundContent="No active sender addresses for this channel"
                />
              </Form.Item>
            </div>
          </Form>
        </Card>
        <div className="flex justify-end">
          <MyButton
            name={isSubmitting ? "Saving..." : "Save Action"}
            onClick={() => void submitHandler()}
            disabled={isSubmitting}
          />
        </div>
      </div>
    </PageTemplate>
  );
}

export default ActionsCreatePage;
