import React from "react";
import { render, screen } from "@testing-library/react";
import DocumentViewCard from "../DocumentViewCard";
import { vi } from "vitest";

describe("DocumentViewCard", () => {
  let filePath = "sample-file-path.jpg";
  const mockDeleteHandler = vi.fn();

  beforeEach(() => {});

  it("on `image view` render uploaded images, download and delete icon", () => {
    render(
      <DocumentViewCard
        filePath={filePath}
        canDownload={true}
        deleteHandler={mockDeleteHandler}
        isImageView={true}
      />
    );
    const imageViewCard = screen.getByAltText("upload-image");
    expect(imageViewCard).toBeInTheDocument();
    const downloadIcon = screen.getByTestId("document_view_download_icon");
    expect(downloadIcon).toBeInTheDocument();
  });
  it("on `document view`render uploaded images, download and delete icon", () => {
    let filePath = "sample-file-path.pdf";

    render(
      <DocumentViewCard
        filePath={filePath}
        canDownload={true}
        deleteHandler={mockDeleteHandler}
        isImageView={false}
      />
    );
    const fileIcon = screen.getByTestId("document_view_file_icon");
    expect(fileIcon).toBeInTheDocument();
    const downloadIcon = screen.getByTestId("document_view_download_icon");
    expect(downloadIcon).toBeInTheDocument();
  });
});
