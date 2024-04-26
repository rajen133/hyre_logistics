import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import {
  BillSettingScopeEnum,
  BillSettingTypeEnum,
  ParamsStringEnum,
  YearTypeEnum,
} from "interfaces";
import { AppContext, OptionContext } from "context";
import {
  FormSubmitButtonsComponent,
  MySelectField,
  MyTextField,
} from "components";

import { BillSettingFormik } from "../helpers";
import { BillSettingContext } from "../context";
import { getBillSettingScopeHandler, getBillSettingTypeHandler } from "utils";
import { GradeGroupForm } from "contents";

function EditBillSettingPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);

  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(BillSettingContext);
  const {
    handlers: { getFeeCategoryOptionsHandler },
  } = useContext(OptionContext);

  const editID = params.id;

  useEffect(() => {
    (async () => {
      setLoadingState(true);
      await Promise.all([editID && getDetailsHandler(editID)]);
      setLoadingState(false);
    })();
  }, [editID]);

  const submitHandler = async (values, actions) => {
    editDetailsHandler(values, actions, {
      onSuccess(): any {
        getFeeCategoryOptionsHandler();
        navigate(PageLinks.billSetting.list);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Bill Setting" : "Add Bill Setting"}
      breadcrumb={[
        {
          name: "Billing",
        },
        {
          name: "Bill Setting",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
      haveBackPath={{
        path: PageLinks.billSetting.list,
        name: "Back",
      }}
    >
      <Formik
        enableReinitialize
        initialValues={BillSettingFormik.initialValues(editID && details)}
        validationSchema={BillSettingFormik.validationSchema}
        onSubmit={submitHandler}
      >
        {({ values }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <div className={"grid grid-cols-3 gap-5 items-start"}>
                <MySelectField
                  name={"type"}
                  label={"Type"}
                  isClearable={true}
                  isRequired
                  option={{
                    selectOptions: getBillSettingTypeHandler(),
                  }}
                />
                <MySelectField
                  name={"scope"}
                  label={"Scope"}
                  isRequired
                  option={{
                    selectOptions: getBillSettingScopeHandler(),
                  }}
                />
              </div>
              {values?.scope === BillSettingScopeEnum.GRADE && (
                <div className={"grid grid-cols-3 gap-5 items-start"}>
                  <GradeGroupForm
                    year={{
                      isNotRequired: false,
                    }}
                    grade={{
                      isNotRequired: false,
                    }}
                    section={{
                      hide: true,
                    }}
                    showLabel
                    yearType={YearTypeEnum.FISCAL}
                  />
                </div>
              )}
              {values?.type === BillSettingTypeEnum.FINE && (
                <div className={"grid grid-cols-3 gap-5 items-start"}>
                  <MyTextField
                    name={"setting.base_fee"}
                    isRequired
                    placeholder={"eg: 100"}
                    label={"Base Fee"}
                    type={"number"}
                  />
                  <MyTextField
                    placeholder={"eg: 20"}
                    name={"setting.daily_fee"}
                    isRequired
                    label={"Daily Fee"}
                    type={"number"}
                  />
                </div>
              )}
              <FormSubmitButtonsComponent isEdit={!!editID} />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditBillSettingPage;
