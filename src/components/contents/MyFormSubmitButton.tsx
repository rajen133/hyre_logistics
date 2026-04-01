import React from "react";
import { MyButton } from "components";
import { useScreenSize } from "hooks";

function MyFormSubmitButton({
  label,
  disabled,
  className,
}: {
  label?: string;
  disabled?: boolean;
  className?: string;
}) {
  const { isSmScreen } = useScreenSize();
  const isFullWidth = className?.includes("w-full");
  return (
    <div className={`flex sm:justify-end justify-stretch border-t pt-5 ${className}`}>
      <MyButton
        block={isSmScreen || isFullWidth}
        htmlType={"submit"}
        name={label || "Submit"}
        disabled={disabled}
      />
    </div>
  );
}

export default MyFormSubmitButton;
