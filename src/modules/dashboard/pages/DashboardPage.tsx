import React from "react";
import { PageTemplate } from "components";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "constant";

function DashboardPage() {
  const navigate = useNavigate();
  return (
    <PageTemplate>
      <div>
        <div>Hi from Home</div>
        <div onClick={() => navigate(PageLinks.kyc.my)} className={"underline"}>
          Verify your kyc
        </div>
      </div>
    </PageTemplate>
  );
}

export default DashboardPage;
