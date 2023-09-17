import React from "react";
import { StaffFormStepper } from "../helpers";
import { useFormikContext } from "formik";
import { StudentInterface, FormStepperInterface } from "interfaces";
interface PropsInterface {
  activeStep: number;
  setActiveStep(index: number);
  totalStep: number;
}
function FormStepperComponent({
  activeStep,
  setActiveStep,
  totalStep,
}: PropsInterface) {
  return (
    <div className={`grid grid-cols-5 bg-white rounded-md p-4 gap-2`}>
      {StaffFormStepper?.map((e, key) => {
        let isActive = e?.step === activeStep;
        return (
          <StepperCard
            key={key}
            details={e}
            setActiveStep={setActiveStep}
            isActive={isActive}
          />
        );
      })}
    </div>
  );
}
function StepperCard({
  isActive,
  setActiveStep,
  details,
}: {
  isActive: boolean;
  details: FormStepperInterface;
  setActiveStep(index: number);
}) {
  const { errors, touched } = useFormikContext<StudentInterface>();
  let haveError = false;
  Object.keys(details?.formValues).forEach((e) => {
    if (errors.hasOwnProperty(e) && touched.hasOwnProperty(e)) {
      haveError = true;
      return;
    }
  });

  return (
    <div
      className={"flex flex-col gap-2 h-full cursor-pointer"}
      onClick={() => setActiveStep(details?.step)}
    >
      <div className={"grid grid-cols-12 items-center gap-2"}>
        <div
          className={` flex items-center justify-center text-[12px] p-2 border-2  h-[22px] w-[22px] rounded-full ${
            isActive
              ? "border-blue-500 bg-blue-500 text-white"
              : haveError
              ? "border-red-500 text-red-500"
              : "border-gray-200 text-gray-200"
          }`}
        >
          {details?.step + 1}
        </div>
        <div
          className={`col-span-11 h-[2px] overflow-hidden  rounded-md ${
            isActive ? "bg-blue-500" : haveError ? "bg-red-500" : "bg-gray-200"
          }`}
        ></div>
      </div>
      <div className={" flex flex-col cursor-pointer justify-start"}>
        <span
          className={`font-black text-[14px] ${
            isActive
              ? "text-blue-500"
              : haveError
              ? "text-red-500"
              : "text-gray-400"
          }`}
        >
          {details?.name}
        </span>
        {/*<p className={"text-gray-500 text-[14px] text-justify"}>*/}
        {/*  {details?.placeholder}*/}
        {/*</p>*/}
      </div>
    </div>
  );
}
export default FormStepperComponent;
