import React, { useContext, useEffect, useState } from "react";

import { Form, Formik } from "formik";
import Skeleton from "react-loading-skeleton";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { OptionContext } from "context";
import { ParamsStringEnum } from "interfaces";
import { BoxModal, FormSubmitButtonsComponent, MyCheckInput } from "components";

import { GradeContext } from "../context";
import { AssignSectionFormikValue } from "../helpers";

function AssignSectionModal() {
  const navigate = useNavigate();
  const [isLoading, setLoading] = useState(false);
  const {
    handlers: { getSectionOptionsHandler },
    options: { sectionOptions },
  } = useContext(OptionContext);
  const {
    gradeDetails,
    handlers: { getGradeDetailsHandler, assignSectionsHandler },
  } = useContext(GradeContext);
  const params = useParams<ParamsStringEnum>();
  const iD = params.id;
  useEffect(() => {
    (async () => {
      setLoading(true);
      await getSectionOptionsHandler();
      await getGradeDetailsHandler(iD);
      setLoading(false);
    })();
  }, [iD]);

  const closeHandler = () => {
    navigate(PageLinks.grade.viewGrade);
  };
  const onSubmitHandler = (values, actions) => {
    let payload = values?.sections?.map((e) => {
      return {
        grade_id: iD,
        section_id: e,
      };
    });
    assignSectionsHandler(payload, actions, {
      onSuccess(payload?: any): any {
        closeHandler();
      },
    });
  };
  return (
    <BoxModal closeHandler={closeHandler} title={"Assign Section"}>
      <Formik
        enableReinitialize
        initialValues={AssignSectionFormikValue.initialValues(gradeDetails)}
        onSubmit={onSubmitHandler}
      >
        {({}) => {
          return (
            <Form>
              {isLoading ? (
                <div className={"grid grid-cols-2 gap-5"}>
                  {new Array(5).fill("")?.map((e, key) => {
                    return <Skeleton key={key} />;
                  })}
                </div>
              ) : (
                <div className={"flex flex-col gap-16"}>
                  <div className={"grid grid-cols-2 gap-5"}>
                    {sectionOptions?.map((e) => {
                      return (
                        <MyCheckInput
                          name={"sections"}
                          defaultValue={e?.id}
                          label={e?.name}
                          key={e?.id}
                        />
                      );
                    })}
                  </div>
                  <FormSubmitButtonsComponent />
                </div>
              )}
            </Form>
          );
        }}
      </Formik>
    </BoxModal>
  );
}

export default AssignSectionModal;
