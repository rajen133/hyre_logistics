import React from "react";

import { vi } from "vitest";

import { render, waitFor, screen } from "utils/test-utils";

import { SubjectInterface } from "interfaces";
import { SubjectContext } from "../../context";

import SubjectPage from "../SubjectPage";

const mockSubject: SubjectInterface[] = [
  { id: 1, name: "Nepali", code: "NEP-1", priority: 1, credit_hour: 2 },
  { id: 2, name: "English", code: "ENG-1", priority: 1, credit_hour: 1 },
];

describe("Subject Page", () => {
  it("should render the page title and table with subjects", async function () {
    render(
      <SubjectContext.Provider
        value={{
          subjects: mockSubject,
          isLoading: false,
          handlers: {
            getSubjectsHandler() {},
          },
        }}
      >
        <SubjectPage />
      </SubjectContext.Provider>
    );
    await waitFor(() => {
      // Assert the table columns
      const name = screen.getByText("Name");
      const code = screen.getByText("Code");
      const priority = screen.getByText("Priority");
      const creditHour = screen.getByText("Credit Hour");
      expect(name).toBeInTheDocument();
      expect(code).toBeInTheDocument();
      expect(priority).toBeInTheDocument();
      expect(creditHour).toBeInTheDocument();

      // Assert the table rows
      const sub1 = screen.getByText("Nepali");
      const sub2 = screen.getByText("English");
      expect(sub1).toBeInTheDocument();
      expect(sub2).toBeInTheDocument();
    });
  });
  it("should call the getSubjectHandler when the component mounts", async function () {
    const getSubjectMockHandler = vi.fn();
    render(
      <SubjectContext.Provider
        value={{
          subjects: mockSubject,
          isLoading: false,
          handlers: {
            getSubjectsHandler: getSubjectMockHandler,
          },
        }}
      >
        <SubjectPage />
      </SubjectContext.Provider>
    );
    expect(getSubjectMockHandler).toHaveBeenCalled();
  });
});
