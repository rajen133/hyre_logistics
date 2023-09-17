import React, { useContext } from "react";

import { useSearchParams } from "react-router-dom";

import {
  decodeGradeOptionsHandler,
  decodeInformationOptionsHandler,
  decodeSectionOptionsHandler,
  decodeYearOptionsHandler,
} from "utils";
import { InformationEnum, QueryStringEnum } from "interfaces";
import { OptionContext } from "context";
import { Form, Formik } from "formik";
import { useOptionHook, usePageQueryHook } from "hooks";

import { MySelectField } from "../myInputs";

interface PropsInterface {
  haveGradeFilter?: boolean;
  haveSectionFilter?: boolean;
  haveYearFilter?: boolean;
  haveStaffType?: boolean;
  havePosition?: boolean;
}
function FilterComponent({
  haveSectionFilter,
  haveYearFilter,
  haveGradeFilter,
  haveStaffType,
  havePosition,
}: PropsInterface) {
  const {
    options: { yearOptions, sectionOptions, gradeOptions },
  } = useContext(OptionContext);
  const { getInformationOptionHandler } = useOptionHook();
  const [query, setQuery] = useSearchParams();
  const { grade_id, year_id, section_id, staff_type_id, position_id } =
    usePageQueryHook();
  const staffTypeOptions = getInformationOptionHandler(
    InformationEnum["STAFF-TYPE"]
  );
  const positionOptions = getInformationOptionHandler(
    InformationEnum["POSITION"]
  );

  const onSubmit = (values) => {
    haveGradeFilter && query.set(QueryStringEnum.GRADE_ID, values?.grade || "");
    haveYearFilter && query.set(QueryStringEnum.YEAR_ID, values?.year || "");
    haveSectionFilter &&
      query.set(QueryStringEnum.SECTION_ID, values?.section || "");
    haveStaffType &&
      query.set(QueryStringEnum.STAFF_TYPE_ID, values?.staffType || "");
    havePosition &&
      query.set(QueryStringEnum.POSITION_ID, values?.position || "");
    setQuery(query);
  };

  return (
    <div>
      <Formik
        initialValues={{
          year: year_id,
          grade: grade_id,
          section: section_id,
          staffType: staff_type_id,
          position: position_id,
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
              )}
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
              )}{" "}
              {haveStaffType && (
                <MySelectField
                  customStyle={{
                    width: "190px",
                  }}
                  option={{
                    selectOptions:
                      decodeInformationOptionsHandler(staffTypeOptions),
                    defaultLabel: "Select Staff Type",
                    callbackHandler(value) {
                      handleSubmit();
                    },
                  }}
                  name={"staffType"}
                />
              )}{" "}
              {havePosition && (
                <MySelectField
                  customStyle={{
                    width: "190px",
                  }}
                  option={{
                    selectOptions:
                      decodeInformationOptionsHandler(positionOptions),
                    defaultLabel: "Select Position",
                    callbackHandler(value) {
                      handleSubmit();
                    },
                  }}
                  name={"position"}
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
