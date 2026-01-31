import React, { useMemo, useState } from "react";
import { PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import Api from "services/Api";
import { useNavigate, useParams } from "react-router-dom";
import TemplateForm from "../components/TemplateForm";

const { postApi } = Api();

function TemplateCreatePage() {
  const navigate = useNavigate();
  const { channel } = useParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const initialChannel = useMemo(() => {
    return channel === "sms" || channel === "email" ? channel : "email";
  }, [channel]);

  const submitHandler = async (payload: Record<string, unknown>) => {
    try {
      setIsSubmitting(true);
      const res = await postApi(ApiUrl.hume.templates, payload);
      const createdId = res?.data?._id;
      if (createdId) {
        navigate(PageLinks.hume.templateDetail(String(createdId)));
      } else {
        navigate(PageLinks.hume.template);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTemplate
      title={`Create ${initialChannel === "sms" ? "SMS" : "Email"} Template`}
      backLink={PageLinks.hume.template}
      transparentPage
    >
      <TemplateForm
        mode="create"
        initialChannel={initialChannel}
        onSubmit={submitHandler}
        isSubmitting={isSubmitting}
      />
    </PageTemplate>
  );
}

export default TemplateCreatePage;
