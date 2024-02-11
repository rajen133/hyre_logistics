import React from "react";
import { render } from "utils/test-utils";
import FilterComponent from "../FilterComponent";

describe("FilterComponent", () => {
  it("should render component", () => {
    render(
      <FilterComponent
        inputFields={{
          haveSearchFilter: true,
        }}
      />
    );
  });
});
