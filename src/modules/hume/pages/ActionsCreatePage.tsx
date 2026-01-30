import React, { useEffect, useState } from "react";
import { Alert, Card, Form, Input, Select } from "antd";
import { MyButton, PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import Api from "services/Api";
import {
  HUME_CHANNEL_OPTIONS,
  HUME_SEND_TO_OPTIONS,
  HUME_SERVICE_OPTIONS,
} from "../constants/humeOptions";

const { getApi, postApi } = Api();

function ActionsCreatePage() {
  const [form] = Form.useForm();
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [templates, setTemplates] = useState<any[]>([]);

  const fetchTemplates = async () => {
    try {
      const res = await getApi(ApiUrl.hume.templates);
      const data = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res?.data
          : res?.data?.docs || res?.docs || res?.data || [];
      setTemplates(Array.isArray(data) ? data : []);
    } catch {
      setTemplates([]);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  const submitHandler = async () => {
    try {
      const values = await form.validateFields();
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
    } catch (err: any) {
      if (err?.errorFields?.length) return;
      setInfoMessage(err?.message || "Unable to save action mapping.");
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
                <Select size="large" options={HUME_CHANNEL_OPTIONS} />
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
                <Input size="large" placeholder="notifications@hyre.com" />
              </Form.Item>
            </div>
          </Form>
        </Card>
        <div className="flex justify-end">
          <MyButton
            name={isSubmitting ? "Saving..." : "Save Action"}
            onClick={submitHandler}
            disabled={isSubmitting}
          />
        </div>
      </div>
    </PageTemplate>
  );
}

export default ActionsCreatePage;
