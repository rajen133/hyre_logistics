import React, { useContext, useEffect } from "react";
import { Outlet, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";

import { NotesContext } from "../context";

function NoteDetails() {
  const params = useParams<ParamsStringEnum>();
  const id = params?.id;
  const {
    handlers: { getDetailsHandler },
  } = useContext(NotesContext);

  useEffect(() => {
    if (!id) return;
    getDetailsHandler(id);
  }, [id]);

  return (
    <PageTemplate
      haveBackPath={{
        path: PageLinks.notes.list,
        name: "Notes",
      }}
      breadcrumb={[
        {
          name: "Notes",
        },
        {
          name: "Details",
        },
      ]}
      title={"Notes Details"}
    >
      <div
        className={"flex flex-col gap-5 h-full overflow-y-scroll hideScroll"}
      >
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default NoteDetails;
