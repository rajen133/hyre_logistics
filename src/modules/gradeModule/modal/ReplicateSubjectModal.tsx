import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext, OptionContext } from "context";
import {
  BoxModal,
  FormSubmitButtonsComponent,
  MySelectField,
} from "components";

import { GradeContext } from "../context";
import { AssignSubjectFormikValue, ReplicateFormikValue } from "../helpers";
import { decodeGradeOptionsHandler, decodeYearOptionsHandler } from "utils";
import { useOptionHook } from "hooks";

function ReplicateSubjectModal() {
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState, setErrorState, setSuccessState },
  } = useContext(AppContext);
  const {
    options: { yearOptions, gradeOptions },
  } = useContext(OptionContext);
  const { getGradeSubjectsByYear } = useOptionHook();
  const {
    handlers: { assignSubjectHandler },
  } = useContext(GradeContext);
  const closeHandler = () => {
    navigate(PageLinks.grade.viewGrade);
  };
  const onSubmitHandler = async (values) => {
    try {
      setLoadingState(true);
      const { from_year_id, from_grade_id, to_year_id, to_grade_id } = values;
      if (from_year_id === to_year_id && from_grade_id === to_grade_id) {
        throw new Error("From and To field cannot be same");
      }
      let subjects = await getGradeSubjectsByYear(from_grade_id, from_year_id);
      if (!subjects?.length) {
        throw new Error("No subjects in selected Year and Grade");
      }
      const payload = AssignSubjectFormikValue.initialValues({
        subjects: subjects,
        year_id: to_year_id,
        grade_id: to_grade_id,
      });
      assignSubjectHandler(payload, null, {
        onSuccess() {
          closeHandler();
          setSuccessState(true, "Subject replicated successfully.");
        },
      });
    } catch (err) {
      setErrorState(true, err?.message);
    } finally {
      setLoadingState(false);
    }
  };
  return (
    <BoxModal closeHandler={closeHandler} title={"Replicate Grade Subject"}>
      <Formik
        enableReinitialize
        initialValues={ReplicateFormikValue.initialValues()}
        validationSchema={ReplicateFormikValue.validationSchema}
        onSubmit={onSubmitHandler}
      >
        <Form className={"flex flex-col gap-4"}>
          <div className={"flex flex-col gap-2"}>
            <b>From</b>
            <div className={"grid grid-cols-2 gap-2 items-start"}>
              <MySelectField
                option={{
                  selectOptions: decodeYearOptionsHandler(yearOptions),
                }}
                name={"from_year_id"}
                label={"Year"}
              />
              <MySelectField
                option={{
                  selectOptions: decodeGradeOptionsHandler(gradeOptions),
                }}
                name={"from_grade_id"}
                label={"Grade"}
              />
            </div>
          </div>
          <hr />
          <div className={"flex flex-col gap-2"}>
            <b>To</b>
            <div className={"grid grid-cols-2 gap-2 items-start"}>
              <MySelectField
                option={{
                  selectOptions: decodeYearOptionsHandler(yearOptions),
                }}
                name={"to_year_id"}
                label={"Year"}
              />
              <MySelectField
                option={{
                  selectOptions: decodeGradeOptionsHandler(gradeOptions),
                }}
                name={"to_grade_id"}
                label={"Grade"}
              />
            </div>
          </div>
          <FormSubmitButtonsComponent />
        </Form>
      </Formik>
    </BoxModal>
  );
}

export default ReplicateSubjectModal;
