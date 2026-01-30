import React, { useEffect, useMemo, useState } from "react";
import { Alert, Card, Form, Input, Select, Switch, Tag } from "antd";
import { MyButton, MySegmented, MyTable } from "components";
import { HumeTemplate } from "interfaces";
import { HUME_CHANNEL_OPTIONS, HUME_TEMPLATE_STATUS_OPTIONS } from "../constants/humeOptions";

interface TemplateFormProps {
  mode: "create" | "edit";
  initialTemplate?: HumeTemplate | null;
  onSubmit: (payload: Record<string, unknown>) => Promise<void>;
  isSubmitting?: boolean;
}

const fieldNamePattern = /^[a-zA-Z0-9_]+$/;

function TemplateForm({ mode, initialTemplate, onSubmit, isSubmitting }: TemplateFormProps) {
  const [form] = Form.useForm();
  const [dynamicFields, setDynamicFields] = useState<HumeTemplate["dynamicFields"]>([]);
  const [fieldName, setFieldName] = useState("");
  const [fieldType, setFieldType] = useState("string");
  const [fieldRequired, setFieldRequired] = useState(false);
  const [fieldError, setFieldError] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState("desktop");

  const channel = Form.useWatch("channel", form);
  const htmlContent = Form.useWatch("templateHtml", form);

  useEffect(() => {
    if (initialTemplate) {
      form.setFieldsValue({
        templateCode: initialTemplate.templateCode,
        channel: initialTemplate.channel,
        status: initialTemplate.status,
        templateHtml: initialTemplate.templateJson?.html || "",
        subject: initialTemplate.templateJson?.subject || "",
      });
      setDynamicFields(initialTemplate.dynamicFields || []);
    }
  }, [initialTemplate, form]);

  const dynamicFieldColumns = useMemo(
    () => [
      { title: "Field", dataIndex: "key" },
      { title: "Type", dataIndex: "type" },
      {
        title: "Required",
        dataIndex: "required",
        render: (value: boolean) => (value ? "Yes" : "No"),
      },
      {
        title: "Action",
        render: (_: unknown, record: { key: string }) => (
          <button
            className="text-red-500 text-sm"
            onClick={() =>
              setDynamicFields((prev) => prev.filter((item) => item.key !== record.key))
            }
          >
            Remove
          </button>
        ),
      },
    ],
    []
  );

  const addField = () => {
    const trimmed = fieldName.trim();
    if (!trimmed) {
      setFieldError("Field key is required.");
      return;
    }
    if (!fieldNamePattern.test(trimmed)) {
      setFieldError("Use letters, numbers, and underscores only.");
      return;
    }
    if (dynamicFields.some((field) => field.key === trimmed)) {
      setFieldError("Field keys must be unique.");
      return;
    }
    setDynamicFields((prev) => [
      ...prev,
      { key: trimmed, type: fieldType as any, required: fieldRequired },
    ]);
    setFieldName("");
    setFieldType("string");
    setFieldRequired(false);
    setFieldError("");
  };

  const handleSubmit = async () => {
    try {
      setSubmitError(null);
      const values = await form.validateFields();
      if (dynamicFields.length === 0) {
        setFieldError("Add at least one dynamic field.");
        return;
      }
      const payload: Record<string, unknown> = {
        templateCode: values.templateCode,
        channel: values.channel,
        status: values.status,
        templateStorageKey: values.templateStorageKey || undefined,
        dynamicFields,
        templateJson: {
          html: values.templateHtml || "",
          subject: values.subject || "",
        },
      };
      await onSubmit(payload);
    } catch (err: any) {
      if (err?.errorFields?.length) return;
      setSubmitError(err?.message || "Unable to submit template.");
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {submitError && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{submitError}</div>
      )}

      <Card className="rounded-2xl">
        <Form form={form} layout="vertical">
          <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
            <Form.Item
              name="templateCode"
              label="Template Code"
              rules={[{ required: true, message: "Template code is required." }]}
            >
              <Input size="large" placeholder="SHIPMENT_UPDATE" disabled={mode === "edit"} />
            </Form.Item>
            <Form.Item
              name="channel"
              label="Channel"
              rules={[{ required: true, message: "Channel is required." }]}
            >
              <Select size="large" options={HUME_CHANNEL_OPTIONS} />
            </Form.Item>
            <Form.Item
              name="status"
              label="Status"
              rules={[{ required: true, message: "Status is required." }]}
            >
              <Select size="large" options={HUME_TEMPLATE_STATUS_OPTIONS} />
            </Form.Item>
            <Form.Item name="templateStorageKey" label="Template Storage Key">
              <Input size="large" placeholder="storage/templates/hume/abc123.html" />
            </Form.Item>
            <Form.Item name="subject" label="Email Subject">
              <Input size="large" placeholder="Your shipment is on the way" />
            </Form.Item>
          </div>
        </Form>
        {mode === "edit" && initialTemplate && (
          <div className="mt-2">
            <Tag color="blue">Approval: {initialTemplate.approvedStatus}</Tag>
          </div>
        )}
      </Card>

      <Card className="rounded-2xl">
        <div className="flex flex-col gap-3">
          <div className="font-medium text-gray-800">Dynamic Fields</div>
          <div className="grid sm:grid-cols-[2fr_1fr_1fr_auto] grid-cols-1 gap-3 items-end">
            <Input
              size="large"
              placeholder="field_key"
              value={fieldName}
              onChange={(event) => setFieldName(event.target.value)}
            />
            <Select
              size="large"
              value={fieldType}
              onChange={(value) => setFieldType(value)}
              options={[
                { label: "String", value: "string" },
                { label: "Number", value: "number" },
                { label: "Boolean", value: "boolean" },
                { label: "Date", value: "date" },
              ]}
            />
            <div className="flex items-center gap-2">
              <Switch checked={fieldRequired} onChange={setFieldRequired} />
              <span className="text-sm">Required</span>
            </div>
            <MyButton name={"Add Field"} onClick={addField} />
          </div>
          {fieldError && <Alert type="warning" message={fieldError} showIcon />}
          {dynamicFields.length > 0 && (
            <MyTable columns={dynamicFieldColumns} data={dynamicFields} />
          )}
        </div>
      </Card>

      <Card className="rounded-2xl">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-base font-semibold text-gray-800">Template Editor</div>
            <div className="text-xs text-gray-400">Paste HTML content and preview the output</div>
          </div>
          <MySegmented
            activeTab={previewMode}
            setActiveTab={(value: string) => setPreviewMode(value)}
            tabs={[
              { label: "Desktop", key: "desktop" },
              { label: "Mobile", key: "mobile" },
            ]}
          />
        </div>
        <div className="grid lg:grid-cols-[1fr_340px] grid-cols-1 gap-4">
          <Input.TextArea
            rows={12}
            placeholder="<h1>Your HTML here</h1>"
            value={htmlContent}
            onChange={(event) => form.setFieldsValue({ templateHtml: event.target.value })}
          />
          <div
            className={`rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden transition-all ${
              previewMode === "mobile" ? "max-w-[260px]" : "max-w-full"
            }`}
          >
            <div className="bg-ash-50 px-4 py-3 border-b border-gray-200">
              <div className="text-xs text-gray-500">Preview</div>
              <div className="text-sm font-semibold text-gray-800">
                {channel === "sms" ? "SMS" : "Email"} Template
              </div>
            </div>
            <div className="p-4 text-sm text-gray-600">
              {htmlContent ? (
                <div
                  className="prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: htmlContent }}
                />
              ) : (
                <div className="text-gray-400">Paste HTML to preview.</div>
              )}
            </div>
          </div>
        </div>
      </Card>

      <div className="flex justify-end">
        <MyButton
          name={
            isSubmitting ? "Saving..." : mode === "edit" ? "Update Template" : "Create Template"
          }
          onClick={handleSubmit}
          disabled={isSubmitting}
        />
      </div>
    </div>
  );
}

export default TemplateForm;
