import React from "react";
import { describe, it } from "vitest";
import ProfileDetailsPage from "../ProfileDetailsPage";
import { render } from "utils/test-utils";
import { screen } from "@testing-library/react";
import { AppContext } from "context";
import { HandlerCallbackInterface, UserInterface } from "interfaces";
const ProfileDetails: Partial<UserInterface> = {
  status: 0,
  name: "John",
  tenant: {
    name: "Gold Stone",
    email: "goldstone@gmail.com",
    contact_number: "9866",
    logo: "logo",
  },
  image: "img",
  role: {
    role: "Admin",
    slug: "admin",
    id: "",
  },
  email: "john@gmail.com",
};

describe("<ProfileDetailsPage/>", () => {
  it("should render profile details page", () => {
    const { container } = render(<ProfileDetailsPage />);
    expect(container).toBeInTheDocument();
  });

  it("should render login user and tenant details", () => {
    render(
      <AppContext.Provider
        value={{
          state: {
            profileDetails: ProfileDetails,
          },
          handlers: {
            uploadProfileImageHandler(
              values: any,
              callback: HandlerCallbackInterface,
            ): any {},
          },
        }}
      >
        <ProfileDetailsPage />
      </AppContext.Provider>,
    );
    expect(screen.getByText(ProfileDetails.name)).toBeInTheDocument();
    expect(screen.getByText(ProfileDetails.email)).toBeInTheDocument();
    expect(screen.getByText(ProfileDetails.role.role)).toBeInTheDocument();
    expect(screen.getByText(ProfileDetails.tenant.name)).toBeInTheDocument();
    expect(screen.getByText(ProfileDetails.tenant.email)).toBeInTheDocument();
    expect(
      screen.getByText(ProfileDetails.tenant.contact_number),
    ).toBeInTheDocument();
    expect(screen.getByAltText("profile-image")).toBeInTheDocument();
    expect(screen.getByAltText("organization-image")).toBeInTheDocument();
  });
});
