import React, { useEffect, useState } from "react";
import { Modal, Skeleton, Tag } from "antd";
import Api from "services/Api";
import { ApiUrl } from "constant";
import { HumeTemplate } from "interfaces";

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

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={960}
      title={
        <div className="flex items-center gap-2">
          <span className="font-semibold">Template Preview</span>
          {actualTemplate && (
            <>
              <Tag>{actualTemplate.templateCode}</Tag>
              <Tag color="blue">{actualTemplate.channel?.toUpperCase()}</Tag>
              <Tag color="geekblue">{actualTemplate.contentType?.toUpperCase()}</Tag>
            </>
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
