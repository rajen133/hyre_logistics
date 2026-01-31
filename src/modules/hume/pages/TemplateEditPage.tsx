import React, { useEffect, useState } from "react";
import { Card, Skeleton } from "antd";
import { PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import Api from "services/Api";
import { HumeTemplate } from "interfaces";
import { useNavigate, useParams } from "react-router-dom";
import TemplateForm from "../components/TemplateForm";

const { getApi, postApi } = Api();

function TemplateEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [template, setTemplate] = useState<HumeTemplate | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTemplate = async () => {
    try {
      setIsLoading(true);
      const res = await getApi(ApiUrl.hume.templates);
      const data = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res?.data
          : res?.data?.docs || res?.data || [];
      const found = Array.isArray(data)
        ? data.find((item) => String(item._id) === String(id))
        : null;
      setTemplate(found || null);
      setError(found ? null : "Template not found.");
    } catch (err: any) {
      setError(err?.message || "Failed to load template.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplate();
  }, [id]);

  const submitHandler = async (payload: Record<string, unknown>) => {
    try {
      setIsSubmitting(true);
      const res = await postApi(ApiUrl.hume.templates, payload);
      const updatedId = payload._id || res?.data?._id || res?._id || res?.id || res;
      if (updatedId) {
        navigate(PageLinks.hume.templateDetail(String(updatedId)));
      } else {
        navigate(PageLinks.hume.template);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTemplate title={"Edit Template"} backLink={PageLinks.hume.template} transparentPage>
      {error && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>}
      {isLoading ? (
        <Card className="rounded-2xl">
          <Skeleton active paragraph={{ rows: 6 }} />
        </Card>
      ) : (
        <TemplateForm
          mode="edit"
          initialTemplate={template}
          onSubmit={submitHandler}
          isSubmitting={isSubmitting}
        />
      )}
    </PageTemplate>
  );
}

export default TemplateEditPage;
