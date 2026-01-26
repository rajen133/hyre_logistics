import React from "react";
import { MyButton } from "components";
import { useScreenSize } from "hooks";

function MyFormSubmitButton({
  label,
  disabled,
}: {
  label?: string;
  disabled?: boolean;
}) {
  const { isSmScreen } = useScreenSize();
  return (
    <div className={"flex sm:justify-end justify-stretch border-t pt-5"}>
      <MyButton
        block={isSmScreen}
        htmlType={"submit"}
        name={label || "Submit"}
        disabled={disabled}
      />
    </div>
  );
}

export default MyFormSubmitButton;
