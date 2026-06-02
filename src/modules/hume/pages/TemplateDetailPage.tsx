import React, { useEffect, useMemo, useState } from "react";
import { Card, Skeleton, Tag, Button, Space } from "antd";
import { PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import Api from "services/Api";
import { HumeTemplate } from "interfaces";
import { useNavigate, useParams } from "react-router-dom";
import { useHumeAccess } from "../access";

const { getApi } = Api();

const TemplateDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { canManageTemplates } = useHumeAccess();
  const [template, setTemplate] = useState<HumeTemplate | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bodyContent, setBodyContent] = useState<string>("");
  const [contentLoading, setContentLoading] = useState(false);
  const [contentUrl, setContentUrl] = useState<string>("");

  const fetchTemplate = async () => {
    if (!id) return;
    try {
      setIsLoading(true);
      const res = await getApi(ApiUrl.hume.templateDetails(id));
      const data = res?.data || res;
      setTemplate(data || null);
      setError(data ? null : "Template not found.");
    } catch (err: any) {
      setError(err?.message || "Failed to load template.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplate();
  }, [id]);

  useEffect(() => {
    const loadContent = async () => {
      if (!template?.templateStorageKey) {
        setBodyContent(template?.content || template?.templateJson?.html || "");
        setContentUrl("");
        return;
      }
      try {
        setContentLoading(true);
        const res = await getApi(ApiUrl.file.fetch_hume, { key: template.templateStorageKey });
        const url = res?.data?.url;
        if (url) {
          setContentUrl(url);
          setBodyContent("");
        } else {
          setBodyContent(template?.content || template?.templateJson?.html || "");
        }
      } catch (err) {
        setBodyContent(template?.content || template?.templateJson?.html || "");
        setContentUrl("");
      } finally {
        setContentLoading(false);
      }
    };
    loadContent();
  }, [template]);

  const contentTypeLabel = template?.contentType === "plain_text" ? "Plain Text" : "HTML";

  return (
    <PageTemplate
      title={"Template Detail"}
      backLink={PageLinks.hume.template}
      transparentPage
      titleRightChildren={
        template ? (
          <Space>
            {canManageTemplates && (
              <Button onClick={() => navigate(PageLinks.hume.templateEdit(template._id))}>
                Edit
              </Button>
            )}
            <Tag color="blue">{template.channel?.toUpperCase()}</Tag>
            <Tag color="green">{contentTypeLabel}</Tag>
          </Space>
        ) : null
      }
    >
      {error && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>}
      {isLoading ? (
        <Card className="rounded-2xl">
          <Skeleton active paragraph={{ rows: 8 }} />
        </Card>
      ) : (
        template && (
          <div className="flex flex-col gap-4">
            <Card className="rounded-2xl">
              <div className="flex flex-col gap-2">
                <div className="text-xl font-semibold text-gray-900">{template.name}</div>
                <div className="text-sm text-gray-500">{template.description || "—"}</div>
                <div className="flex flex-wrap gap-2">
                  <Tag>{template.status}</Tag>
                  <Tag color={template.isActive === false ? "default" : "green"}>
                    {template.isActive === false ? "Inactive" : "Active"}
                  </Tag>
                </div>
              </div>
            </Card>
            <Card className="rounded-2xl">
              <div className="text-sm font-semibold text-gray-700 mb-3">Preview</div>
              {template.contentType === "plain_text" ? (
                contentUrl ? (
                  <iframe
                    title="Template Preview"
                    className="w-full bg-white rounded-xl"
                    style={{
                      border: "1px solid #e5e7eb",
                      minHeight: "720px",
                      backgroundColor: "#fff",
                    }}
                    src={contentUrl}
                  />
                ) : (
                  <pre className="whitespace-pre-wrap text-sm text-gray-700 bg-gray-50 p-4 rounded-xl min-h-[300px]">
                    {contentLoading ? "Loading..." : bodyContent || "No content"}
                  </pre>
                )
              ) : (
                <iframe
                  title="Template Preview"
                  className="w-full bg-white rounded-xl"
                  style={{
                    border: "1px solid #e5e7eb",
                    minHeight: "720px",
                    backgroundColor: "#fff",
                  }}
                  src={contentLoading ? undefined : contentUrl || undefined}
                  srcDoc={
                    contentUrl || contentLoading
                      ? undefined
                      : bodyContent
                        ? `<!doctype html><html><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /></head><body>${bodyContent}</body></html>`
                        : "<p style='padding:16px;color:#6b7280;'>No content</p>"
                  }
                />
              )}
              {contentUrl && (
                <div className="mt-3 text-right">
                  <Button type="link" href={contentUrl} target="_blank" rel="noreferrer">
                    Open file
                  </Button>
                </div>
              )}
            </Card>
          </div>
        )
      )}
    </PageTemplate>
  );
};

export default TemplateDetailPage;
