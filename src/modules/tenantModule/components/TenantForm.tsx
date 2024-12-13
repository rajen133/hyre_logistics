import React, { useContext, useMemo } from "react";
import { useFormikContext } from "formik";
import { FileExtension, TenantInterface } from "interfaces";
import {
  FormWrapperComponent,
  MySelectField,
  MyTextField,
  MyUploadFile,
} from "components";
import { useOptionHook } from "hooks";
import { OptionContext } from "context";
import {
  decodeDistrictOptionsHandler,
  decodeLocalLevelOptionsHandler,
  decodeProvinceOptionsHandler,
} from "utils";

function TenantForm() {
  const { values } = useFormikContext<TenantInterface>();
  const {
    options: { provinceOptions },
  } = useContext(OptionContext);
  const { getDistrictOptionsHandler, getLocalLevelOptionsHandler } =
    useOptionHook();

  const districtOptions = useMemo(() => {
    return getDistrictOptionsHandler(values?.province_id);
  }, [values?.province_id]);

  const localLevelOptions = useMemo(() => {
    return getLocalLevelOptionsHandler(values?.district_id);
  }, [values?.district_id]);

  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-2 gap-10 items-start"}>
        <div className={"flex flex-col gap-5"}>
          <MyTextField
            name={"name"}
            label={"Name"}
            isRequired
            placeholder={"eg: IMS College"}
          />
          <MyTextField
            name={"email"}
            label={"Email"}
            isRequired
            placeholder={"eg: admin@ims.np"}
          />
        </div>
        <div>
          <MyUploadFile
            name={"logo"}
            documentType={"image"}
            supportedFormat={[
              FileExtension.JPG,
              FileExtension.PNG,
              FileExtension.JPEG,
            ]}
          />
        </div>
      </div>
      <div className={"grid grid-cols-2 gap-5 items-start"}>
        <MyTextField
          name={"contact_number"}
          label={"Contact"}
          isRequired
          placeholder={"eg: 980000000000"}
        />
        <MyTextField
          name={"number"}
          label={"Tenant Number"}
          isRequired
          placeholder={"eg: 610190008"}
        />
      </div>{" "}
      <FormWrapperComponent title={"Address"}>
        <div className={"grid grid-cols-3 gap-5 items-start"}>
          <MySelectField
            option={{
              selectOptions: decodeProvinceOptionsHandler(provinceOptions),
            }}
            name={"province_id"}
            label={"Province"}
          />
          <MySelectField
            option={{
              selectOptions: decodeDistrictOptionsHandler(districtOptions),
            }}
            name={"district_id"}
            label={"District"}
          />
          <MySelectField
            option={{
              selectOptions: decodeLocalLevelOptionsHandler(localLevelOptions),
            }}
            name={"local_level_id"}
            label={"Local Level"}
          />{" "}
        </div>
      </FormWrapperComponent>
    </div>
  );
}

export default TenantForm;
