import React from "react";
import { describe, it, vi } from "vitest";
import { AssignGradeModal } from "../";
import { render } from "utils/test-utils";
import { screen, waitFor } from "@testing-library/react";
import user from "@testing-library/user-event";

import { SectionContext } from "../../context";
import { GradeInterface } from "interfaces";
import { OptionContext } from "context";

const GradeOptionsMock: GradeInterface[] = [
  {
    name: "Grade1",
    code: "1",
    id: "1",
  },
];

describe("<AssignGradeModal/>", () => {
  it("should render assign grade", () => {
    const { container } = render(<AssignGradeModal />);
    expect(container).toBeInTheDocument();
  });
  it("should render assign grade and call apis", () => {
    const getGradeMockHandler = vi.fn();
    const getSectionDetailsMockHandler = vi.fn();
    const assignGradeHandler = vi.fn();

    render(
      <OptionContext.Provider
        value={{
          options: {
            grades: GradeOptionsMock,
          },
          handlers: {
            getGradeOptionsHandler: getGradeMockHandler,
          },
        }}
      >
        <SectionContext.Provider
          value={{
            handlers: {
              getSectionDetailsHandler: getSectionDetailsMockHandler,
              assignGradeHandler: assignGradeHandler,
            },
          }}
        >
          <AssignGradeModal />
        </SectionContext.Provider>
      </OptionContext.Provider>
    );

    waitFor(async () => {
      await user.setup();
      const gradeOption = screen.getByLabelText(/Grade1/i);
      const submitBtn = screen.getByRole("button", {
        name: "Submit",
      });
      const cancelBtn = screen.getByRole("button", {
        name: "Cancel",
      });
      expect(getGradeMockHandler).toBeCalled();
      expect(getSectionDetailsMockHandler).toBeCalled();
      expect(gradeOption).toBeInTheDocument();
      expect(submitBtn).toBeInTheDocument();
      expect(cancelBtn).toBeInTheDocument();
      await user.click(submitBtn);
      expect(assignGradeHandler).toBeCalled();
    });
  });
});
