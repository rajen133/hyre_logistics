import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import {
  FormSubmitButtonsComponent,
  MyCheckInput,
  MySelectField,
  MyTextField,
} from "components";
import { ParamsStringEnum } from "interfaces";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext, OptionContext } from "context";
import { PageLinks } from "routes";

import { GradeFormikValue } from "../helpers";
import { GradeContext } from "../context";
import {
  decodeGradeLevelOptionsHandler,
  decodeStreamOptionsHandler,
} from "utils";

function EditGradePage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    gradeDetails,
    handlers: { editGradeHandler, getGradeDetailsHandler },
  } = useContext(GradeContext);
  const {
    options: { streamOptions, gradeLevelOptions },
    handlers: { getGradeOptionsHandler },
  } = useContext(OptionContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const submitHandler = async (values, actions) => {
    editGradeHandler(values, actions, {
      onSuccess(): any {
        navigate(PageLinks.grade.viewGrade);
        getGradeOptionsHandler();
      },
    });
  };
  const editID = params?.id;
  useEffect(() => {
    (async () => {
      if (editID) {
        setLoadingState(true);
        getGradeDetailsHandler(editID);
        setLoadingState(false);
      }
    })();
  }, [editID]);

  return (
    <PageTemplate
      title={editID ? "Edit Grade" : "Add Grade"}
      breadcrumb={[
        {
          name: "Grade",
        },
        {
          name: editID ? "Edit" : "Add",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={GradeFormikValue.initialValues(
          editID && { id: editID, ...gradeDetails }
        )}
        validationSchema={GradeFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <div className={"grid grid-cols-2 gap-5"}>
                <MyTextField
                  isRequired
                  label={"Name"}
                  name={"name"}
                  placeholder={"eg: Grade 5"}
                />
                <MyTextField
                  isRequired
                  label={"Code"}
                  name={"code"}
                  placeholder={"eg: V"}
                />
              </div>
              <div className={"grid grid-cols-2 gap-5"}>
                <MySelectField
                  option={{
                    selectOptions: decodeStreamOptionsHandler(streamOptions),
                  }}
                  label={"Stream"}
                  name={"stream_ids"}
                />
                <MySelectField
                  option={{
                    selectOptions:
                      decodeGradeLevelOptionsHandler(gradeLevelOptions),
                  }}
                  label={"Level"}
                  name={"level_ids"}
                />
              </div>
              <div className={"grid grid-cols-3 gap-5"}>
                <MyCheckInput name={"show_levels"} label={"Show levels"} />
                <MyCheckInput name={"show_streams"} label={"Show streams"} />
                <MyCheckInput
                  name={"subject_wise_attendance"}
                  label={"Subject wise attendance"}
                />
              </div>
              <FormSubmitButtonsComponent
                isEdit={editID ? true : false}
                submitButton={{
                  isLoading: isSubmitting,
                }}
              />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditGradePage;
