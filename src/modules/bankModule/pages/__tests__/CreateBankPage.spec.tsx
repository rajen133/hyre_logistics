import React from "react";
import { describe, it, vi } from "vitest";
import { render } from "utils/test-utils";
import { screen, waitFor } from "@testing-library/react";
import user from "@testing-library/user-event";

import { BankContext } from "../../context";
import { CreateBankPage } from "../";

describe("<CreateBankPage/>", () => {
  it("should render create bank page", () => {
    const { container } = render(<CreateBankPage />);
    expect(container).toBeInTheDocument();
  });
  it("should render form inputs: name, code", () => {
    render(<CreateBankPage />);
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
        <BankContext.Provider
          value={{
            isLoading: false,
            handlers: {
              createBankHandler: submitHandler,
            },
          }}
        >
          <CreateBankPage />
        </BankContext.Provider>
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
        <BankContext.Provider
          value={{
            isLoading: false,
            handlers: {
              createBankHandler: submitHandler,
            },
          }}
        >
          <CreateBankPage />
        </BankContext.Provider>
      );
      const name = screen.getByLabelText(/name/i);
      const code = screen.getByLabelText(/code/i);

      await user.type(name, "NRB{enter}");
      await user.type(code, "nrb{enter}");

      const submitBtn = screen.getByRole("button", {
        name: /Submit|please wait/i,
      });
      await user.click(submitBtn);
      await waitFor(() => {
        expect(submitHandler).toHaveBeenCalledWith(
          {
            name: "NRB",
            code: "nrb",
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
