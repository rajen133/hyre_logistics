import React, { useEffect, useState } from "react";
import { useFormikContext } from "formik";
import {
  FormStepperInterface,
  IconTypeEnum,
  StudentInterface,
} from "interfaces";
import { getIconHelper } from "utils";

interface PropsInterface {
  activeStep: any;
  setActiveStep(index: any): any;
  stepperData: FormStepperInterface[];
}
function FormStepperComponent({
  activeStep,
  setActiveStep,
  stepperData,
}: PropsInterface) {
  const [visitedSteps, setVisitedSteps] = useState<any[]>([]);
  const setVisitedStepsHandler = (name: any) => {
    setVisitedSteps((e) => {
      if (!e?.includes(name)) {
        return [...visitedSteps, name];
      } else {
        return e;
      }
    });
  };
  return (
    <div
      className={`grid grid-cols-${stepperData?.length} bg-white rounded-md p-4 gap-2`}
    >
      {stepperData?.map((e, key) => {
        let isActive = e?.step === activeStep;
        return (
          <StepperCard
            key={key}
            details={e}
            setVisitedTabHandler={setVisitedStepsHandler}
            isActive={isActive}
            setActiveStep={setActiveStep}
            visitedSteps={visitedSteps}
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
  visitedSteps,
  setVisitedTabHandler,
}: {
  isActive: boolean;
  details: FormStepperInterface;
  setActiveStep(index: number): any;
  visitedSteps: number[];
  setVisitedTabHandler(steps: number): any;
}) {
  const { errors, touched, dirty } = useFormikContext<StudentInterface>();
  const CheckIcon = getIconHelper(IconTypeEnum.TICK);
  const DotIcon = getIconHelper(IconTypeEnum.DOT);
  let haveError = false;
  let haveAlert = false;
  let haveVisited = visitedSteps?.includes(details?.step) && dirty;
  Object.keys(details?.formValues).forEach((e) => {
    if (errors.hasOwnProperty(e)) {
      haveAlert = true;
      if (touched.hasOwnProperty(e)) {
        haveError = true;
      }
    }
  });
  haveAlert = haveAlert && haveVisited && dirty;
  useEffect(() => {
    if (isActive) {
      setVisitedTabHandler(details?.step);
    }
  }, [isActive, haveAlert]);

  return (
    <div
      className={"flex flex-col gap-2 h-full cursor-pointer"}
      onClick={() => setActiveStep(details?.step)}
    >
      <div className={"grid grid-cols-12 items-center gap-2"}>
        <div
          className={` flex items-center justify-center z-10  text-[12px] border-2  h-[25px] w-[25px] rounded-full ${
            isActive
              ? "border-blue-500 bg-blue-500 text-white"
              : haveError
                ? "border-red-500 bg-white text-red-500"
                : haveAlert
                  ? "border-gray-400  text-gray-300"
                  : haveVisited
                    ? "border-[#26ae60] bg-[#26ae60] text-white"
                    : "border-gray-200 bg-white text-gray-200"
          }`}
        >
          {(isActive || haveAlert) && <DotIcon className={"text-[18px]"} />}
          {haveVisited && !isActive && !haveAlert && (
            <CheckIcon className={"text-[18px]"} />
          )}
        </div>
        <div
          className={`col-span-11 h-[2px] overflow-hidden  rounded-md ${
            isActive
              ? "bg-blue-500"
              : haveError
                ? "bg-red-500"
                : haveAlert
                  ? "bg-gray-400"
                  : haveVisited
                    ? "bg-[#26ae60]"
                    : "bg-gray-200"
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
                : haveAlert
                  ? "text-gray-400 "
                  : haveVisited
                    ? "text-[#26ae60]"
                    : "text-gray-400"
          }`}
        >
          {details?.name}
        </span>
      </div>
    </div>
  );
}
export default FormStepperComponent;
