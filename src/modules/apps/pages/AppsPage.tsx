import React, { useMemo } from "react";
import { Card } from "antd";
import { EmptyMessageComponent, PageTemplate } from "components";
import { PageLinks } from "constant";
import { AppIconType, UserType } from "interfaces";
import { getIconsHandler } from "utils";
import { useAuthorization } from "hooks";
import { useNavigate } from "react-router-dom";

const apps = [
  {
    name: "HUME",
    description: "Hyre Unified Message Platform",
    path: PageLinks.hume.dashboard,
    icon: AppIconType.HUME,
    canAccessBy: [UserType.HYRE],
  },
];

function AppsPage() {
  const { canAccess } = useAuthorization();
  const navigate = useNavigate();

  const availableApps = useMemo(() => {
    return apps.filter((app) => {
      if (!app.canAccessBy) return true;
      return canAccess(app.canAccessBy);
    });
  }, [canAccess]);

  return (
    <PageTemplate title={"Apps"} backLink={PageLinks.dashboard.list} transparentPage>
      {availableApps.length === 0 ? (
        <EmptyMessageComponent message="No apps available for your role yet." />
      ) : (
        <div className="flex flex-wrap gap-4">
          {availableApps.map((app) => {
            const Icon = getIconsHandler(app.icon);
            return (
              <Card
                key={app.name}
                className="rounded-2xl transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer w-full sm:w-[360px]"
                onClick={() => navigate(app.path)}
              >
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-ash-100 to-white text-gray-700 p-4 rounded-2xl shadow-sm">
                    <Icon className="text-[26px]" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="text-lg font-semibold text-gray-800">{app.name}</span>
                    <span className="text-sm text-gray-500">{app.description}</span>
                    <div className="text-xs text-gray-400">Click to open</div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </PageTemplate>
  );
}

export default AppsPage;
