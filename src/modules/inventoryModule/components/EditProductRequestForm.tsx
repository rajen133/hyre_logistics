import React, { useContext } from "react";
import { MySelectField, MyTextField } from "components";
import { OptionContext } from "context";
import {
  decodeInventoryProductOptionsHandler,
  decodeUserOptionsHandler,
} from "utils";
import { useAuthorizationHook } from "hooks";
import { RoleTypeEnum } from "interfaces";

function EditProductRequestForm() {
  const {
    options: { inventoryProductOptions, usersOptions },
  } = useContext(OptionContext);
  const { checkRoleType } = useAuthorizationHook();
  const isAdmin = checkRoleType([RoleTypeEnum.ADMIN]);
  return (
    <div className={"grid grid-cols-2 gap-2 items-start"}>
      <MySelectField
        option={{
          selectOptions: decodeInventoryProductOptionsHandler(
            inventoryProductOptions,
          ),
        }}
        isRequired
        name={"product_id"}
        label={"Product"}
      />
      {isAdmin && (
        <MySelectField
          option={{
            selectOptions: decodeUserOptionsHandler(usersOptions),
          }}
          isRequired
          name={"user_id"}
          label={"User"}
        />
      )}
      <MyTextField
        type={"number"}
        name={"qty"}
        isRequired
        label={"Quantity"}
        placeholder={"eg: 10"}
      />
    </div>
  );
}

export default EditProductRequestForm;
