import React from "react";
import { MyButton } from "components";

function MyFormSubmitButton() {
  return (
    <div className={"flex justify-end border-t pt-5"}>
      <MyButton htmlType={"submit"} name={"Submit"} />
    </div>
  );
}

export default MyFormSubmitButton;
