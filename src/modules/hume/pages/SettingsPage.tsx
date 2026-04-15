import React from "react";
import { Card } from "antd";
import { MyButton, PageTemplate } from "components";
import { AppIconType } from "interfaces";
import { PageLinks } from "constant";
import { useNavigate } from "react-router-dom";

function SettingsPage() {
  const navigate = useNavigate();

  return (
    <PageTemplate title={"Settings"} transparentPage>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="rounded-2xl border border-gray-200 shadow-none">
          <div className="flex flex-col gap-3">
            <div>
              <div className="text-base font-semibold text-gray-800">Sender Address</div>
              <div className="text-sm text-gray-500">
                Manage sender identities for email and SMS messages.
              </div>
            </div>
            <div>
              <MyButton
                name="Open Sender Address"
                iconType={AppIconType.ADD}
                onClick={() => navigate(PageLinks.hume.senderAddress)}
              />
            </div>
          </div>
        </Card>

        <Card className="rounded-2xl border border-gray-200 shadow-none">
          <div className="flex flex-col gap-3">
            <div>
              <div className="text-base font-semibold text-gray-800">Usage</div>
              <div className="text-sm text-gray-500">View message usage and delivery activity.</div>
            </div>
            <div>
              <MyButton
                name="Open Usage"
                iconType={AppIconType.RECEIPT}
                onClick={() => navigate(PageLinks.hume.usage)}
              />
            </div>
          </div>
        </Card>
      </div>
    </PageTemplate>
  );
}

export default SettingsPage;
