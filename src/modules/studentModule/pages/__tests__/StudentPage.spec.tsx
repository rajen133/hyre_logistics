import React from "react";

import { vi } from "vitest";

import { render } from "utils/test-utils";

import StudentPage from "../StudentPage";
import { StudentContext } from "../../context";

describe("Student Page", () => {
  it("should render student page", async function () {
    render(
      <StudentContext.Provider
        value={{
          students: [],
          isLoading: false,
          handlers: {
            getStudentsHandler() {},
            editStudentHandler(values, actions, callback) {},
          },
        }}
      >
        <StudentPage />
      </StudentContext.Provider>
    );
  });
  it("should call the getStudentHandler when the component mounts", async function () {
    const getStudentMockHandler = vi.fn();
    render(
      <StudentContext.Provider
        value={{
          students: [],
          isLoading: false,
          handlers: {
            getStudentsHandler: getStudentMockHandler,
            editStudentHandler(values, actions, callback) {},
          },
        }}
      >
        <StudentPage />
      </StudentContext.Provider>
    );
    expect(getStudentMockHandler).toHaveBeenCalled();
  });
});
