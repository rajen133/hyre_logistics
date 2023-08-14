import React, { useContext, useEffect, useState } from "react";

import { Form, Formik } from "formik";
import Skeleton from "react-loading-skeleton";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { OptionContext } from "context";
import { ParamsStringEnum } from "interfaces";
import { BoxModal, FormSubmitButtonsComponent, MyCheckInput } from "components";

import { SectionContext } from "../context";
import { AssignGradeFormikValue } from "../helpers";

function AssignGradeModal() {
  const navigate = useNavigate();
  const [isLoading, setLoading] = useState(false);
  const {
    handlers: { getGradeOptionsHandler },
    options: { gradeOptions },
  } = useContext(OptionContext);
  const {
    sectionDetails,
    handlers: { getSectionDetailsHandler, assignGradeHandler },
  } = useContext(SectionContext);
  const params = useParams<ParamsStringEnum>();
  const iD = params.id;
  useEffect(() => {
    (async () => {
      setLoading(true);
      await getGradeOptionsHandler();
      await getSectionDetailsHandler(iD);
      setLoading(false);
    })();
  }, [iD]);

  const closeHandler = () => {
    navigate(PageLinks.section.viewSection);
  };
  const onSubmitHandler = (values, actions) => {
    let payload = values?.grades?.map((e) => {
      return {
        grade_id: e,
        section_id: iD,
      };
    });
    assignGradeHandler(payload, actions, {
      onSuccess(payload?: any): any {
        closeHandler();
      },
    });
  };
  return (
    <BoxModal closeHandler={closeHandler} title={"Assign Grade"}>
      <Formik
        enableReinitialize
        initialValues={AssignGradeFormikValue.initialValues(sectionDetails)}
        onSubmit={onSubmitHandler}
      >
        {({}) => {
          return (
            <Form>
              {isLoading ? (
                <div className={"grid grid-cols-3 gap-5"}>
                  {new Array(5).fill("")?.map((e, key) => {
                    return <Skeleton key={key} />;
                  })}
                </div>
              ) : (
                <div className={"flex flex-col gap-16"}>
                  <div className={"grid grid-cols-3 gap-5"}>
                    {gradeOptions?.map((e) => {
                      return (
                        <MyCheckInput
                          name={"grades"}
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

export default AssignGradeModal;
