import React from "react";
import { describe, vi } from "vitest";
import { AssignSectionModal } from "../";
import { render } from "utils/test-utils";
import { screen, waitFor } from "@testing-library/react";
import user from "@testing-library/user-event";

import { GradeContext } from "../../context";
import { GradeInterface } from "interfaces";
import { OptionContext } from "../../../../context";

const SectionOptionsMock: GradeInterface[] = [
  {
    name: "Section1",
    code: "1",
    id: "1",
  },
];

describe("<AssignSectionModal/>", () => {
  it("should render assign section", () => {
    const { container } = render(<AssignSectionModal />);
    expect(container).toBeInTheDocument();
  });
  it("should render assign section and call apis", () => {
    const getSectionMockHandler = vi.fn();
    const getGradeDetailsMockHandler = vi.fn();
    const assignSectionHandler = vi.fn();

    render(
      <OptionContext.Provider
        value={{
          options: {
            sectionOptions: SectionOptionsMock,
          },
          handlers: {
            getSectionOptionsHandler: getSectionMockHandler,
          },
        }}
      >
        <GradeContext.Provider
          value={{
            handlers: {
              getGradeDetailsHandler: getGradeDetailsMockHandler,
              assignSectionsHandler: assignSectionHandler,
            },
          }}
        >
          <AssignSectionModal />
        </GradeContext.Provider>
      </OptionContext.Provider>
    );

    waitFor(async () => {
      await user.setup();
      const sectionOption = screen.getByLabelText(/Section1/i);
      const submitBtn = screen.getByRole("button", {
        name: "Submit",
      });
      const cancelBtn = screen.getByRole("button", {
        name: "Cancel",
      });
      expect(getSectionMockHandler).toBeCalled();
      expect(getGradeDetailsMockHandler).toBeCalled();
      expect(sectionOption).toBeInTheDocument();
      expect(submitBtn).toBeInTheDocument();
      expect(cancelBtn).toBeInTheDocument();
      await user.click(submitBtn);
      expect(assignSectionHandler).toBeCalled();
    });
  });
});
