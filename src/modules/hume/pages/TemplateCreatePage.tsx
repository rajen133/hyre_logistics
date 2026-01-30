import React, { useState } from "react";
import { PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import Api from "services/Api";
import { useNavigate } from "react-router-dom";
import TemplateForm from "../components/TemplateForm";

const { postApi } = Api();

function TemplateCreatePage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitHandler = async (payload: Record<string, unknown>) => {
    try {
      setIsSubmitting(true);
      await postApi(ApiUrl.hump.templates, payload);
      navigate(PageLinks.hump.template);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTemplate title={"Create Template"} backLink={PageLinks.hump.template} transparentPage>
      <TemplateForm mode="create" onSubmit={submitHandler} isSubmitting={isSubmitting} />
    </PageTemplate>
  );
}

export default TemplateCreatePage;
