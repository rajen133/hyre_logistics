import React from "react";
import { describe, it, vi } from "vitest";
import { render } from "utils/test-utils";
import { screen, waitFor } from "@testing-library/react";
import user from "@testing-library/user-event";

import { SubjectContext } from "../../context";
import { CreateSubjectPage } from "../";

describe("<CreateSubjectPage/>", () => {
  it("should render create subject page", () => {
    const { container } = render(<CreateSubjectPage />);
    expect(container).toBeInTheDocument();
  });
  it("should render form inputs: name, code, priority, credit_hour", () => {
    render(<CreateSubjectPage />);
    const nameInput = screen.getByLabelText(/Name/i);
    const codeInput = screen.getByLabelText(/Code/i);
    const priorityInput = screen.getByLabelText(/Priority/i);
    const creditHourInput = screen.getByLabelText(/Credit Hour/i);
    const submitBtn = screen.getByRole("button", {
      name: "Submit",
    });
    const cancelBtn = screen.getByRole("button", {
      name: "Cancel",
    });
    expect(nameInput).toBeInTheDocument();
    expect(priorityInput).toBeInTheDocument();
    expect(creditHourInput).toBeInTheDocument();
    expect(codeInput).toBeInTheDocument();
    expect(submitBtn).toBeInTheDocument();
    expect(cancelBtn).toBeInTheDocument();
  });
  describe("validation", () => {
    it("should validate form before submitting", async function () {
      user.setup();
      const submitHandler = vi.fn();

      render(
        <SubjectContext.Provider
          value={{
            handlers: {
              createSubjectHandler: submitHandler,
            },
          }}
        >
          <CreateSubjectPage />
        </SubjectContext.Provider>
      );
      const submitBtn = screen.getByRole("button", {
        name: "Submit",
      });
      await user.click(submitBtn);
      expect(submitHandler).toHaveBeenCalledTimes(0);
    });
    it("should submit form  successfully", async function () {
      user.setup();
      const submitHandler = vi.fn();
      render(
        <SubjectContext.Provider
          value={{
            handlers: {
              createSubjectHandler: submitHandler,
            },
          }}
        >
          <CreateSubjectPage />
        </SubjectContext.Provider>
      );
      const name = screen.getByLabelText(/name/i);
      const code = screen.getByLabelText(/code/i);
      const priority = screen.getByLabelText(/priority/i);
      const creditHour = screen.getByLabelText(/credit hour/i);
      await user.type(name, "nep{enter}");
      await user.type(code, "nep-101{enter}");
      await user.type(priority, "1{enter}");
      await user.type(creditHour, "1{enter}");
      const submitBtn = screen.getByRole("button", {
        name: /Submit|please wait/i,
      });
      await user.click(submitBtn);
      await waitFor(() => {
        expect(submitHandler).toHaveBeenCalledWith(
          {
            name: "nep",
            code: "nep-101",
            priority: 1,
            credit_hour: 1,
          },
          expect.objectContaining({
            resetForm: expect.any(Function),
          }),
          expect.objectContaining({
            onSuccess: expect.any(Function),
          })
        );
      });
      expect(submitHandler).toHaveBeenCalled();
    });
  });
});
