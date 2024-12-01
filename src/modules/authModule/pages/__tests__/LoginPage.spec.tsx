import React from "react";
import { describe, it, vi } from "vitest";
import LoginPage from "../LoginPage";
import { render } from "utils/test-utils";
import { screen } from "@testing-library/react";
import { DataContext } from "../../context";
import user from "@testing-library/user-event";

describe("<LoginPage/>", () => {
  it("should render login page", () => {
    const { container } = render(<LoginPage />);
    expect(container).toBeInTheDocument();
  });
  it("should render links : Terms of Use, Privacy Policy, Contact Us, Help", () => {
    render(<LoginPage />);
    expect(screen.getByText("Terms of Use")).toBeInTheDocument();
    expect(screen.getByText("Privacy Policy")).toBeInTheDocument();
    expect(screen.getByText("Contact Us")).toBeInTheDocument();
    // expect(screen.getByText("Help")).toBeInTheDocument();
  });
  it("should display images", () => {
    render(<LoginPage />);
    const logoImage = screen.getByAltText("logo");
    const loginImage = screen.getByAltText("loginImage");
    expect(loginImage).toBeInTheDocument();
    expect(logoImage).toBeInTheDocument();
  });
  it("should render form inputs: email,password,submitButton,forget password", () => {
    render(<LoginPage />);
    const emailInput = screen.getByLabelText(/Username or Email/i);
    const passwordInput = screen.getByLabelText(/Password/i);
    const forgetPassword = screen.getByText(/forgot password/i);
    const submitBtn = screen.getByRole("button", {
      name: "Login",
    });
    expect(emailInput).toBeInTheDocument();
    expect(forgetPassword).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
    expect(submitBtn).toBeInTheDocument();
  });
  describe("validation", () => {
    it("should validate form before submitting", async function () {
      user.setup();
      const submitFormik = vi.fn();

      render(
        <DataContext.Provider
          value={{
            loginHandler: submitFormik,
          }}
        >
          <LoginPage />
        </DataContext.Provider>,
      );
      const submitBtn = screen.getByRole("button", {
        name: "Login",
      });
      await user.click(submitBtn);
      expect(submitFormik).toHaveBeenCalledTimes(0);
    });
    it("should show error on api error", async function () {
      user.setup();
      const submitFormik = vi.fn((values, { setFieldError }) => {
        setFieldError("error", "error");
      });
      const { container } = render(
        <DataContext.Provider
          value={{
            loginHandler: submitFormik,
          }}
        >
          <LoginPage />
        </DataContext.Provider>,
      );
      const emailInput = screen.getByLabelText(/Username or Email/i);
      const passwordInput = screen.getByLabelText(/Password/i);
      await user.type(emailInput, "goldstone@gmail.Hcom{enter}");
      await user.type(passwordInput, "pass{enter}");
      const submitBtn = screen.getByRole("button", {
        name: /login|please wait/i,
      });
      await user.click(submitBtn);
      const errorText = screen.getByTestId("login-error-message");
      expect(errorText).toBeInTheDocument();
      expect(submitFormik).toHaveBeenCalled();
    });
    it("should submit form", async function () {
      user.setup();
      const submitFormik = vi.fn();
      render(
        <DataContext.Provider
          value={{
            loginHandler: submitFormik,
          }}
        >
          <LoginPage />
        </DataContext.Provider>,
      );
      const emailInput = screen.getByLabelText(/Username or Email/i);
      const passwordInput = screen.getByLabelText(/Password/i);
      await user.type(emailInput, "goldstone@gmail.Hcom{enter}");
      await user.type(passwordInput, "pass{enter}");
      const submitBtn = screen.getByRole("button", {
        name: /login|please wait/i,
      });
      await user.click(submitBtn);
      expect(submitFormik).toHaveBeenCalled();
    });
  });
});
