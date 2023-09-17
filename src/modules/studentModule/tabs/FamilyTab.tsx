import React, { useContext } from "react";
import { StudentContext } from "../context";
import {
  NameValueComponent,
  FormWrapperComponent,
  EmptyMessageComponent,
} from "components";

function FamilyTab() {
  const { studentDetails } = useContext(StudentContext);
  return (
    <div className={"flex flex-col gap-10"}>
      {studentDetails?.families?.length < 1 && (
        <div className={"mt-10"}>
          <EmptyMessageComponent message={"Add family details"} />
        </div>
      )}
      {studentDetails?.families?.map((e, key) => {
        return (
          <div key={key} className={"flex flex-col gap-5 border-b-2 pb-5"}>
            <div className={"grid grid-cols-3 gap-5"}>
              <NameValueComponent name={"Name"} value={e?.name || "-"} />
              <NameValueComponent name={"Email"} value={e?.email || "-"} />
              <NameValueComponent
                name={"Contact"}
                value={e?.contact_no || "-"}
              />
              <NameValueComponent
                name={"Relationship"}
                value={e?.relationship || "-"}
              />
            </div>
            <FormWrapperComponent title={"Occupation"}>
              <div className={"grid grid-cols-3 gap-5"}>
                <NameValueComponent
                  name={"Position"}
                  value={e?.occupation?.position || "-"}
                />
                <NameValueComponent
                  name={"Office Name"}
                  value={e?.occupation?.office_name || "-"}
                />
                <NameValueComponent
                  name={"Contact"}
                  value={e?.occupation?.office_contact_no || "-"}
                />
                <NameValueComponent
                  name={"Address"}
                  value={e?.occupation?.address || "-"}
                />
              </div>
            </FormWrapperComponent>
          </div>
        );
      })}
    </div>
  );
}

export default FamilyTab;
