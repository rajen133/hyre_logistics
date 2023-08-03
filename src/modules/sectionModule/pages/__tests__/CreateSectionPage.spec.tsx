import React from "react";
import { describe, it, vi } from "vitest";
import { CreateSectionPage } from "../";
import { render } from "utils/test-utils";
import { screen, waitFor } from "@testing-library/react";
import user from "@testing-library/user-event";

import { SectionContext } from "../../context";

describe("<CreateSectionPage/>", () => {
  it("should render Create Section Page", () => {
    const { container } = render(<CreateSectionPage />);
    expect(container).toBeInTheDocument();
  });
  it("should render form inputs: name,code", () => {
    render(<CreateSectionPage />);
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
        <SectionContext.Provider
          value={{
            handlers: {
              createSectionHandler: submitHandler,
            },
          }}
        >
          <CreateSectionPage />
        </SectionContext.Provider>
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
        <SectionContext.Provider
          value={{
            handlers: {
              createSectionHandler: submitHandler,
            },
          }}
        >
          <CreateSectionPage />
        </SectionContext.Provider>
      );
      const name = screen.getByLabelText(/name/i);
      const code = screen.getByLabelText(/code/i);
      await user.type(name, "bhaktapur{enter}");
      await user.type(code, "B{enter}");
      const submitBtn = screen.getByRole("button", {
        name: /Submit|please wait/i,
      });
      await user.click(submitBtn);
      await waitFor(() => {
        expect(submitHandler).toHaveBeenCalledWith(
          {
            name: "bhaktapur",
            code: "B",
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
