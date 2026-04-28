import React, { useEffect, useState } from "react";
import { CheckOutlined, CopyOutlined } from "@ant-design/icons";
import { Modal, Skeleton, Tag } from "antd";
import Api from "services/Api";
import { ApiUrl } from "constant";
import { HumeTemplate } from "interfaces";
import { useAppContext } from "context";

const { getApi } = Api();

type TemplatePreviewModalProps = {
  open: boolean;
  templateId?: string;
  templateMeta?: Partial<HumeTemplate> | null;
  onClose: () => void;
};

const buildHtml = (body: string) =>
  `<!doctype html><html><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><style>body{margin:0;padding:16px;font-family:Arial, sans-serif;background:#f8fafc;} img{max-width:100%;height:auto;}</style></head><body>${body}</body></html>`;

function TemplatePreviewModal({
  open,
  templateId,
  templateMeta,
  onClose,
}: TemplatePreviewModalProps) {
  const [template, setTemplate] = useState<HumeTemplate | null>(null);
  const [content, setContent] = useState<string>("");
  const [contentUrl, setContentUrl] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const {
    handler: { setSuccess },
  } = useAppContext();

  useEffect(() => {
    if (!open) return;
    const load = async () => {
      if (!templateId) return;
      try {
        setLoading(true);
        const detail = await getApi(ApiUrl.hume.templateDetails(templateId));
        const tpl: HumeTemplate = detail?.data || detail;
        setTemplate(tpl);
        // fetch from storage key if present
        if (tpl?.templateStorageKey) {
          const presigned = await getApi(ApiUrl.file.fetch_hume, { key: tpl.templateStorageKey });
          const url = presigned?.data?.url;
          if (url) {
            setContentUrl(url);
            setContent("");
            return;
          }
        }
        const fallback = tpl?.templateJson?.html || tpl?.content || "";
        setContent(fallback);
      } catch (err) {
        setContent("Unable to load preview.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [open, templateId]);

  const actualTemplate = template || (templateMeta as HumeTemplate | null);
  const templateCode = actualTemplate?.templateCode || "";

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1200);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copyTemplateCode = async () => {
    if (!templateCode) return;

    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(templateCode);
      } else if (typeof document !== "undefined") {
        const textArea = document.createElement("textarea");
        textArea.value = templateCode;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        textArea.style.pointerEvents = "none";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }

      setCopied(true);
      setSuccess("Template code copied to clipboard.");
    } catch {
      // Ignore clipboard failures; the modal stays usable even without copy support.
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={960}
      title={
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold">Template Preview</span>
          {actualTemplate && (
            <div className="group flex items-center gap-1">
              <Tag className="m-0">{templateCode}</Tag>
              <button
                type="button"
                onClick={() => void copyTemplateCode()}
                title={copied ? "Copied" : "Copy template code"}
                aria-label={copied ? "Copied template code" : "Copy template code"}
                className="rounded-md p-1 text-gray-500 opacity-100 transition-all duration-200 hover:bg-gray-100 hover:text-gray-700 sm:opacity-0 sm:group-hover:opacity-100"
              >
                {copied ? (
                  <CheckOutlined className="text-green-600 transition-all duration-200" />
                ) : (
                  <CopyOutlined className="transition-all duration-200" />
                )}
              </button>
              <Tag color="blue">{actualTemplate.channel?.toUpperCase()}</Tag>
              <Tag color="geekblue">{actualTemplate.contentType?.toUpperCase()}</Tag>
            </div>
          )}
        </div>
      }
    >
      <div className="min-h-[520px] max-h-[520px] overflow-auto border border-gray-200 rounded-xl p-3 bg-gray-50">
        {loading ? (
          <Skeleton active paragraph={{ rows: 8 }} />
        ) : contentUrl ? (
          <iframe
            title="template-preview"
            src={contentUrl}
            className="w-full h-[520px] bg-white border rounded-lg"
            style={{ backgroundColor: "#ffffff" }}
          />
        ) : actualTemplate?.contentType === "html" || content?.includes("<") ? (
          <iframe
            title="template-preview"
            srcDoc={content ? buildHtml(content) : undefined}
            className="w-full h-[520px] bg-white border rounded-lg"
            style={{ backgroundColor: "#ffffff" }}
          />
        ) : (
          <pre className="whitespace-pre-wrap text-sm text-gray-800">{content}</pre>
        )}
      </div>
    </Modal>
  );
}

export default TemplatePreviewModal;
