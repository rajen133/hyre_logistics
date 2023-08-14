import React from "react";
import { describe, it, vi } from "vitest";
import { render } from "utils/test-utils";
import { logDOM, screen, waitFor } from "@testing-library/react";
import user from "@testing-library/user-event";

import { YearContext } from "../../context";
import { CreateYearPage } from "../";
import { OptionContext } from "../../../../context/index";

describe("<CreateYearPage/>", () => {
  it("should render create year page", () => {
    const getGradeOptionsMockHandler = vi.fn();
    const getYearTypeOptionsMockHandler = vi.fn();
    const { container } = render(
      <OptionContext.Provider
        value={{
          options: {
            yearType: [],
            gradeOptions: [],
          },
          handlers: {
            getGradeOptionsHandler: getGradeOptionsMockHandler,
            getYearTypeOptionsHandler: getYearTypeOptionsMockHandler,
          },
        }}
      >
        <CreateYearPage />
      </OptionContext.Provider>
    );
    expect(container).toBeInTheDocument();
  });
  it("should render form inputs: name, code, year type, grade type", async () => {
    const getGradeOptionsMockHandler = vi.fn();
    const getYearTypeOptionsMockHandler = vi.fn();
    render(
      <OptionContext.Provider
        value={{
          options: {
            yearType: [],
            gradeOptions: [],
          },
          handlers: {
            getGradeOptionsHandler: getGradeOptionsMockHandler,
            getYearTypeOptionsHandler: getYearTypeOptionsMockHandler,
          },
        }}
      >
        <CreateYearPage />
      </OptionContext.Provider>
    );
    const nameInput = screen.getByLabelText(/Name/i);
    const codeInput = screen.getByLabelText(/Code/i);
    const yearTypeInput = await screen.findAllByRole("combobox");
    const submitBtn = screen.getByRole("button", {
      name: "Submit",
    });
    const cancelBtn = screen.getByRole("button", {
      name: "Cancel",
    });
    expect(nameInput).toBeInTheDocument();
    expect(yearTypeInput).toHaveLength(2);
    expect(codeInput).toBeInTheDocument();
    expect(submitBtn).toBeInTheDocument();
    expect(cancelBtn).toBeInTheDocument();
  });
  describe("validation", () => {
    it("should validate form before submitting", async function () {
      user.setup();
      const submitHandler = vi.fn();
      const getYearTypeOptionsHandler = vi.fn();
      const getGradeOptionsHandler = vi.fn();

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
              gradeOptions: [],
            },
            handlers: {
              getYearTypeOptionsHandler: getYearTypeOptionsHandler,
              getGradeOptionsHandler: getGradeOptionsHandler,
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
      const getGradeOptionsHandler = vi.fn();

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
              gradeOptions: [],
            },
            handlers: {
              getYearTypeOptionsHandler: getYearTypeOptionsHandler,
              getGradeOptionsHandler: getGradeOptionsHandler,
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

      const yearType = screen.getByText("Select year type");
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
            grade_id: undefined,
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
