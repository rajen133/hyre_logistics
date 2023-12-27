import React, { useContext } from "react";

import { useSearchParams } from "react-router-dom";

import {
  decodeGradeOptionsHandler,
  decodeInformationOptionsHandler,
  decodeSectionOptionsHandler,
  decodeSubjectOptionsHandler,
  decodeYearOptionsHandler,
} from "utils";
import { InformationEnum, QueryStringEnum, SectionInterface } from "interfaces";
import { OptionContext } from "context";
import { Form, Formik } from "formik";
import { useOptionHook, usePageQueryHook } from "hooks";

import { MyADDateField, MySearchInput, MySelectField } from "../myInputs";

interface PropsInterface {
  haveGradeFilter?: boolean;
  haveSectionFilter?: boolean;
  haveYearFilter?: boolean;
  haveStaffType?: boolean;
  havePosition?: boolean;
  haveSubjectFilter?: boolean;
  haveDateFilter?: boolean;
  haveSearch?: boolean;
}
function FilterComponent({
  haveSectionFilter,
  haveYearFilter,
  haveGradeFilter,
  haveStaffType,
  havePosition,
  haveSubjectFilter,
  haveDateFilter,
  haveSearch,
}: PropsInterface) {
  const {
    options: { yearOptions, gradeOptions, subjectOptions },
  } = useContext(OptionContext);
  const { getInformationOptionHandler } = useOptionHook();
  const [query, setQuery] = useSearchParams();
  const {
    grade_id,
    year_id,
    section_id,
    staff_type_id,
    position_id,
    subject_id,
    date,
  } = usePageQueryHook();
  const staffTypeOptions = getInformationOptionHandler(
    InformationEnum["STAFF-TYPE"]
  );
  const positionOptions = getInformationOptionHandler(
    InformationEnum["POSITION"]
  );
  let sectionOptions = (): SectionInterface[] => {
    if (grade_id) {
      const sections = gradeOptions?.find((e) => e?.id === grade_id)?.sections;
      return sections;
    }
    return [];
  };

  const onSubmit = (values) => {
    haveGradeFilter && query.set(QueryStringEnum.GRADE_ID, values?.grade || "");
    haveYearFilter && query.set(QueryStringEnum.YEAR_ID, values?.year || "");
    haveSectionFilter &&
      query.set(QueryStringEnum.SECTION_ID, values?.section || "");
    haveStaffType &&
      query.set(QueryStringEnum.STAFF_TYPE_ID, values?.staffType || "");
    havePosition &&
      query.set(QueryStringEnum.POSITION_ID, values?.position || "");
    haveDateFilter && query.set(QueryStringEnum.DATE, values?.date || "");
    haveSubjectFilter &&
      query.set(QueryStringEnum.SUBJECT_ID, values?.subject || "");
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
          subject: subject_id,
          date: date,
        }}
        onSubmit={onSubmit}
      >
        {({ handleSubmit, setFieldValue, values }) => {
          return (
            <Form className={"flex items-start gap-2"}>
              <>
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
                        setFieldValue("section", "");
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
                    disabled={!values?.grade}
                    option={{
                      selectOptions: decodeSectionOptionsHandler(
                        sectionOptions()
                      ),
                      defaultLabel: "Select Section",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"section"}
                  />
                )}
                {haveSubjectFilter && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    option={{
                      selectOptions:
                        decodeSubjectOptionsHandler(subjectOptions),
                      defaultLabel: "Select Subject",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"subject"}
                  />
                )}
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
                {haveDateFilter && (
                  <MyADDateField
                    changeCB={() => {
                      handleSubmit();
                    }}
                    name={"date"}
                  />
                )}
                {haveSearch && <MySearchInput />}
              </>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
}

export default FilterComponent;
