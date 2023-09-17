import React, { useContext } from "react";
import { StudentContext } from "../context";
import {
  DocumentViewCard,
  EmptyMessageComponent,
  NameValueComponent,
} from "components";
import { OptionContext } from "context";

function DocumentTab() {
  const { studentDetails } = useContext(StudentContext);
  const {
    optionObjects: { informationOptionsObject },
  } = useContext(OptionContext);
  if (studentDetails?.documents?.length < 1) {
    return <EmptyMessageComponent message={"No documents"} />;
  }
  return (
    <div className={"grid grid-cols-3"}>
      <div className={"flex flex-col gap-10"}>
        {studentDetails?.documents?.map((e, key) => {
          return (
            <div key={key} className={"flex flex-col gap-5"}>
              <NameValueComponent
                name={"Type"}
                value={
                  informationOptionsObject[e?.document_type_id]?.sub_category
                }
              />
              <div className={"flex flex-col gap-2"}>
                {typeof e?.document === "string" ? (
                  <DocumentViewCard canDownload filePath={e?.document} />
                ) : (
                  e?.document?.map((f, key) => {
                    return (
                      <DocumentViewCard key={key} filePath={f} canDownload />
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DocumentTab;
