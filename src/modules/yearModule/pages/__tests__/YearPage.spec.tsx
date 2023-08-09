import React from "react";

import { vi } from "vitest";

import { render, waitFor, screen } from "utils/test-utils";

import { YearInterface } from "interfaces";
import { YearContext } from "../../context";

import YearPage from "../YearPage";

const mockYear: YearInterface[] = [
  {
    name: "2018",
    grade_id: "8",
    code: "2018",
    year_type: {
      name: "Academic",
    },
  },
];
describe("Year Page", () => {
  it("should render the page title and table with rows", async function () {
    render(
      <YearContext.Provider
        value={{
          years: mockYear,
          isLoading: false,
          handlers: {
            getYearsHandler() {},
          },
        }}
      >
        <YearPage />
      </YearContext.Provider>
    );
    await waitFor(() => {
      // Assert the table columns
      const name = screen.getByText("Name");
      const type = screen.getByText("Type");
      const associatedClass = screen.getByText("Associated Class");
      expect(name).toBeInTheDocument();
      expect(type).toBeInTheDocument();
      expect(associatedClass).toBeInTheDocument();

      // Assert the table rows
      const year = screen.getByText("2018");
      const academic = screen.getByText("Academic");
      expect(year).toBeInTheDocument();
      expect(academic).toBeInTheDocument();
    });
  });
  it("should call the getYearHandler when the component mounts", async function () {
    const getYearMockHandler = vi.fn();
    render(
      <YearContext.Provider
        value={{
          years: mockYear,
          isLoading: false,
          handlers: {
            getYearsHandler: getYearMockHandler,
          },
        }}
      >
        <YearPage />
      </YearContext.Provider>
    );
    expect(getYearMockHandler).toHaveBeenCalled();
  });
});
