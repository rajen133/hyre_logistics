import React, { useEffect } from "react";
import { useFormikContext } from "formik";
import { MySelectField } from "components";
import {
  DateFilterTypeEnum,
  getFromToDateHandler,
  QueryStringEnum,
} from "interfaces";

function DateRangeFilterForm() {
  const { values, setFieldValue } = useFormikContext<any>();
  useEffect(() => {
    (async () => {
      let currentValue = values?.[QueryStringEnum.DATE_FILTER_TYPE];
      if (currentValue) {
        const { from, to } = getFromToDateHandler(currentValue);
        await setFieldValue(QueryStringEnum.FROM, from);
        await setFieldValue(QueryStringEnum.TO, to);
      }
    })();
  }, [values?.[QueryStringEnum.DATE_FILTER_TYPE]]);
  return (
    <>
      <MySelectField
        inputSize={"sm"}
        name={QueryStringEnum.DATE_FILTER_TYPE}
        label={"Date Type"}
        option={{
          selectOptions: [
            {
              value: DateFilterTypeEnum.LAST_7_DAYS,
              label: "Last 7 days",
            },
            {
              value: DateFilterTypeEnum.THIS_MONTH,
              label: "This month",
            },
            {
              value: DateFilterTypeEnum.LAST_MONTH,
              label: "Last month",
            },
            {
              value: DateFilterTypeEnum.THIS_YEAR,
              label: "This year",
            },
            {
              value: "custom",
              label: "Custom",
            },
          ],
        }}
      />
    </>
  );
}

export default DateRangeFilterForm;
