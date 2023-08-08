import React from "react";
import { describe, it, vi } from "vitest";
import { render } from "utils/test-utils";
import { screen, waitFor } from "@testing-library/react";
import user from "@testing-library/user-event";

import { YearContext } from "../../context";
import { CreateYearPage } from "../";
import { OptionContext } from "../../../../context/index";

describe("<CreateYearPage/>", () => {
  it("should render create year page", () => {
    const { container } = render(<CreateYearPage />);
    expect(container).toBeInTheDocument();
  });
  it("should render form inputs: name, code, year type", () => {
    render(<CreateYearPage />);
    const nameInput = screen.getByLabelText(/Name/i);
    const codeInput = screen.getByLabelText(/Code/i);
    const yearTypeInput = screen.getByRole("combobox");
    const submitBtn = screen.getByRole("button", {
      name: "Submit",
    });
    const cancelBtn = screen.getByRole("button", {
      name: "Cancel",
    });
    expect(nameInput).toBeInTheDocument();
    expect(yearTypeInput).toBeInTheDocument();
    expect(codeInput).toBeInTheDocument();
    expect(submitBtn).toBeInTheDocument();
    expect(cancelBtn).toBeInTheDocument();
  });
  describe("validation", () => {
    it("should validate form before submitting", async function () {
      user.setup();
      const submitHandler = vi.fn();
      const getYearTypeOptionsHandler = vi.fn();

      render(
        <OptionContext.Provider
          value={{
            options: {
              yearType: [
                {
                  name: "2018",
                  code: "17",
                  id: "1117",
                },
              ],
            },
            handlers: {
              getYearTypeOptionsHandler: getYearTypeOptionsHandler,
            },
          }}
        >
          <YearContext.Provider
            value={{
              isLoading: false,
              handlers: {
                createYearHandler: submitHandler,
              },
            }}
          >
            <CreateYearPage />
          </YearContext.Provider>
        </OptionContext.Provider>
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
      const getYearTypeOptionsHandler = vi.fn();

      render(
        <OptionContext.Provider
          value={{
            options: {
              yearType: [
                {
                  name: "Fiscal Year",
                  code: "2017",
                  id: "2017",
                },
              ],
            },
            handlers: {
              getYearTypeOptionsHandler: getYearTypeOptionsHandler,
            },
          }}
        >
          <YearContext.Provider
            value={{
              isLoading: false,
              handlers: {
                createYearHandler: submitHandler,
              },
            }}
          >
            <CreateYearPage />
          </YearContext.Provider>
        </OptionContext.Provider>
      );
      const name = screen.getByLabelText(/name/i);
      const code = screen.getByLabelText(/code/i);

      const yearType = screen.getByRole("combobox");
      await user.click(yearType);
      const option1Element = screen.getByText("Fiscal Year");
      await user.click(option1Element);
      await user.type(name, "2017{enter}");
      await user.type(code, "2017{enter}");

      const submitBtn = screen.getByRole("button", {
        name: /Submit|please wait/i,
      });
      await user.click(submitBtn);
      await waitFor(() => {
        expect(getYearTypeOptionsHandler).toHaveBeenCalled();
        expect(submitHandler).toHaveBeenCalledWith(
          {
            name: "2017",
            code: "2017",
            year_type_id: "2017",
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
