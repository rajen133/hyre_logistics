import React from "react";
import { PageTemplate } from "templates";

import { TabComponent } from "components";
import { PageLinks } from "routes";
import { Outlet } from "react-router-dom";

function CardPage() {
  return (
    <PageTemplate title={"Card"}>
      <div className={"flex flex-col gap-5"}>
        <TabComponent
          tabs={[
            {
              pathName: PageLinks.student.cards,
              title: "ID Card",
            },
            {
              pathName: PageLinks.student.admit_card,
              title: "Exam Admit Card",
            },
          ]}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default CardPage;
