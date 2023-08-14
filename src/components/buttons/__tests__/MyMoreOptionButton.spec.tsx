import React from "react";
import { render } from "@testing-library/react";

import MoreOptionsButton from "../MyMoreOptionButton";
import user from "@testing-library/user-event";
import { vi } from "vitest";

describe("MoreOptionsButton", () => {
  const options = [{ name: "Option 1", handler: vi.fn() }];

  it("renders button and options correctly", async () => {
    await user.setup();
    const { getByTestId, queryByText } = render(
      <MoreOptionsButton options={options} width="200px" />
    );

    const button = getByTestId("more-options-button");
    await user.click(button);

    const optionElement = queryByText(options[0].name);
    expect(optionElement).toBeInTheDocument();
    await user.click(optionElement);
    expect(options[0].handler).toHaveBeenCalledTimes(1);
  });
});
