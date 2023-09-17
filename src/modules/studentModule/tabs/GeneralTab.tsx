import React, { useContext } from "react";
import { StudentContext } from "../context";
import { NameValueComponent, FormWrapperComponent } from "components";
import { OptionContext } from "context";
import { GenderOptionObj } from "../../../utils";

function GeneralTab() {
  const { studentDetails } = useContext(StudentContext);
  const {
    optionObjects: { informationOptionsObject },
  } = useContext(OptionContext);
  return (
    <div className={"flex flex-col gap-10"}>
      <div className={"grid grid-cols-3 gap-5"}>
        <NameValueComponent
          name={"Admitted Year"}
          value={studentDetails?.admitted_year}
        />
      </div>
      <div className={"grid grid-cols-3 gap-5"}>
        <NameValueComponent name={"Email"} value={studentDetails?.email} />
        <NameValueComponent
          name={"Gender"}
          value={GenderOptionObj[studentDetails?.gender]}
        />
        <NameValueComponent
          name={"Contact"}
          value={studentDetails?.contact_no}
        />
        <NameValueComponent name={"DOB (BS)"} value={studentDetails?.dob_bs} />
        <NameValueComponent name={"DOB (AD)"} value={studentDetails?.dob_ad} />
        <NameValueComponent
          name={"Nationality"}
          value={
            informationOptionsObject[studentDetails?.nationality]?.sub_category
          }
        />
        <NameValueComponent
          name={"National ID"}
          value={studentDetails?.national_id}
        />
        <NameValueComponent
          name={"Birth Certificate"}
          value={studentDetails?.birth_certificate_no}
        />
      </div>
      <FormWrapperComponent title={"Address"}>
        <div className={"grid grid-cols-3 gap-5"}>
          <NameValueComponent
            name={"Permanent Address"}
            value={studentDetails?.permanent_address}
          />
          <NameValueComponent
            name={"Temporary Address"}
            value={studentDetails?.temporary_address}
          />
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={"Other"}>
        <div className={"grid grid-cols-3 gap-5"}>
          <NameValueComponent
            name={"Mother tongue"}
            value={
              informationOptionsObject[studentDetails?.mother_tongue]
                ?.sub_category
            }
          />
          <NameValueComponent
            name={"Caste"}
            value={
              informationOptionsObject[studentDetails?.caste_id]?.sub_category
            }
          />
          <NameValueComponent
            name={"Disability"}
            value={
              informationOptionsObject[studentDetails?.disability_id]
                ?.sub_category
            }
          />
          <NameValueComponent
            name={"Blood Group"}
            value={studentDetails?.blood_group}
          />
        </div>
      </FormWrapperComponent>
    </div>
  );
}

export default GeneralTab;
