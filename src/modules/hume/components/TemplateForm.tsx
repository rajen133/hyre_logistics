import React, { useEffect, useState } from "react";
import { Card, Form, Input, Modal, Select, Steps, Tag } from "antd";
import { MyButton } from "components";
import { ApiUrl } from "constant";
import { HumeContentType, HumeTemplate } from "interfaces";
import Api from "services/Api";
import { HUME_CHANNEL_OPTIONS, HUME_TEMPLATE_CONTENT_TYPE_OPTIONS } from "../constants/humeOptions";
import SmsComposer from "./SmsComposer";
import PlainTextEmailEditor, { PreviewDevice } from "./PlainTextEmailEditor";
import HtmlTemplateEditor from "./HtmlTemplateEditor";
import AttachmentsCard from "./AttachmentsCard";

interface TemplateFormProps {
  mode: "create" | "edit";
  initialTemplate?: HumeTemplate | null;
  onSubmit: (payload: Record<string, unknown>) => Promise<void>;
  isSubmitting?: boolean;
  initialChannel?: "email" | "sms";
}

const { getApi, postApi } = Api();
const SMS_MAX_LENGTH = 320;
const EMAIL_PLAIN_MAX_LENGTH = 1500;

function TemplateForm({
  mode,
  initialTemplate,
  onSubmit,
  isSubmitting,
  initialChannel,
}: TemplateFormProps) {
  const [form] = Form.useForm();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [attachments, setAttachments] = useState<HumeTemplate["attachments"]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [attachmentUrls, setAttachmentUrls] = useState<Record<string, string>>({});
  const [textPreviewDevice, setTextPreviewDevice] = useState<PreviewDevice>("desktop");

  const defaultChannel = initialTemplate?.channel || initialChannel || "email";
  const defaultContentType = defaultChannel === "sms" ? "plain_text" : "html";

  const channel = Form.useWatch("channel", form);
  const effectiveChannel = channel || defaultChannel;
  const contentType = Form.useWatch("contentType", form) as HumeContentType | undefined;
  const currentContentType =
    contentType || (effectiveChannel === "sms" ? "plain_text" : defaultContentType);
  const content = Form.useWatch("content", form) || "";
  const isChannelLocked = mode === "edit" || Boolean(initialChannel);
  const isContentTypeLocked = mode === "edit" || effectiveChannel === "sms";

  useEffect(() => {
    if (initialTemplate) {
      form.setFieldsValue({
        name: initialTemplate.name,
        description: initialTemplate.description,
        templateCode: initialTemplate.templateCode,
        channel: initialTemplate.channel,
        status: initialTemplate.status,
        templateStorageKey: initialTemplate.templateStorageKey,
        contentType:
          initialTemplate.contentType ||
          (initialTemplate.templateJson?.html ? "html" : "plain_text"),
        content: initialTemplate.content || initialTemplate.templateJson?.html || "",
      });
      setAttachments(initialTemplate.attachments || []);
    }
  }, [initialTemplate, form]);

  useEffect(() => {
    if (initialTemplate) return;
    form.setFieldsValue({
      channel: defaultChannel,
      contentType: defaultContentType,
      status: "active",
    });
  }, [defaultChannel, defaultContentType, form, initialTemplate]);

  useEffect(() => {
    if (!channel) return;
    if (effectiveChannel === "sms") {
      form.setFieldsValue({ contentType: "plain_text" });
    }
    if (!form.getFieldValue("contentType")) {
      form.setFieldsValue({ contentType: effectiveChannel === "sms" ? "plain_text" : "html" });
    }
  }, [effectiveChannel, form]);

  useEffect(() => {
    // Keep form state aligned with the derived content type so it survives step switches.
    if (currentContentType && form.getFieldValue("contentType") !== currentContentType) {
      form.setFieldsValue({ contentType: currentContentType });
    }
  }, [currentContentType, form]);

  useEffect(() => {
    let isActive = true;
    const fetchUrls = async () => {
      const pending = (attachments || [])
        .map((item) => item.storageKey)
        .filter((key) => key && !attachmentUrls[key]);
      if (pending.length === 0) return;
      const results = await Promise.all(
        pending.map(async (key) => {
          try {
            const res = await getApi(ApiUrl.file.fetch_hume, { key });
            return { key, url: res?.data?.url };
          } catch (error) {
            return { key, url: undefined };
          }
        })
      );
      if (!isActive) return;
      setAttachmentUrls((prev) => {
        const next = { ...prev };
        results.forEach((result) => {
          if (result.url) next[result.key] = result.url;
        });
        return next;
      });
    };
    fetchUrls();
    return () => {
      isActive = false;
    };
  }, [attachments, attachmentUrls]);

  const createPresignedUpload = async (file: File, purpose: string) => {
    const res = await postApi(ApiUrl.file.presign_upload, {
      purpose,
      mimeType: file.type || "application/octet-stream",
      size: file.size,
      originalName: file.name,
    });
    return res?.data;
  };

  const uploadToPresigned = async (presign: any, file: File) => {
    const formData = new FormData();
    Object.entries(presign?.uploadFields || {}).forEach(([key, value]) => {
      formData.append(key, value as string);
    });
    formData.append("file", file);
    const response = await fetch(presign?.uploadUrl, {
      method: "POST",
      body: formData,
      mode: "no-cors", // avoid CORS block on S3
    });
    // In no-cors mode status is 0; assume success unless network error thrown
    if (!response || (response.type !== "opaque" && !response.ok)) {
      throw new Error("Failed to upload file.");
    }
  };

  const uploadAttachment = async (options: any) => {
    const { file, onSuccess, onError } = options;
    try {
      setIsUploading(true);
      const presign = await createPresignedUpload(file, "HUME_TEMPLATE");
      await uploadToPresigned(presign, file);
      const storageKey = presign?.storageKey;
      setAttachments((prev) => [
        ...(prev || []),
        {
          name: file.name,
          storageKey,
          mime: file.type,
          size: file.size,
        },
      ]);
      onSuccess?.(storageKey);
    } catch (error: any) {
      onError?.(error);
      setSubmitError(error?.message || "Failed to upload attachment.");
    } finally {
      setIsUploading(false);
    }
  };

  const removeAttachment = async (storageKey?: string) => {
    if (!storageKey) return;
    setAttachments((prev) => (prev || []).filter((item) => item.storageKey !== storageKey));
    setAttachmentUrls((prev) => {
      const next = { ...prev };
      delete next[storageKey];
      return next;
    });
  };

  const uploadTemplateContent = async (value: string, type: HumeContentType) => {
    // Use text/plain to comply with S3 presign policy (Content-Type eq text/plain)
    const blob = new Blob([value], { type: "text/plain" });
    const file = new File([blob], type === "html" ? "template.html" : "template.txt", {
      type: "text/plain",
    });
    console.log("[TemplateForm] uploadTemplateContent start", { type, size: file.size });
    const presign = await createPresignedUpload(file, "HUME_TEMPLATE");
    await uploadToPresigned(presign, file);
    console.log("[TemplateForm] uploadTemplateContent success", {
      storageKey: presign?.storageKey,
    });
    return presign?.storageKey;
  };

  const handleSubmit = async () => {
    try {
      setSubmitError(null);
      console.log("[TemplateForm] handleSubmit invoked");
      const values = await form.validateFields();
      console.log("[TemplateForm] validated values", values);
      if (!content || String(content).trim().length === 0) {
        setSubmitError("Template content is required.");
        return;
      }
      if (effectiveChannel === "sms" && content.length > SMS_MAX_LENGTH) {
        setSubmitError(`SMS content cannot exceed ${SMS_MAX_LENGTH} characters.`);
        return;
      }
      if (
        effectiveChannel === "email" &&
        currentContentType === "plain_text" &&
        content.length > EMAIL_PLAIN_MAX_LENGTH
      ) {
        setSubmitError(`Plain text email cannot exceed ${EMAIL_PLAIN_MAX_LENGTH} characters.`);
        return;
      }
      const resolvedContentType =
        values.contentType ||
        currentContentType ||
        (values.channel === "sms" ? "plain_text" : "html");
      const finalContentType: HumeContentType =
        values.channel === "sms" ? "plain_text" : (resolvedContentType as HumeContentType);
      form.setFieldsValue({ contentType: finalContentType });
      const storageKey = await uploadTemplateContent(content, finalContentType);
      console.log("[TemplateForm] storageKey received", storageKey);
      const payload: Record<string, unknown> = {
        _id: mode === "edit" ? initialTemplate?._id : undefined,
        name: values.name,
        description: values.description || undefined,
        channel: values.channel,
        contentType: finalContentType,
        // Only persist storage key; avoid storing full content in DB
        status: "active",
        templateStorageKey: storageKey,
        attachments: attachments?.length ? attachments : undefined,
      };
      console.log("[TemplateForm] submit payload", payload);
      await onSubmit(payload);
      console.log("[TemplateForm] onSubmit resolved");
    } catch (err: any) {
      console.error("[TemplateForm] submit error", err);
      if (err?.errorFields?.length) return;
      setSubmitError(err?.message || "Unable to submit template.");
    }
  };

  const handleSave = () => {
    if (mode === "edit") {
      Modal.confirm({
        title: "Update template?",
        content: "This will overwrite the existing template content.",
        okText: "Update",
        cancelText: "Cancel",
        onOk: () => handleSubmit(),
      });
    } else {
      handleSubmit();
    }
  };

  const formatBytes = (value?: number) => {
    if (value === null || value === undefined) return "";
    if (value < 1024) return `${value} B`;
    if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`;
    if (value < 1024 * 1024 * 1024) return `${(value / (1024 * 1024)).toFixed(1)} MB`;
    return `${(value / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  };

  const nextStep = async () => {
    try {
      await form.validateFields(["name", "channel", "contentType"]);
      setCurrentStep(1);
    } catch (error) {}
  };

  const prevStep = () => {
    setCurrentStep(0);
  };

  const updateContent = (value: string) => {
    form.setFieldsValue({ content: value || "" });
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {submitError && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{submitError}</div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-gray-500">
          {currentStep === 0 ? "Setup template basics" : "Design content and preview"}
        </div>
        {currentStep === 0 ? (
          <MyButton name="Next" onClick={nextStep} />
        ) : (
          <div className="flex items-center gap-3">
            <MyButton name="Back" variant="outlined" onClick={prevStep} />
            <MyButton
              name={isSubmitting ? "Saving..." : "Save"}
              onClick={handleSave}
              disabled={isSubmitting}
            />
          </div>
        )}
      </div>

      <Card className="rounded-2xl">
        <Steps current={currentStep} items={[{ title: "Setup" }, { title: "Content & Preview" }]} />
      </Card>

      <Form
        form={form}
        layout="vertical"
        initialValues={{
          contentType: defaultContentType,
          channel: defaultChannel,
          status: "active",
        }}
      >
        <Form.Item name="content" hidden>
          <Input type="hidden" />
        </Form.Item>
        {/* Hidden keep-alive fields so values survive step switches */}
        <Form.Item name="channel" hidden>
          <Input type="hidden" />
        </Form.Item>
        <Form.Item name="contentType" hidden>
          <Input type="hidden" />
        </Form.Item>
        <Form.Item name="name" hidden>
          <Input type="hidden" />
        </Form.Item>
        <Form.Item name="description" hidden>
          <Input type="hidden" />
        </Form.Item>

        {currentStep === 0 && (
          <Card className="rounded-2xl">
            <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
              <Form.Item
                name="name"
                label="Template Name"
                rules={[{ required: true, message: "Template name is required." }]}
                className="sm:col-span-2 lg:col-span-1"
              >
                <Input size="large" placeholder="Shipment update notice" />
              </Form.Item>
              <Form.Item name="description" label="Description" className="sm:col-span-2">
                <Input.TextArea rows={3} placeholder="Optional description" />
              </Form.Item>
              {isChannelLocked ? (
                <>
                  <div>
                    <div className="text-sm text-gray-500 mb-2">Channel</div>
                    <Tag color="blue" className="text-sm">
                      {String(effectiveChannel || "").toUpperCase()}
                    </Tag>
                  </div>
                </>
              ) : (
                <Form.Item
                  name="channel"
                  label="Channel"
                  preserve
                  rules={[{ required: true, message: "Channel is required." }]}
                >
                  <Select size="large" options={HUME_CHANNEL_OPTIONS} />
                </Form.Item>
              )}
              {effectiveChannel === "sms" ? (
                <Form.Item name="contentType" label="Content Type" initialValue="plain_text" hidden>
                  <Input type="hidden" />
                </Form.Item>
              ) : (
                <Form.Item
                  name="contentType"
                  label="Content Type"
                  preserve
                  rules={[{ required: true, message: "Content type is required." }]}
                >
                  <Select
                    size="large"
                    options={HUME_TEMPLATE_CONTENT_TYPE_OPTIONS}
                    disabled={isContentTypeLocked}
                  />
                </Form.Item>
              )}
            </div>
            {mode === "edit" && initialTemplate && (
              <div className="mt-2">
                <Tag color="blue">Approval: {initialTemplate.approvedStatus}</Tag>
              </div>
            )}
          </Card>
        )}

        {currentStep === 1 && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-gray-500">Channel:</span>
              <Tag color="blue">{String(effectiveChannel || "").toUpperCase()}</Tag>
              <span className="text-gray-500 ml-2">Content Type:</span>
              <Tag color="geekblue">{String(currentContentType || "").toUpperCase()}</Tag>
            </div>

            {effectiveChannel === "sms" ? (
              <SmsComposer value={content} onChange={updateContent} maxLength={SMS_MAX_LENGTH} />
            ) : currentContentType === "plain_text" ? (
              <PlainTextEmailEditor
                value={content}
                onChange={updateContent}
                device={textPreviewDevice}
                onDeviceChange={setTextPreviewDevice}
                maxLength={EMAIL_PLAIN_MAX_LENGTH}
              />
            ) : (
              <HtmlTemplateEditor value={content} onChange={updateContent} height={720} />
            )}

            {effectiveChannel !== "sms" && (
              <AttachmentsCard
                attachments={attachments}
                attachmentUrls={attachmentUrls}
                isUploading={isUploading}
                onUpload={uploadAttachment}
                onRemove={removeAttachment}
                formatBytes={formatBytes}
                getApi={getApi}
              />
            )}
          </div>
        )}
      </Form>
    </div>
  );
}

export default TemplateForm;
