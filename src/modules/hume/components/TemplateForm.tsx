import React, { useEffect, useMemo, useState } from "react";
import { Alert, Card, Form, Input, Select, Switch, Tag, Upload } from "antd";
import type { UploadFile } from "antd/es/upload/interface";
import { MyButton, MyTable } from "components";
import { HumpTemplate } from "interfaces";

interface TemplateFormProps {
  mode: "create" | "edit";
  initialTemplate?: HumpTemplate | null;
  onSubmit: (payload: Record<string, unknown>) => Promise<void>;
  isSubmitting?: boolean;
}

const fieldNamePattern = /^[a-zA-Z0-9_]+$/;

function TemplateForm({ mode, initialTemplate, onSubmit, isSubmitting }: TemplateFormProps) {
  const [form] = Form.useForm();
  const [dynamicFields, setDynamicFields] = useState<HumpTemplate["dynamicFields"]>([]);
  const [fieldName, setFieldName] = useState("");
  const [fieldRequired, setFieldRequired] = useState(false);
  const [fieldError, setFieldError] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const channel = Form.useWatch("channel", form);

  useEffect(() => {
    if (initialTemplate) {
      form.setFieldsValue({
        name: initialTemplate.name,
        templateCode: initialTemplate.templateCode,
        channel: initialTemplate.channel,
        status: initialTemplate.status,
      });
      setDynamicFields(initialTemplate.dynamicFields || []);
    }
  }, [initialTemplate, form]);

  const dynamicFieldColumns = useMemo(
    () => [
      { title: "Field", dataIndex: "name" },
      {
        title: "Required",
        dataIndex: "required",
        render: (value: boolean) => (value ? "Yes" : "No"),
      },
      {
        title: "Action",
        render: (_: unknown, record: { name: string }) => (
          <button
            className="text-red-500 text-sm"
            onClick={() =>
              setDynamicFields((prev) => prev.filter((item) => item.name !== record.name))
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
      setFieldError("Field name is required.");
      return;
    }
    if (!fieldNamePattern.test(trimmed)) {
      setFieldError("Use letters, numbers, and underscores only.");
      return;
    }
    if (dynamicFields.some((field) => field.name === trimmed)) {
      setFieldError("Field names must be unique.");
      return;
    }
    setDynamicFields((prev) => [...prev, { name: trimmed, required: fieldRequired }]);
    setFieldName("");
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
        name: values.name,
        templateCode: values.templateCode,
        channel: values.channel,
        status: values.status,
        dynamicFields,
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
              name="name"
              label="Template Name"
              rules={[{ required: true, message: "Template name is required." }]}
            >
              <Input size="large" placeholder="Shipment update" />
            </Form.Item>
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
              <Select
                size="large"
                options={[
                  { label: "Email", value: "email" },
                  { label: "SMS", value: "sms" },
                ]}
              />
            </Form.Item>
            <Form.Item
              name="status"
              label="Status"
              rules={[{ required: true, message: "Status is required." }]}
            >
              <Select
                size="large"
                options={[
                  { label: "Draft", value: "draft" },
                  { label: "Active", value: "active" },
                  { label: "Archived", value: "archived" },
                ]}
              />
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
          <div className="grid sm:grid-cols-[2fr_1fr_auto] grid-cols-1 gap-3 items-end">
            <Input
              size="large"
              placeholder="field_name"
              value={fieldName}
              onChange={(event) => setFieldName(event.target.value)}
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

      {channel === "email" && (
        <Card className="rounded-2xl">
          <div className="flex flex-col gap-2">
            <div className="font-medium text-gray-800">Attachment Upload</div>
            <Upload
              fileList={fileList}
              onChange={(info) => setFileList(info.fileList)}
              beforeUpload={() => false}
            >
              <MyButton name={"Upload Attachment"} />
            </Upload>
            <span className="text-xs text-gray-500">
              Attachments are staged locally for review before sending.
            </span>
          </div>
        </Card>
      )}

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
