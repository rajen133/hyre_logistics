import React, { useContext, useEffect, useMemo, useState } from "react";
import {
  FormSubmitButtonsComponent,
  MyCheckInput,
  TabComponent,
} from "components";
import { OptionContext } from "context";
import { capitalizeAfterSpace, getIconHelper } from "utils";
import {
  IconTypeEnum,
  PermissionInterface,
  UserLevelInterface,
} from "interfaces";
import { useFormikContext } from "formik";

import { UserLevelDataContext } from "../context";

function AssignPermissionForm() {
  const {
    options: { userLevels },
  } = useContext(OptionContext);
  const [isLoading, setLoading] = useState(true);
  const { setFieldValue, values } = useFormikContext<any>();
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

  const activeTabSlugs: {
    [name: string]: PermissionInterface[];
  } = useMemo(() => {
    return businessPermissions?.[activeTab] || [];
  }, [activeTab, businessPermissions]);

  const isAllSelected = (level_id: string, parent_name: string): boolean => {
    const assignedPermissions: string[] = values?.[level_id] || [];
    const thisTabAssignedPermissions = assignedPermissions?.filter(
      (e) =>
        activeTabSlugs?.[parent_name]?.some(
          (permission) => permission?.slug == e,
        ),
    );
    return (
      thisTabAssignedPermissions?.length ==
      activeTabSlugs?.[parent_name]?.length
    );
  };
  const onCheckAll = async (level_id: string, parent_name: string) => {
    const assignedPermissions: string[] = values?.[level_id] || [];
    const otherTabSelectedPermissions = assignedPermissions?.filter(
      (e) =>
        !activeTabSlugs?.[parent_name]?.some(
          (permission) => permission?.slug == e,
        ),
    );
    if (isAllSelected(level_id, parent_name)) {
      await setFieldValue(level_id, otherTabSelectedPermissions);
    } else {
      let newPayload: string[] = [
        ...otherTabSelectedPermissions,
        ...activeTabSlugs?.[parent_name]?.map((e) => e?.slug),
      ];
      await setFieldValue(level_id, newPayload);
    }
  };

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
      <div className={"flex flex-col gap-2"}>
        {Object.keys(activeTabSlugs).map((name, key) => {
          return (
            <div key={key} className={"flex flex-col gap-2"}>
              <div className={"text-[14px] font-displaySemiBold"}>
                {capitalizeAfterSpace(name)}
              </div>
              <PermissionTable
                activeTabSlugs={activeTabSlugs[name]}
                userLevels={userLevels}
                isAllSelected={(level_id) => isAllSelected(level_id, name)}
                onCheckAll={(level_id) => onCheckAll(level_id, name)}
              />
            </div>
          );
        })}
      </div>

      <FormSubmitButtonsComponent />
    </div>
  );
}

function PermissionTable({
  userLevels,
  onCheckAll,
  isAllSelected,
  activeTabSlugs,
}: {
  userLevels: UserLevelInterface[];
  onCheckAll(id: string): any;
  isAllSelected(id: string): any;
  activeTabSlugs: PermissionInterface[];
}) {
  let CheckIcon = getIconHelper(IconTypeEnum.CHECK);
  let UnCheckIcon = getIconHelper(IconTypeEnum.UN_CHECK);
  return (
    <div className={"w-full overflow-x-scroll"}>
      <table
        className={"table text-left  w-full text-[14px] rounded-md  table-auto"}
      >
        <thead className={"table_head"}>
          <tr>
            <th style={{ textAlign: "left" }}>Ability</th>
            {userLevels?.map((userLevel, key) => {
              return (
                <th className={"text-center"} key={key}>
                  <div className={"flex items-center justify-center gap-2"}>
                    <div
                      className={"text-[20px] cursor-pointer"}
                      onClick={() => onCheckAll(userLevel?.id)}
                    >
                      {isAllSelected(userLevel?.id) ? (
                        <CheckIcon className={"text-tBlue "} />
                      ) : (
                        <UnCheckIcon className={"text-gray-300"} />
                      )}
                    </div>
                    <span>{userLevel?.level} </span>
                  </div>
                </th>
              );
            })}
          </tr>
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
  );
}

export default AssignPermissionForm;
