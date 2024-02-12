import React from "react";
import { PageTemplate } from "templates";
import { ChangePasswordForm } from "contents";

function ChangePasswordPage() {
  return (
    <PageTemplate
      breadcrumb={[
        {
          name: "Profile",
        },
      ]}
      title={"Change Password"}
    >
      <div className={"grid grid-cols-3"}>
        <ChangePasswordForm />
      </div>
    </PageTemplate>
  );
}

export default ChangePasswordPage;
