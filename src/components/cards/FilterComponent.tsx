import React, { useContext } from "react";

import { useSearchParams } from "react-router-dom";

import {
  decodeYearOptionsHandler,
  decodeGradeOptionsHandler,
  decodeSectionOptionsHandler,
} from "utils";
import { QueryStringEnum } from "interfaces";
import { OptionContext } from "context";
import { Form, Formik } from "formik";
import { usePageQueryHook } from "hooks";

import { MySelectField } from "../myInputs";

interface PropsInterface {
  haveGradeFilter?: boolean;
  haveSectionFilter?: boolean;
  haveYearFilter?: boolean;
}
function FilterComponent({
  haveSectionFilter,
  haveYearFilter,
  haveGradeFilter,
}: PropsInterface) {
  const {
    options: { yearOptions, sectionOptions, gradeOptions },
  } = useContext(OptionContext);
  const [query, setQuery] = useSearchParams();
  const { grade_id, year_id, section_id } = usePageQueryHook();

  const onSubmit = (values) => {
    haveGradeFilter && query.set(QueryStringEnum.GRADE_ID, values?.grade || "");
    haveYearFilter && query.set(QueryStringEnum.YEAR_ID, values?.year || "");
    haveSectionFilter &&
      query.set(QueryStringEnum.SECTION_ID, values?.section || "");
    setQuery(query);
  };

  return (
    <div>
      <Formik
        initialValues={{
          year: year_id,
          grade: grade_id,
          section: section_id,
        }}
        onSubmit={onSubmit}
      >
        {({ handleSubmit }) => {
          return (
            <Form className={"flex items-center gap-2"}>
              {haveYearFilter && (
                <MySelectField
                  customStyle={{
                    width: "190px",
                  }}
                  option={{
                    selectOptions: decodeYearOptionsHandler(yearOptions),
                    defaultLabel: "Select Year",
                    callbackHandler(value) {
                      handleSubmit();
                    },
                  }}
                  name={"year"}
                />
              )}{" "}
              {haveGradeFilter && (
                <MySelectField
                  customStyle={{
                    width: "190px",
                  }}
                  option={{
                    selectOptions: decodeGradeOptionsHandler(gradeOptions),
                    defaultLabel: "Select Grade",
                    callbackHandler(value) {
                      handleSubmit();
                    },
                  }}
                  name={"grade"}
                />
              )}{" "}
              {haveSectionFilter && (
                <MySelectField
                  customStyle={{
                    width: "190px",
                  }}
                  option={{
                    selectOptions: decodeSectionOptionsHandler(sectionOptions),
                    defaultLabel: "Select Section",
                    callbackHandler(value) {
                      handleSubmit();
                    },
                  }}
                  name={"section"}
                />
              )}
            </Form>
          );
        }}
      </Formik>
    </div>
  );
}

export default FilterComponent;
