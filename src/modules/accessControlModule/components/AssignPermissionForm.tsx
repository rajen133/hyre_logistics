import React, { useContext, useEffect, useMemo, useState } from "react";
import {
  FormSubmitButtonsComponent,
  MyCheckInput,
  TabComponent,
} from "components";
import { OptionContext } from "context";
import { capitalizeAfterSpace } from "utils";
import { PermissionInterface } from "interfaces";
import { useFormikContext } from "formik";

import { UserLevelDataContext } from "../context";

function AssignPermissionForm() {
  const {
    options: { userLevels },
  } = useContext(OptionContext);
  const [isLoading, setLoading] = useState(true);
  const { setFieldValue } = useFormikContext<any>();
  const [activeTab, setActiveTab] = useState("");
  const { getPermissionHandler } = useContext(UserLevelDataContext);
  const [businessPermissions, setBusinessPermissions] = useState({});
  useEffect(() => {
    (async () => {
      setLoading(true);
      const lists = await getPermissionHandler();
      setBusinessPermissions(lists || {});
      let firstTab = Object.keys(lists)?.[0] || "";
      setActiveTab(firstTab);
      setLoading(false);
    })();
  }, []);
  useEffect(() => {
    if (userLevels?.length > 0) {
      userLevels?.forEach(async (e) => {
        const fieldName = e?.id;
        await setFieldValue(fieldName, e?.business_permissions || []);
      });
    }
  }, [userLevels]);
  const tabs = useMemo(() => {
    return Object.keys(businessPermissions)?.map((e) => ({
      pathName: e,
      title: capitalizeAfterSpace(e),
    }));
  }, [businessPermissions]);
  const activeTabSlugs: PermissionInterface[] = useMemo(() => {
    return businessPermissions?.[activeTab] || [];
  }, [activeTab, businessPermissions]);
  if (isLoading) {
    return (
      <div className={"text-center text-gray-300 text-[16px]"}>
        Please wait, Permissions are loading
      </div>
    );
  }
  return (
    <div className={"flex flex-col gap-5"}>
      <TabComponent
        tabs={tabs}
        control={"state"}
        stateControl={{
          activeTab: activeTab,
          setActiveTabHandler(name) {
            setActiveTab(name);
          },
        }}
      />
      <div className={"w-full overflow-x-scroll min-h-[50vh]"}>
        <table
          className={
            "table rounded-full text-left  w-full text-[14px] rounded-md  table-auto"
          }
        >
          <thead className={"table_head"}>
            <th style={{ textAlign: "left" }}>Ability</th>
            {userLevels?.map((e, key) => {
              return <th key={key}>{e?.level}</th>;
            })}
          </thead>
          <tbody>
            {activeTabSlugs?.map((e, key) => {
              return (
                <tr className={"table_row"} key={key}>
                  <td className={"whitespace-nowrap"}>{e?.permission}</td>
                  {userLevels?.map((userLevel, key) => {
                    return (
                      <td
                        style={{ textAlign: "center" }}
                        key={`${userLevel?.id}.${e?.slug}`}
                      >
                        <div className={"flex justify-center"}>
                          <MyCheckInput
                            name={userLevel?.id}
                            defaultValue={`${e?.slug}`}
                          />
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <FormSubmitButtonsComponent />
    </div>
  );
}

export default AssignPermissionForm;
