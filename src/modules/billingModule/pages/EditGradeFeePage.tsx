import React, { useContext, useMemo, useState } from "react";

import { Form, Formik } from "formik";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext } from "context";
import { GradeGroupFormik } from "utils";
import { PageTemplate } from "templates";
import { GradeGroupFormFieldInterface, YearTypeEnum } from "interfaces";
import { FilterComponent, FormSubmitButtonsComponent } from "components";

import { GradeFeeContext } from "../context";
import { EditGradeFeeForm } from "../components";
import { GradeFeeFormikValue } from "../helpers";
import { GradeFeeFormInterface } from "../interfaces";

function EditGradeFeePage() {
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const [selectedGradeValue, setSelectedGradeValues] =
    useState<Partial<GradeGroupFormFieldInterface>>();

  const onFilterHandler = async (query) => {
    setLoadingState(true);
    const payload = GradeGroupFormik.initialValue(query, true);
    const q = {
      grades: payload?.grade_id,
      levels: payload?.level_id,
      streams: payload?.stream_id,
    };
    await getListsHandler(q);
    setSelectedGradeValues(payload);
    setLoadingState(false);
  };

  const {
    lists,
    editDetailsHandler,
    handlers: { getListsHandler },
  } = useContext(GradeFeeContext);

  const submitHandler = async (values: any, actions?: any) => {
    const payload: GradeFeeFormInterface = { ...values };
    let createPayloads = [],
      updatePayloads = [],
      deletePayloads = [];
    lists?.map((e) => {
      if (!payload?.fees?.some((_e) => _e?.id == e?.id)) {
        deletePayloads?.push(e?.id);
      }
    });
    payload?.fees?.forEach((e) => {
      if (e?.id) {
        updatePayloads?.push({
          ...GradeGroupFormik.initialValue(payload, true),
          id: e?.id,
          fee_category_id: e?.fee_category_id,
          amount: e?.amount,
          months: e?.months,
          is_recurring: e?.is_recurring,
        });
      } else {
        createPayloads?.push({
          ...GradeGroupFormik.initialValue(payload, true),
          fee_category_id: e?.fee_category_id,
          amount: e?.amount,
          months: e?.months,
          is_recurring: e?.is_recurring,
        });
      }
    });

    editDetailsHandler(
      {
        createPayload: createPayloads,
        deletePayload: deletePayloads,
        updatePayload: updatePayloads,
      },
      {
        onSuccess(payload) {
          navigate(PageLinks.gradeFee.list);
        },
      },
    );
  };
  const initialValues = useMemo(() => {
    return GradeFeeFormikValue.initialValues({
      ...selectedGradeValue,
      fees: lists,
    });
  }, [lists]);
  return (
    <PageTemplate
      title={"Manage Grade Fees"}
      haveBackPath={{
        path: PageLinks.gradeFee.list,
        name: "Back",
      }}
      breadcrumb={[
        {
          name: "Billing",
        },
        {
          name: "Manage Grade Fees",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveYearFilter: true,
            haveGradeGroupFilter: true,
            hideSectionFilter: true,
            yearType: YearTypeEnum.FISCAL,
          }}
          submitValidation={{
            isGradeRequired: true,
            isYearRequired: true,
          }}
          configuration={{
            inputNumberColumns: 5,
            doSubmitOnChange: true,
            onSubmitHandler: onFilterHandler,
            hideSubmitValuesInQuery: true,
          }}
        />
        {selectedGradeValue?.grade_id && (
          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={GradeFeeFormikValue.validationSchema}
            onSubmit={submitHandler}
          >
            <Form className={"flex flex-col gap-5 w-full"}>
              <EditGradeFeeForm />
              <FormSubmitButtonsComponent />
            </Form>
          </Formik>
        )}
      </div>
    </PageTemplate>
  );
}

export default EditGradeFeePage;
