import React, { useContext, useState } from "react";
import { MyButton } from "components";
import { RoleTypeEnum } from "interfaces";
import { useAuthorizationHook } from "hooks";

import { NotesContext } from "../context";
import { AssignNoteModel, NoteDetailsCard } from "../components";

function NoteDetailsTab() {
  const [isAssignOpen, setAssignOpen] = useState(false);
  const { checkRoleType } = useAuthorizationHook();
  const { details, isDetailsLoading } = useContext(NotesContext);

  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  return (
    <div className={"flex flex-col gap-5"}>
      <NoteDetailsCard
        isLoading={isDetailsLoading}
        isForDetailsPage
        note={details}
      />
      {!isStudent && (
        <div>
          <MyButton
            name={"Assign Note"}
            isOutline
            size={"sm"}
            onClick={() => setAssignOpen(true)}
          />
        </div>
      )}
      {!isDetailsLoading && isAssignOpen && details?.id && (
        <AssignNoteModel closeHandler={() => setAssignOpen(false)} />
      )}
    </div>
  );
}

export default NoteDetailsTab;
