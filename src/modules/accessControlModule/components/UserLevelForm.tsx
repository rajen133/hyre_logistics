import React from "react";
import { MyTextField } from "components";

function UserLevelForm() {
  return (
    <div className={"flex flex-col gap-10"}>
      <div className={"grid grid-cols-3 items-start gap-2"}>
        <MyTextField
          isRequired
          name={"level"}
          label={"User Level"}
          placeholder={"eg: Teacher"}
        />
      </div>
    </div>
  );
}

export default UserLevelForm;
