import React from "react";
import { render, fireEvent } from "@testing-library/react";
import UserTableProfile from "../UserTableProfile";
import { vi } from "vitest";

describe("UserTableProfile Component", () => {
  const mockDetails = {
    firstName: "John",
    middleName: "Doe",
    lastName: "Smith",
    profile: "profile-image-url",
  };

  it("renders user details with profile image", () => {
    const { getByText, getByRole } = render(
      <UserTableProfile details={mockDetails} />
    );

    const fullName = getByText("John Doe Smith");
    const profileImage = getByRole("img");

    expect(fullName).toBeInTheDocument();
    expect(profileImage).toBeInTheDocument();
    expect(profileImage).toHaveAttribute("src", "profile-image-url");
  });

  it("renders user details with initials when profile is missing", () => {
    const { getByText, queryByRole } = render(
      <UserTableProfile details={{ ...mockDetails, profile: undefined }} />
    );

    const fullName = getByText("John Doe Smith");
    const initials = getByText("JS"); // Initials for John Doe Smith

    expect(fullName).toBeInTheDocument();
    expect(queryByRole("img")).not.toBeInTheDocument();
    expect(initials).toBeInTheDocument();
  });

  it("calls onClick function when component is clicked", () => {
    const onClickMock = vi.fn();
    const { container } = render(
      <UserTableProfile details={mockDetails} onClick={onClickMock} />
    );

    fireEvent.click(container.firstChild);

    expect(onClickMock).toHaveBeenCalled();
  });
});
