import React from "react";
import { render } from "@testing-library/react";
import ModalComponent from "../BoxModal";
import { vi } from "vitest";
import user from "@testing-library/user-event";

describe("ModalComponent", () => {
  it("renders with title and content", () => {
    const mockTitle = "Test Modal";
    const mockContent = <p>Modal content here.</p>;
    const { getByText } = render(
      <ModalComponent title={mockTitle} closeHandler={() => {}}>
        {mockContent}
      </ModalComponent>
    );

    expect(getByText(mockTitle)).toBeInTheDocument();
    expect(getByText("Modal content here.")).toBeInTheDocument();
  });

  it("calls closeHandler when close button is clicked", async () => {
    const mockCloseHandler = vi.fn();
    user.setup();
    const { getByTestId } = render(
      <ModalComponent title="Test Modal" closeHandler={mockCloseHandler}>
        {/* Mock content */}
      </ModalComponent>
    );

    await user.click(getByTestId("box-modal-close-button"));
    expect(mockCloseHandler).toHaveBeenCalled();
  });
});
