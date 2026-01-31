import React, { useEffect, useState } from "react";
import { Card, Form, Input, Select, Steps, Tag, Upload } from "antd";
import { MyButton } from "components";
import { ApiUrl } from "constant";
import { HumeContentType, HumeTemplate } from "interfaces";
import Api from "services/Api";
import { HUME_CHANNEL_OPTIONS, HUME_TEMPLATE_CONTENT_TYPE_OPTIONS } from "../constants/humeOptions";
import TemplateEditor from "./TemplateEditor";

interface TemplateFormProps {
  mode: "create" | "edit";
  initialTemplate?: HumeTemplate | null;
  onSubmit: (payload: Record<string, unknown>) => Promise<void>;
  isSubmitting?: boolean;
  initialChannel?: "email" | "sms";
}

const { getApi, postApi } = Api();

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

  const defaultChannel = initialTemplate?.channel || initialChannel || "email";
  const defaultContentType = defaultChannel === "sms" ? "plain_text" : "html";

  const channel = Form.useWatch("channel", form);
  const effectiveChannel = channel || defaultChannel;
  const contentType = (Form.useWatch("contentType", form) as HumeContentType) || "html";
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
    });
    if (!response.ok) {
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
    const isHtml = type === "html";
    const mime = isHtml ? "text/html" : "text/plain";
    const blob = new Blob([value], { type: mime });
    const file = new File([blob], isHtml ? "template.html" : "template.txt", { type: mime });
    const presign = await createPresignedUpload(file, "HUME_TEMPLATE");
    await uploadToPresigned(presign, file);
    return presign?.storageKey;
  };

  const handleSubmit = async () => {
    try {
      setSubmitError(null);
      const values = await form.validateFields();
      if (!content || String(content).trim().length === 0) {
        setSubmitError("Template content is required.");
        return;
      }
      const finalContentType: HumeContentType =
        values.channel === "sms" ? "plain_text" : values.contentType;
      const storageKey = await uploadTemplateContent(content, finalContentType);
      const payload: Record<string, unknown> = {
        _id: mode === "edit" ? initialTemplate?._id : undefined,
        name: values.name,
        description: values.description || undefined,
        channel: values.channel,
        contentType: finalContentType,
        content,
        status: "active",
        templateStorageKey: storageKey,
        attachments: attachments?.length ? attachments : undefined,
        templateJson:
          finalContentType === "html"
            ? {
                html: content,
              }
            : undefined,
      };
      await onSubmit(payload);
    } catch (err: any) {
      if (err?.errorFields?.length) return;
      setSubmitError(err?.message || "Unable to submit template.");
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
    form.setFieldsValue({ content: value });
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
              onClick={handleSubmit}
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
        <Form.Item
          name="content"
          rules={[{ required: true, message: "Template content is required." }]}
          hidden
        >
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
                  <Form.Item name="channel" rules={[{ required: true }]} hidden>
                    <Input type="hidden" />
                  </Form.Item>
                  <div>
                    <div className="text-sm text-gray-500 mb-2">Channel</div>
                    <Tag color="blue" className="text-sm">
                      {String(channel || initialChannel || "").toUpperCase()}
                    </Tag>
                  </div>
                </>
              ) : (
                <Form.Item
                  name="channel"
                  label="Channel"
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
            {effectiveChannel === "sms" ? (
              <Card className="rounded-2xl">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div>
                    <div className="text-base font-semibold text-gray-800">SMS Composer</div>
                    <div className="text-xs text-gray-400">
                      Write plain text and preview it on a mobile view
                    </div>
                  </div>
                </div>
                <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                  <Input.TextArea
                    rows={16}
                    placeholder="Enter SMS content (plain text only)..."
                    value={content}
                    onChange={(event) => updateContent(event.target.value)}
                  />
                  <div className="flex items-center justify-center">
                    <div className="w-[360px] h-[640px] bg-gray-50 border border-gray-200 rounded-3xl shadow-inner overflow-hidden flex flex-col">
                      <div className="bg-gray-200 h-10 flex items-center justify-center text-xs text-gray-600">
                        Mobile Preview
                      </div>
                      <div className="p-4 text-sm text-gray-800 whitespace-pre-wrap overflow-y-auto">
                        {content ? content : "Your SMS preview will appear here."}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="rounded-2xl">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div>
                    <div className="text-base font-semibold text-gray-800">Template Editor</div>
                    <div className="text-xs text-gray-400">
                      Build and preview responsive email layouts
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-gray-200 overflow-hidden">
                  <TemplateEditor value={content} onChange={updateContent} height={640} />
                </div>
              </Card>
            )}

            {effectiveChannel !== "sms" && (
              <Card className="rounded-2xl">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-base font-semibold text-gray-800">Attachments</div>
                    <div className="text-xs text-gray-400">
                      Upload images or PDFs to share with recipients
                    </div>
                  </div>
                  <Upload
                    multiple
                    showUploadList={false}
                    accept="image/*,.pdf"
                    customRequest={uploadAttachment}
                  >
                    <MyButton
                      name={isUploading ? "Uploading..." : "Add Attachment"}
                      variant="outlined"
                    />
                  </Upload>
                </div>
                {attachments && attachments.length > 0 ? (
                  <div className="grid sm:grid-cols-2 grid-cols-1 gap-4 mt-4 max-h-[240px] overflow-auto">
                    {attachments.map((attachment) => {
                      const downloadUrl = attachmentUrls[attachment.storageKey] || "";
                      const isImage = attachment.mime?.startsWith("image/");
                      return (
                        <div
                          key={attachment.storageKey}
                          className="border border-gray-200 rounded-2xl p-3 flex gap-3"
                        >
                          {isImage && downloadUrl ? (
                            <img
                              src={downloadUrl}
                              alt={attachment.name}
                              className="rounded-xl max-h-[120px] max-w-[120px] object-cover"
                            />
                          ) : (
                            <div className="h-[120px] w-[120px] rounded-xl bg-gray-50 flex items-center justify-center text-xs text-gray-500">
                              {isImage ? "LOADING" : "FILE"}
                            </div>
                          )}
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-gray-800">
                              {attachment.name}
                            </div>
                            <div className="text-xs text-gray-400 mt-1">
                              {attachment.mime || "file"} {formatBytes(attachment.size)}
                            </div>
                            <div className="flex items-center gap-2 mt-3">
                              <button
                                className="text-sm text-blue-600"
                                onClick={async () => {
                                  const res = await getApi(ApiUrl.file.fetch_hume, {
                                    key: attachment.storageKey,
                                  });
                                  const url = res?.data?.url;
                                  if (url) window.open(url, "_blank");
                                }}
                              >
                                Download
                              </button>
                              <button
                                className="text-sm text-red-500"
                                onClick={() => removeAttachment(attachment.storageKey)}
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-sm text-gray-400 mt-4">No attachments uploaded yet.</div>
                )}
              </Card>
            )}
          </div>
        )}
      </Form>
    </div>
  );
}

export default TemplateForm;
