import React from "react";

import { vi } from "vitest";

import { render, waitFor, screen } from "utils/test-utils";

import { SectionInterface } from "interfaces";
import { SectionContext } from "../../context";

import SectionPage from "../SectionPage";

const mockSections: SectionInterface[] = [
  { id: 1, name: "Section A", code: "" },
  { id: 2, name: "Section B", code: "" },
];

describe("Section Page", () => {
  it("should render the page title and table with grades", async function () {
    render(
      <SectionContext.Provider
        value={{
          sections: mockSections,
          isLoading: false,
          handlers: {
            getSectionsHandler() {},
          },
        }}
      >
        <SectionPage />
      </SectionContext.Provider>
    );
    await waitFor(() => {
      // Assert the table columns
      const tableHeader = screen.getByText("Name");
      expect(tableHeader).toBeInTheDocument();

      // Assert the table rows
      const gradeA = screen.getByText("Section A");
      const gradeB = screen.getByText("Section B");
      expect(gradeA).toBeInTheDocument();
      expect(gradeB).toBeInTheDocument();
    });
  });
  it("should call the getSectionHandler when the component mounts", async function () {
    const getSectionMockHandler = vi.fn();
    render(
      <SectionContext.Provider
        value={{
          grades: mockSections,
          isLoading: false,
          handlers: {
            getSectionsHandler: getSectionMockHandler,
          },
        }}
      >
        <SectionPage />
      </SectionContext.Provider>
    );
    expect(getSectionMockHandler).toHaveBeenCalled();
  });
});
