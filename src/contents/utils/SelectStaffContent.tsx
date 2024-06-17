import React, { useContext, useMemo } from "react";
import { StaffInterface } from "interfaces";
import { Form, Formik, useFormikContext } from "formik";
import { getFullNameHandler, searchArrayObjectHandler } from "utils";
import * as yup from "yup";
import { DisplayImageComponent, MyTextField } from "components";
import { OptionContext } from "context";
import { useSearchParams } from "react-router-dom";
import { usePageQueryHook } from "hooks";
interface PropsInterface {
  onSelectCallback?(details?: StaffInterface): any;
}
interface FormInterface {
  search_text: string;
  selected_id: string;
}
function SelectStudentComponent(props: PropsInterface) {
  const { staff_id } = usePageQueryHook();
  return (
    <Formik
      initialValues={{
        search_text: "",
        selected_id: staff_id,
      }}
      validationSchema={yup.object().shape({})}
      onSubmit={() => {}}
    >
      <Form
        className={
          "flex flex-col gap-2 px-2 py-1 h-full overflow-y-scroll hideScroll"
        }
      >
        <ListComponent {...props} />
      </Form>
    </Formik>
  );
}
const ListComponent = (props: PropsInterface) => {
  const { values, setFieldValue } = useFormikContext<FormInterface>();
  const {
    options: { staffOptions },
  } = useContext(OptionContext);

  const filteredData = useMemo(() => {
    let temp = staffOptions;
    if (values?.search_text) {
      temp = searchArrayObjectHandler(temp, values?.search_text);
    }
    return temp;
  }, [values?.search_text, staffOptions]);
  const onSelectHandler = async (id: string) => {
    await setFieldValue("selected_id", id);
    if (typeof props?.onSelectCallback === "function") {
      props?.onSelectCallback(staffOptions?.find((e) => e?.id == id));
    }
  };
  return (
    <div className={"flex flex-col gap-1 h-full overflow-y-scroll hideScroll"}>
      <div className={"font-displaySemiBold text-[14px]"}>Staffs</div>
      <MyTextField
        name={"search_text"}
        inputSize={"sm"}
        placeholder={"Search by name, roll no."}
      />
      <div className={"overflow-y-scroll"}>
        {filteredData?.length < 1 && (
          <div className={"text-center mt-5 text-gray-500 text-[14px]"}>
            No Data
          </div>
        )}
        {filteredData?.map((e, key) => {
          const isSelected = values?.selected_id == e?.id;
          return (
            <div
              onClick={() => onSelectHandler(e?.id)}
              key={key}
              className={`flex items-center cursor-pointer gap-2 p-2 border-b-[1px]  ${
                isSelected ? "bg-gray-100" : "hover:bg-gray-50"
              }`}
            >
              <DisplayImageComponent
                customStyle={"w-[25px] h-[25px] text-[12px]"}
                imagePath={e?.image}
                name={e?.first_name}
              />
              <div className={"flex flex-col items-start"}>
                <span className={"text-[12px]"}>{getFullNameHandler(e)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SelectStudentComponent;
