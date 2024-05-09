import React, { useContext, useEffect } from "react";

import { Form, Formik, useFormikContext } from "formik";
import { useNavigate, useSearchParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext, OptionContext } from "context";
import { QueryStringEnum } from "interfaces";
import {
  BoxModal,
  FormSubmitButtonsComponent,
  MySelectField,
} from "components";
import {
  decodeStaffOptionsHandler,
  decodeUserLevelOptionsHandler,
} from "utils";

import { StaffContext } from "../context";
import { AssignUserLevelFormikValues } from "../helpers";
import { AssignLevelFormInterface } from "../interface";
import { useConfirmHook } from "hooks";

function AssignUserLevelModal() {
  const navigate = useNavigate();
  const [query] = useSearchParams();
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const staffID = query.get(QueryStringEnum.STAFF_ID);
  const { confirm } = useConfirmHook();

  const {
    handlers: { assignUserLevelHandler },
  } = useContext(StaffContext);

  const closeHandler = () => {
    navigate(PageLinks.staff.viewStaff);
  };
  const onSubmitHandler = async (values) => {
    const isConfirm = await confirm(
      "Are you sure you want to change the access level?",
    );
    if (!isConfirm) {
      return;
    }
    assignUserLevelHandler(values, {
      onSuccess(payload?: any): any {
        closeHandler();
      },
    });
  };
  return (
    <BoxModal closeHandler={closeHandler} title={"Assign User Role"}>
      <Formik
        enableReinitialize
        initialValues={AssignUserLevelFormikValues.initialValues({
          staff_id: staffID,
          tenant_id: profileDetails?.tenant_id,
        })}
        onSubmit={onSubmitHandler}
      >
        <Form>
          <div className={"flex flex-col gap-5"}>
            <FormComponent />
            <FormSubmitButtonsComponent />
          </div>
        </Form>
      </Formik>
    </BoxModal>
  );
}
const FormComponent = () => {
  const {
    options: { userLevels, staffOptions },
  } = useContext(OptionContext);
  const {
    staffDetails,
    handlers: { getStaffDetailsHandler },
  } = useContext(StaffContext);
  const { values, setFieldValue } =
    useFormikContext<AssignLevelFormInterface>();
  useEffect(() => {
    if (values?.staff_id) {
      getStaffDetailsHandler(values?.staff_id);
    }
  }, [values?.staff_id]);
  useEffect(() => {
    if (staffDetails && values?.staff_id) {
      setFieldValue("user_level_id", staffDetails?.user_level_id);
    }
  }, [staffDetails, values?.staff_id]);
  return (
    <div className={"flex flex-col gap-2"}>
      <MySelectField
        isRequired
        label={"Staff"}
        option={{
          selectOptions: decodeStaffOptionsHandler(staffOptions),
        }}
        name={"staff_id"}
      />{" "}
      <MySelectField
        isRequired
        label={"User Role"}
        option={{
          selectOptions: decodeUserLevelOptionsHandler(userLevels),
        }}
        name={"user_level_id"}
      />
    </div>
  );
};

export default AssignUserLevelModal;
