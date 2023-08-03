import React from "react";
import { describe, it, vi } from "vitest";
import { CreateGradePage } from "../";
import { render } from "utils/test-utils";
import { screen, waitFor } from "@testing-library/react";
import user from "@testing-library/user-event";

import { GradeContext } from "../../context";

describe("<CreateGradePage/>", () => {
  it("should render Create Grade Page", () => {
    const { container } = render(<CreateGradePage />);
    expect(container).toBeInTheDocument();
  });
  it("should render form inputs: name,code", () => {
    render(<CreateGradePage />);
    const nameInput = screen.getByLabelText(/Name/i);
    const codeInput = screen.getByLabelText(/Code/i);
    const submitBtn = screen.getByRole("button", {
      name: "Submit",
    });
    const cancelBtn = screen.getByRole("button", {
      name: "Cancel",
    });
    expect(nameInput).toBeInTheDocument();
    expect(codeInput).toBeInTheDocument();
    expect(submitBtn).toBeInTheDocument();
    expect(cancelBtn).toBeInTheDocument();
  });
  describe("validation", () => {
    it("should validate form before submitting", async function () {
      user.setup();
      const submitHandler = vi.fn();

      render(
        <GradeContext.Provider
          value={{
            handlers: {
              createGradeHandler: submitHandler,
            },
          }}
        >
          <CreateGradePage />
        </GradeContext.Provider>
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
        <GradeContext.Provider
          value={{
            handlers: {
              createGradeHandler: submitHandler,
            },
          }}
        >
          <CreateGradePage />
        </GradeContext.Provider>
      );
      const name = screen.getByLabelText(/name/i);
      const code = screen.getByLabelText(/code/i);
      await user.type(name, "grade5{enter}");
      await user.type(code, "gradeV{enter}");
      const submitBtn = screen.getByRole("button", {
        name: /Submit|please wait/i,
      });
      await user.click(submitBtn);
      await waitFor(() => {
        expect(submitHandler).toHaveBeenCalledWith(
          {
            name: "grade5",
            code: "gradeV",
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
