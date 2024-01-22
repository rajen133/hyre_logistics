import React from "react";
import { describe, it, vi } from "vitest";
import { ChangePasswordPage } from "../";
import { render } from "utils/test-utils";
import { screen } from "@testing-library/react";
import { DataContext } from "../../context";
import user from "@testing-library/user-event";

describe("<ChangePasswordPage/>", () => {
  it("should render login page", () => {
    const { container } = render(<ChangePasswordPage />);
    expect(container).toBeInTheDocument();
  });

  it("should render form inputs: Old password, New password, Confirm password", () => {
    render(<ChangePasswordPage />);
    const oldPassword = screen.getByText(/Current password/i);
    const newPassword = screen.getByText(/New password/i);
    const confirmPassword = screen.getByText(/Confirm password/i);
    const submitBtn = screen.getByRole("button", {
      name: "Change Password",
    });
    expect(oldPassword).toBeInTheDocument();
    expect(newPassword).toBeInTheDocument();
    expect(confirmPassword).toBeInTheDocument();
    expect(submitBtn).toBeInTheDocument();
  });
  describe("validation", () => {
    it("should validate form before submitting", async function () {
      user.setup();
      const submitFormik = vi.fn();

      render(
        <DataContext.Provider
          value={{
            changePasswordHandler: submitFormik,
          }}
        >
          <ChangePasswordPage />
        </DataContext.Provider>,
      );
      const submitBtn = screen.getByRole("button", {
        name: "Change Password",
      });
      await user.click(submitBtn);
      expect(submitFormik).toHaveBeenCalledTimes(0);
    });
    it("should submit form", async function () {
      user.setup();
      const submitFormik = vi.fn();
      render(
        <DataContext.Provider
          value={{
            changePasswordHandler: submitFormik,
          }}
        >
          <ChangePasswordPage />
        </DataContext.Provider>,
      );
      const oldPassword = screen.getByText(/Current password/i);
      const newPassword = screen.getByText(/New password/i);
      const confirmPassword = screen.getByText(/Confirm password/i);

      await user.type(confirmPassword, "pass{enter}");
      await user.type(newPassword, "pass{enter}");
      await user.type(oldPassword, "pass{enter}");
      const submitBtn = screen.getByRole("button", {
        name: /Chagne Password|please wait/i,
      });
      await user.click(submitBtn);
      expect(submitFormik).toHaveBeenCalled();
    });
  });
});
