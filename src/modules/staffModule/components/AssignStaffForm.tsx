import React, { useContext, useMemo } from "react";
import { OptionContext } from "context";
import { decodeUserLevelOptionsHandler, getFullNameHandler } from "utils";
import { useFormikContext } from "formik";
import { AssignStaffRoleFormInterface } from "../interface";
import { MyCheckInput } from "components";
import { IconTypeEnum } from "interfaces";

const AssignStaffForm = () => {
  const { values } = useFormikContext<AssignStaffRoleFormInterface[]>();
  const {
    options: { userLevels },
    optionObjects: { informationOptionsObject, staffOptionsObject },
  } = useContext(OptionContext);
  const userLevelOptions = useMemo(() => {
    return decodeUserLevelOptionsHandler(userLevels);
  }, [userLevels]);
  return (
    <table className={"table w-full text-left"}>
      <thead>
        <tr className={"table_head"}>
          <th rowSpan={2}>SN.</th>
          <th rowSpan={2}>Name</th>
          <th rowSpan={2}>Position</th>
          <th
            colSpan={userLevelOptions?.length}
            style={{ textAlign: "center" }}
          >
            User Level
          </th>
        </tr>
        <tr className={"table_head"}>
          {userLevelOptions?.map((e, key) => {
            return <th key={key}>{e?.label}</th>;
          })}
        </tr>
      </thead>
      <tbody>
        {values?.map((e, key) => {
          return (
            <tr className={"table_row"} key={key}>
              <td>{key + 1}</td>
              <td>{getFullNameHandler(staffOptionsObject?.[e?.staff_id])}</td>
              <td>
                {informationOptionsObject?.[e?.position_id]?.sub_category ||
                  "-"}
              </td>
              {userLevelOptions?.map((_e, _key) => {
                return (
                  <td key={_key + e?.staff_id}>
                    <div className={"flex items-center justify-center"}>
                      <MyCheckInput
                        defaultValue={_e?.value}
                        name={`${key}.user_level_id`}
                        iconType={IconTypeEnum.RADIO}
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
  );
};

export default AssignStaffForm;
