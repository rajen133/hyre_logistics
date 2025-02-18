import React, { useContext } from "react";
import { StudentContext } from "../context";
import { NameValueComponent, FormWrapperComponent } from "components";
import { OptionContext } from "context";
import { GenderOptionObj } from "utils";
import { ConstantEnum } from "interfaces";

function GeneralTab() {
  const { studentDetails } = useContext(StudentContext);
  const {
    optionObjects: { informationOptionsObject },
  } = useContext(OptionContext);
  const isNepali =
    informationOptionsObject[studentDetails?.nationality]?.sub_category ===
    ConstantEnum.NEPALESE;
  return (
    <div className={"flex flex-col gap-10"}>
      <div className={"grid grid-cols-3 gap-5"}>
        <NameValueComponent
          name={"Gender"}
          value={GenderOptionObj[studentDetails?.gender]}
        />
        <NameValueComponent
          abbreviation={"BS"}
          name={"Date of birth"}
          value={studentDetails?.dob_bs}
        />
        <NameValueComponent
          abbreviation={"AD"}
          name={"Date of birth"}
          value={studentDetails?.dob_ad}
        />
        {informationOptionsObject[studentDetails?.nationality]
          ?.sub_category && (
          <NameValueComponent
            name={"Nationality"}
            value={
              informationOptionsObject[studentDetails?.nationality]
                ?.sub_category
            }
          />
        )}
        {studentDetails?.national_id && (
          <NameValueComponent
            name={isNepali ? "National ID" : "Passport No."}
            value={studentDetails?.national_id}
          />
        )}
        {studentDetails?.birth_certificate_no && (
          <NameValueComponent
            name={"Birth certificate No."}
            value={studentDetails?.birth_certificate_no}
          />
        )}
      </div>
      <FormWrapperComponent title={"Contact Information"}>
        <div className={"grid grid-cols-3 gap-5"}>
          {studentDetails?.email && (
            <NameValueComponent name={"Email"} value={studentDetails?.email} />
          )}
          {studentDetails?.contact_no && (
            <NameValueComponent
              name={"Contact"}
              value={studentDetails?.contact_no}
            />
          )}
          <NameValueComponent
            name={"Permanent address"}
            value={studentDetails?.permanent_address}
          />
          <NameValueComponent
            name={"Temporary address"}
            value={studentDetails?.temporary_address}
          />
        </div>
      </FormWrapperComponent>
      {/*<FormWrapperComponent title={"Other"}>*/}
      {/*  <div className={"grid grid-cols-3 gap-5"}>*/}
      {/*    <NameValueComponent*/}
      {/*      name={"Mother tongue"}*/}
      {/*      value={*/}
      {/*        informationOptionsObject[studentDetails?.mother_tongue]*/}
      {/*          ?.sub_category*/}
      {/*      }*/}
      {/*    />*/}
      {/*    <NameValueComponent*/}
      {/*      name={"Caste"}*/}
      {/*      value={*/}
      {/*        informationOptionsObject[studentDetails?.caste_id]?.sub_category*/}
      {/*      }*/}
      {/*    />*/}
      {/*    <NameValueComponent*/}
      {/*      name={"Disability"}*/}
      {/*      value={*/}
      {/*        informationOptionsObject[studentDetails?.disability_id]*/}
      {/*          ?.sub_category*/}
      {/*      }*/}
      {/*    />*/}
      {/*  </div>*/}
      {/*</FormWrapperComponent>*/}
    </div>
  );
}

export default GeneralTab;
