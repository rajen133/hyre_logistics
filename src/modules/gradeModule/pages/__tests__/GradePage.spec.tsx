import React from "react";

import { vi } from "vitest";

import { render, waitFor, screen } from "utils/test-utils";

import GradePage from "../GradePage";
import { GradeContext } from "../../context";
import { GradeInterface } from "interfaces";

const mockGrades: GradeInterface[] = [
  { id: 1, name: "Grade A", code: "" },
  { id: 2, name: "Grade B", code: "" },
];

describe("Grade Page", () => {
  it("should render the page title and table with grades", async function () {
    render(
      <GradeContext.Provider
        value={{
          grades: mockGrades,
          isLoading: false,
          handlers: {
            getGradeHandler() {},
          },
        }}
      >
        <GradePage />
      </GradeContext.Provider>
    );
    await waitFor(() => {
      // Assert the table columns
      const tableHeader = screen.getByText("Name");
      expect(tableHeader).toBeInTheDocument();

      // Assert the table rows
      const gradeA = screen.getByText("Grade A");
      const gradeB = screen.getByText("Grade B");
      expect(gradeA).toBeInTheDocument();
      expect(gradeB).toBeInTheDocument();
    });
  });
  it("should call the getGradeHandler when the component mounts", async function () {
    const getGradeMockHandler = vi.fn();
    render(
      <GradeContext.Provider
        value={{
          grades: mockGrades,
          isLoading: false,
          handlers: {
            getGradeHandler: getGradeMockHandler,
          },
        }}
      >
        <GradePage />
      </GradeContext.Provider>
    );
    expect(getGradeMockHandler).toHaveBeenCalled();
  });
});
