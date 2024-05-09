import React, { useContext, useState } from "react";

import { Form, Formik } from "formik";

import { AppContext, OptionContext } from "context";
import * as yup from "yup";
import {
  BoxModal,
  FormSubmitButtonsComponent,
  MyButton,
  MySelectField,
} from "components";
import { decodeUserLevelOptionsHandler } from "utils";

import { StaffContext } from "../context";
import { useConfirmHook } from "hooks";

function AssignMultipleUserLevelModal({ staff_ids }: { staff_ids: string[] }) {
  const [isOpen, setOpen] = useState(false);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { confirm } = useConfirmHook();

  const {
    handlers: { bulkAssignUserLevelHandler, getStaffsHandler },
  } = useContext(StaffContext);
  const {
    options: { userLevels, staffOptions },
  } = useContext(OptionContext);
  const closeHandler = () => {
    setOpen(false);
  };
  const onSubmitHandler = async (values) => {
    const isConfirm = await confirm(
      "Are you sure you want to assign the user role?",
    );
    if (!isConfirm) {
      return;
    }
    let payload = [];

    staff_ids?.forEach((e) => {
      payload.push({
        staff_id: e,
        tenant_id: profileDetails.tenant_id,
        user_level_id: values?.user_level_id,
      });
    });
    bulkAssignUserLevelHandler(
      { data: payload },
      {
        onSuccess(payload) {
          setOpen(false);
          getStaffsHandler();
        },
      },
    );
  };
  return (
    <>
      <div>
        <MyButton
          name={"Assign user role"}
          size={"sm"}
          isOutline
          onClick={() => setOpen(true)}
        />
      </div>
      {isOpen && (
        <BoxModal closeHandler={closeHandler} title={"Assign User Role"}>
          <Formik
            enableReinitialize
            initialValues={{
              user_level_id: "",
            }}
            validationSchema={yup.object().shape({
              user_level_id: yup.string().required("User role is required"),
            })}
            onSubmit={onSubmitHandler}
          >
            <Form>
              <div className={"flex flex-col gap-5"}>
                <MySelectField
                  isRequired
                  label={"User Role"}
                  option={{
                    selectOptions: decodeUserLevelOptionsHandler(userLevels),
                  }}
                  name={"user_level_id"}
                />
                <FormSubmitButtonsComponent
                  cancelButton={{
                    handler() {
                      setOpen(false);
                    },
                  }}
                />
              </div>
            </Form>
          </Formik>
        </BoxModal>
      )}
    </>
  );
}

export default AssignMultipleUserLevelModal;
