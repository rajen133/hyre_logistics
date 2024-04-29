import React from "react";
import FormSubmitButtonsComponent from "../FormSubmitButtonsComponent";
import { render, screen } from "utils/test-utils";
import { vi } from "vitest";
import user from "@testing-library/user-event";

describe("FormSubmitButtonsComponent", () => {
  it("should render cancel and submit button", function () {
    render(<FormSubmitButtonsComponent haveCancelButton haveSubmitButton />);
    expect(screen?.getByText("Cancel")).toBeInTheDocument();
    expect(screen?.getByText("Submit")).toBeInTheDocument();
  });
  it("should render only cancel button if submit button is false", function () {
    render(
      <FormSubmitButtonsComponent haveCancelButton haveSubmitButton={false} />,
    );
    expect(screen?.getByText("Cancel")).toBeInTheDocument();
    const SubmitBtn = screen.queryByText("Submit");
    expect(SubmitBtn).not.toBeInTheDocument();
  });
  it("should call cancel and submit handler if passed", async function () {
    const submitHandler = vi.fn();
    const cancelHandler = vi.fn();
    user.setup();
    render(
      <FormSubmitButtonsComponent
        submitButton={{
          handler: submitHandler,
        }}
        cancelButton={{
          handler: cancelHandler,
        }}
        haveCancelButton
        haveSubmitButton
      />,
    );
    const submitButton = screen.getByRole("button", {
      name: "Submit",
    });
    const cancelButton = screen.getByRole("button", {
      name: "Cancel",
    });
    await user.click(submitButton);
    await user.click(cancelButton);
    expect(submitHandler).toBeCalled();
    expect(cancelHandler).toBeCalled();
  });
});
