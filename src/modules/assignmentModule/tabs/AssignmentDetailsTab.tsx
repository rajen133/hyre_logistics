import React, { useContext } from "react";
import { AssignmentContext } from "../context";
import { OptionContext } from "context";
import {
  DocumentViewCard,
  FormWrapperComponent,
  NameValueComponent,
} from "components";

function AssignmentDetailsTab() {
  const { assignmentDetails } = useContext(AssignmentContext);
  const {
    optionObjects: {
      gradeOptionsObject,
      streamOptionsObject,
      gradeLevelOptionsObject,
      sectionOptionsObject,
      subjectOptionsObject,
    },
  } = useContext(OptionContext);
  return (
    <div className={"flex flex-col gap-5"}>
      <NameValueComponent name={"Title"} value={assignmentDetails?.title} />
      <div className={"grid grid-cols-5 gap-2"}>
        <NameValueComponent
          name={"Grade"}
          value={gradeOptionsObject?.[assignmentDetails?.grade_id]?.name}
        />
        {assignmentDetails?.level_id && (
          <NameValueComponent
            name={"Level"}
            value={gradeLevelOptionsObject?.[assignmentDetails?.level_id]?.name}
          />
        )}
        {assignmentDetails?.stream_id && (
          <NameValueComponent
            name={"Stream"}
            value={streamOptionsObject?.[assignmentDetails?.stream_id]?.name}
          />
        )}
        {assignmentDetails?.section_id && (
          <NameValueComponent
            name={"Section"}
            value={sectionOptionsObject?.[assignmentDetails?.section_id]?.name}
          />
        )}
        <NameValueComponent
          name={"Subject"}
          value={subjectOptionsObject?.[assignmentDetails?.subject_id]?.name}
        />
      </div>
      <div className={"grid grid-cols-3 gap-2"}>
        {assignmentDetails?.point && (
          <NameValueComponent name={"Point"} value={assignmentDetails?.point} />
        )}
        {assignmentDetails?.link && (
          <NameValueComponent
            isLink
            name={"Link"}
            value={assignmentDetails?.link}
          />
        )}
        {assignmentDetails?.due_date && (
          <NameValueComponent
            name={"Due Date"}
            value={assignmentDetails?.due_date}
          />
        )}
      </div>
      <div className={"grid grid-cols-3"}>
        <div className={"col-span-2"}>
          <NameValueComponent
            name={"Description"}
            value={assignmentDetails?.description || "-"}
          />
        </div>
      </div>

      {assignmentDetails?.file?.length > 0 && (
        <FormWrapperComponent title={"Attachments"}>
          <div className={"flex gap-5"}>
            {assignmentDetails?.file?.map((e, key) => {
              return (
                <DocumentViewCard key={key} canDownload={true} filePath={e} />
              );
            })}
          </div>
        </FormWrapperComponent>
      )}
    </div>
  );
}

export default AssignmentDetailsTab;
