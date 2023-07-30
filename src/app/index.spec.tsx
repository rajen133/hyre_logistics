import React from "react";
import { describe } from "vitest";
import App from "./";
import { render } from "../utils/test-utils";
/**
 * @jest-environment jsdom
 */

describe("App", () => {
  it("should load page", () => {
    const { container } = render(<App />);

    expect(container).toBeInTheDocument();
  });
});
