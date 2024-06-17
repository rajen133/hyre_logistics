import React from "react";
import { MyButton } from "components";
import { useNavigate } from "react-router-dom";

import { FormConcludeButtonInterface } from "./interface";
import { usePageQueryHook } from "hooks";

function FormConcludeButtons({
  submitButton,
  cancelButton,
  size,
  isEdit,
  haveSubmitButton = true,
  haveCancelButton = true,
}: FormConcludeButtonInterface) {
  const navigate = useNavigate();
  const { return_url } = usePageQueryHook();
  return (
    <div className={"flex items-end justify-end border-t-[1px] pt-5"}>
      <div className={"flex gap-3"}>
        {haveCancelButton && (
          <MyButton
            size={size}
            isOutline
            colorType={"white"}
            type={cancelButton?.type || "button"}
            name={cancelButton?.title || "Cancel"}
            onClick={() => {
              if (typeof cancelButton?.handler == "function") {
                cancelButton.handler();
              } else {
                if (return_url) {
                  navigate(return_url);
                } else {
                  navigate(-1);
                }
              }
            }}
          />
        )}
        {haveSubmitButton && (
          <MyButton
            size={size}
            disabled={submitButton?.disable}
            onClick={
              typeof submitButton?.handler === "function"
                ? () => submitButton?.handler()
                : undefined
            }
            colorType={"blue"}
            isLoading={submitButton?.isLoading}
            name={submitButton?.title || (isEdit ? "Update" : "Submit")}
            type={submitButton?.type || "submit"}
          />
        )}
      </div>
    </div>
  );
}

export default FormConcludeButtons;
