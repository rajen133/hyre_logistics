import React, { useContext } from "react";
import { MySelectField, MyTextField } from "components";
import { decodeGradeLevelOptionsHandler } from "utils";
import { OptionContext } from "context";

function UserLevelForm() {
  const {
    options: { gradeLevelOptions },
  } = useContext(OptionContext);
  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-3 items-start gap-2"}>
        <MyTextField
          isRequired
          name={"level"}
          label={"User Level"}
          placeholder={"eg: Teacher"}
        />
      </div>
      <div className={"grid grid-cols-3 items-start gap-2"}>
        <MySelectField
          option={{
            selectOptions: decodeGradeLevelOptionsHandler(gradeLevelOptions),
          }}
          name={"level_ids"}
          label={"Grade Level"}
        />
      </div>
    </div>
  );
}

export default UserLevelForm;
