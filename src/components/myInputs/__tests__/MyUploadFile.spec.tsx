import React from "react";
import { render, screen } from "@testing-library/react";
import MyUploadFile from "../MyUploadFile";
import { Api } from "services";
import { getIconHelper } from "utils";
import { DocumentViewCard } from "components";
import { vi } from "vitest";
import user from "@testing-library/user-event";
import { Formik } from "formik";
// Mocks
vi.mock("context");
vi.mock("services");
vi.mock("utils");
vi.mock("components");

describe("MyUploadFile", () => {
  const mockPostFormApi = vi.fn();
  const mockSetValue = vi.fn();

  const mockIcon = vi.fn();

  beforeEach(() => {
    Api.mockReturnValue({ postFormApi: mockPostFormApi });
    getIconHelper.mockReturnValue(mockIcon);
    DocumentViewCard.mockReturnValue(<div>Mocked DocumentViewCard</div>);
  });

  it("renders correctly with single file", () => {
    const fieldName = "fileField";
    const mockField = {
      name: fieldName,
      value: "mock-file-path.jpg",
    };
    const mockMeta = {
      touched: true,
      error: "Mock error message",
    };
    const mockHelpers = {
      setValue: mockSetValue,
    };

    render(
      <Formik initialValues={{ document: "" }}>
        <MyUploadFile
          documentType="document"
          field={mockField}
          meta={mockMeta}
          helpers={mockHelpers}
          accept=".jpg"
          name={"document"}
        />
      </Formik>
    );
  });
  it("handles change correctly for multiple values", async () => {
    await user.setup();
    // Mock event
    const mockFile = new File(["mock-file-content"], "mock-file.jpg", {
      type: "image/jpeg",
    });
    render(
      <Formik initialValues={{ images: [] }}>
        <MyUploadFile documentType="image" name={"images"} accept=".jpg" />
      </Formik>
    );

    // Simulate change event
    await user.upload(
      screen.getByLabelText("Browse files to attach"),
      mockFile
    );
  });
  it("handles change correctly for single values", async () => {
    await user.setup();
    // Mock event
    const mockFile = new File(["mock-file-content"], "mock-file.jpg", {
      type: "image/jpeg",
    });

    render(
      <Formik initialValues={{ images: "" }}>
        <MyUploadFile documentType="image" name={"images"} accept=".jpg" />
      </Formik>
    );
    // Simulate change event
    await user.upload(
      screen.getByLabelText("Browse files to attach"),
      mockFile
    );
  });
});
